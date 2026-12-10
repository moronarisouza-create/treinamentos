// =====================================================================
// CONSEG Treinar – API do banco de dados (Cloudflare Worker + D1/SQLite)
//
// Ligações (configurar no painel do Cloudflare):
//   D1 database binding ..... DB
//   Secrets ................. CHAVE_DADOS (AES-256, base64), CHAVE_HMAC (base64), TOKEN_ADMIN
//
// Rotas públicas (sem dados pessoais, exceto o nome no certificado consultado):
//   GET  /api/saude
//   GET  /api/site                       organização, instrutor principal, estatísticas e lista de cursos
//   GET  /api/cursos                     lista de cursos com totais
//   GET  /api/cursos/:codigo             curso completo (vigência, módulos, vídeos, legislação)
//   GET  /api/conteudo                   tudo o que o site de treinamentos precisa, em uma chamada
//   GET  /api/estatisticas               totais gerais e por curso
//   GET  /api/validar?c=NUMERO&k=CODIGO  validação de certificado (CPF mascarado)
//
// Rotas administrativas (cabeçalho Authorization: Bearer TOKEN_ADMIN):
//   GET   /api/admin/tabelas/:tabela      linhas da tabela como estão no banco (dados pessoais cifrados)
//   GET   /api/admin/alunos               alunos com dados decifrados
//   POST  /api/admin/alunos               cadastra/atualiza aluno {nome,cpf,email?,telefone?,nascimento?}
//   POST  /api/admin/turmas               cria turma
//   POST  /api/admin/certificados         matricula + certificado numerado (CT-AAAA-NNNN + código)
//   PATCH /api/admin/certificados/:numero registra assinatura gov.br, via de consulta ou revogação
// =====================================================================

const ORIGENS = ['https://treinamentos.consegtreinar.com', 'https://validar.consegtreinar.com'];
const TABELAS = ['organizacao', 'instrutores', 'empresas_clientes', 'cursos', 'curso_vigencias', 'modulos', 'videos',
  'modulo_videos', 'legislacao', 'curso_legislacao', 'alunos', 'usuarios', 'turmas', 'turma_instrutores', 'matriculas',
  'presencas', 'avaliacoes', 'questoes', 'tentativas', 'progresso_modulos', 'certificados', 'auditoria', 'config'];
const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// ------------------------------------------------------------------ utilidades
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const deb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const soDigitos = (s) => String(s || '').replace(/\D/g, '');
const mascCpf = (cpf) => { const d = soDigitos(cpf); return `***.${d.slice(3, 6)}.${d.slice(6, 9)}-**`; };
const uidNovo = () => b64(crypto.getRandomValues(new Uint8Array(9))).replace(/\+/g, '-').replace(/\//g, '_');
const agora = () => new Date().toISOString().replace(/\.\d+Z$/, 'Z');

function cpfValido(cpf) {
  const d = soDigitos(cpf);
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  for (const n of [9, 10]) {
    let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i);
    if (((s * 10) % 11) % 10 !== +d[n]) return false;
  }
  return true;
}

let _chaves;
async function chaves(env) {
  if (!env.CHAVE_DADOS || !env.CHAVE_HMAC) throw new Error('Chaves de cifra ainda não configuradas no Cloudflare');
  if (!_chaves) _chaves = {
    dados: await crypto.subtle.importKey('raw', deb64(env.CHAVE_DADOS), 'AES-GCM', false, ['encrypt', 'decrypt']),
    hmac: await crypto.subtle.importKey('raw', deb64(env.CHAVE_HMAC), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']),
  };
  return _chaves;
}
async function cifrar(env, txt) {
  if (txt == null || txt === '') return null;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, (await chaves(env)).dados, enc.encode(String(txt)));
  const out = new Uint8Array(12 + c.byteLength); out.set(iv); out.set(new Uint8Array(c), 12);
  return 'v1:' + b64(out);
}
async function decifrar(env, s) {
  if (!s) return null;
  const raw = deb64(s.slice(3));
  return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, (await chaves(env)).dados, raw.slice(12)));
}
async function hmac(env, txt) {
  const sig = await crypto.subtle.sign('HMAC', (await chaves(env)).hmac, enc.encode(txt));
  return [...new Uint8Array(sig)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
async function iguais(a, b) { // comparação em tempo constante do token
  const [x, y] = await Promise.all([a, b].map((s) => crypto.subtle.digest('SHA-256', enc.encode(s || ''))));
  const u = new Uint8Array(x), v = new Uint8Array(y); let r = 0;
  for (let i = 0; i < u.length; i++) r |= u[i] ^ v[i];
  return r === 0;
}

function cors(req) {
  const o = req.headers.get('Origin');
  return {
    'Access-Control-Allow-Origin': ORIGENS.includes(o) ? o : ORIGENS[0],
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin',
  };
}
const json = (req, dados, status = 200, cache = 0) => new Response(JSON.stringify(dados), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cache ? `public, max-age=${cache}` : 'no-store', ...cors(req) } });
const erro = (req, status, msg) => json(req, { erro: msg }, status);

const todos = async (env, sql, ...a) => (await env.DB.prepare(sql).bind(...a).all()).results;
const um = (env, sql, ...a) => env.DB.prepare(sql).bind(...a).first();
const exec = (env, sql, ...a) => env.DB.prepare(sql).bind(...a).run();
const auditar = (env, ator, acao, tabela, id, det) =>
  exec(env, 'INSERT INTO auditoria(ator,acao,tabela,registro_id,detalhe) VALUES(?,?,?,?,?)', ator, acao, tabela, id ?? null, det ?? null);

// ------------------------------------------------------------------ rotas públicas
async function listaCursos(env) {
  return todos(env, `SELECT c.codigo, c.sigla, c.titulo, c.carga_texto, c.carga_horas, c.validade_meses, c.segmento, c.categoria,
      c.cor, c.icone, c.ordem, e.modulos, e.videos, e.turmas, e.alunos, e.certificados_validos
    FROM cursos c JOIN v_estatisticas_cursos e ON e.curso_id = c.id WHERE c.publicado = 1 ORDER BY c.ordem`);
}

async function autor(env) {
  const org = await um(env, 'SELECT razao_social, nome_fantasia, cnpj, endereco, telefones, email, site, logo_url FROM organizacao LIMIT 1');
  const i = await um(env, 'SELECT uid, nome, formacao, registros, funcao, foto_url FROM instrutores WHERE principal = 1 AND ativo = 1 LIMIT 1');
  if (i) i.registros = JSON.parse(i.registros);
  return { organizacao: org, instrutor: i };
}

async function curso(env, codigo) {
  const c = await um(env, `SELECT id, codigo, sigla, titulo, titulo_certificado, norma, segmento, categoria, carga_horas, carga_texto,
    validade_meses, modalidade, cor, icone, aviso, atualizado_em FROM cursos WHERE codigo = ? AND publicado = 1`, codigo);
  if (!c) return null;
  const [vig, mods, vids, leg] = await Promise.all([
    todos(env, 'SELECT rotulo, texto FROM curso_vigencias WHERE curso_id = ? ORDER BY ordem', c.id),
    todos(env, 'SELECT id, ordem, titulo, conteudo, pontos_chave FROM modulos WHERE curso_id = ? ORDER BY ordem', c.id),
    todos(env, `SELECT mv.modulo_id, v.youtube_id, v.titulo, v.canal, v.tipo FROM modulo_videos mv
      JOIN videos v ON v.id = mv.video_id JOIN modulos m ON m.id = mv.modulo_id WHERE m.curso_id = ? ORDER BY mv.modulo_id, mv.ordem`, c.id),
    todos(env, `SELECT l.tipo, l.identificacao, l.descricao, l.publicacao, l.vigencia, l.situacao, l.conferido_em
      FROM curso_legislacao cl JOIN legislacao l ON l.id = cl.legislacao_id WHERE cl.curso_id = ? ORDER BY l.publicacao`, c.id),
  ]);
  delete c.id;
  return { ...c, vigencia: vig, legislacao: leg,
    modulos: mods.map((m) => ({ ordem: m.ordem, titulo: m.titulo, conteudo: JSON.parse(m.conteudo), pontos_chave: JSON.parse(m.pontos_chave),
      videos: vids.filter((v) => v.modulo_id === m.id).map(({ modulo_id, ...v }) => v) })) };
}

async function estatisticas(env) {
  return { gerais: await um(env, 'SELECT * FROM v_estatisticas_gerais'),
    por_curso: await todos(env, 'SELECT codigo, sigla, modulos, videos, turmas, alunos, certificados_validos FROM v_estatisticas_cursos') };
}

async function validar(env, numero, codigo) {
  numero = String(numero || '').trim().toUpperCase(); codigo = String(codigo || '').trim().toUpperCase();
  if (!/^CT-\d{4}-\d{4}$/.test(numero) || !/^[A-Z0-9]{6}$/.test(codigo)) return { encontrado: false };
  const r = await um(env, 'SELECT * FROM v_validacao WHERE numero = ?', numero);
  if (!r || !(await iguais(r.codigo, codigo))) return { encontrado: false };
  const hoje = new Date().toISOString().slice(0, 10);
  const situacao = r.situacao === 'valido' && r.valido_ate && r.valido_ate < hoje ? 'vencido' : r.situacao;
  return { encontrado: true, numero: r.numero, situacao, aluno: await decifrar(env, r.nome_cif), cpf: r.cpf_masc,
    curso: r.curso, carga_horas: r.carga_horas, realizacao: r.periodo_texto, local: r.local, emitido_em: r.emitido_em,
    valido_ate: r.valido_ate, validade_meses: r.validade_meses, assinatura: r.assinado_em ? { por: r.assinado_por, em: r.assinado_em, tipo: r.assinatura_tipo } : null,
    via_consulta_drive_id: r.via_consulta_drive_id };
}

// ------------------------------------------------------------------ rotas administrativas
async function salvarAluno(env, b) {
  const cpf = soDigitos(b.cpf);
  if (!b.nome || !cpfValido(cpf)) throw new Error('Informe nome e um CPF válido');
  const ch = await hmac(env, cpf);
  const campos = { nome_cif: await cifrar(env, b.nome.trim()), cpf_cif: await cifrar(env, cpf), cpf_masc: mascCpf(cpf),
    email_cif: await cifrar(env, b.email?.trim().toLowerCase()), email_hmac: b.email ? await hmac(env, b.email.trim().toLowerCase()) : null,
    telefone_cif: await cifrar(env, b.telefone), nascimento_cif: await cifrar(env, b.nascimento),
    consentimento_lgpd_em: b.consentimento_lgpd_em ?? null };
  const ex = await um(env, 'SELECT id, uid FROM alunos WHERE cpf_hmac = ?', ch);
  if (ex) {
    const sets = Object.entries(campos).filter(([, v]) => v != null);
    await exec(env, `UPDATE alunos SET ${sets.map(([k]) => k + ' = ?').join(', ')} WHERE id = ?`, ...sets.map(([, v]) => v), ex.id);
    await auditar(env, 'admin', 'alterar', 'alunos', ex.id);
    return { id: ex.id, uid: ex.uid, novo: false };
  }
  const uid = uidNovo();
  const r = await exec(env, `INSERT INTO alunos(uid, cpf_hmac, ${Object.keys(campos).join(', ')}) VALUES(?, ?, ${Object.keys(campos).map(() => '?').join(', ')})`,
    uid, ch, ...Object.values(campos));
  await auditar(env, 'admin', 'criar', 'alunos', r.meta.last_row_id);
  return { id: r.meta.last_row_id, uid, novo: true };
}

async function criarTurma(env, b) {
  const c = await um(env, 'SELECT id, carga_horas FROM cursos WHERE codigo = ?', b.curso);
  if (!c) throw new Error('Curso inexistente: ' + b.curso);
  for (const k of ['codigo', 'data_inicio', 'data_fim', 'periodo_texto', 'local', 'cidade_uf'])
    if (!b[k]) throw new Error('Campo obrigatório: ' + k);
  const uid = uidNovo();
  const r = await exec(env, `INSERT INTO turmas(uid, codigo, curso_id, data_inicio, data_fim, periodo_texto, local, cidade_uf, carga_horas, status)
    VALUES(?,?,?,?,?,?,?,?,?,?)`, uid, b.codigo, c.id, b.data_inicio, b.data_fim, b.periodo_texto, b.local, b.cidade_uf,
    b.carga_horas ?? c.carga_horas, b.status ?? 'concluida');
  const tid = r.meta.last_row_id;
  const instr = b.instrutores?.length ? b.instrutores : [{ papel: 'Responsável Técnico / Instrutor' }];
  for (const i of instr) {
    const row = i.uid ? await um(env, 'SELECT id FROM instrutores WHERE uid = ?', i.uid) : await um(env, 'SELECT id FROM instrutores WHERE principal = 1');
    if (row) await exec(env, 'INSERT INTO turma_instrutores VALUES(?,?,?)', tid, row.id, i.papel);
  }
  await auditar(env, 'admin', 'criar', 'turmas', tid, b.codigo);
  return { id: tid, uid, codigo: b.codigo };
}

function somarMeses(iso, m) {
  const [y, mo, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, mo - 1 + m, 1));
  const ult = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate();
  dt.setUTCDate(Math.min(d, ult)); return dt.toISOString().slice(0, 10);
}

async function emitirCertificado(env, b) {
  const t = await um(env, `SELECT t.id, t.data_fim, c.validade_meses FROM turmas t JOIN cursos c ON c.id = t.curso_id WHERE t.codigo = ?`, b.turma);
  if (!t) throw new Error('Turma inexistente: ' + b.turma);
  const aluno = await salvarAluno(env, b);
  let m = await um(env, 'SELECT id FROM matriculas WHERE aluno_id = ? AND turma_id = ?', aluno.id, t.id);
  if (!m) {
    const r = await exec(env, `INSERT INTO matriculas(uid, aluno_id, turma_id, status, frequencia_pct, nota_final, concluida_em) VALUES(?,?,?,?,?,?,?)`,
      uidNovo(), aluno.id, t.id, 'aprovado', b.frequencia ?? 100, b.nota ?? 10, t.data_fim);
    m = { id: r.meta.last_row_id };
  }
  const ja = await um(env, 'SELECT numero, codigo FROM certificados WHERE matricula_id = ?', m.id);
  if (ja) return { ...ja, ja_existia: true };
  const ano = (b.emitido_em || new Date().toISOString()).slice(0, 4);
  const ult = await um(env, `SELECT MAX(CAST(substr(numero, 9) AS INTEGER)) AS n FROM certificados WHERE numero LIKE ?`, `CT-${ano}-%`);
  const numero = `CT-${ano}-${String((ult?.n || 0) + 1).padStart(4, '0')}`;
  const codigo = [...crypto.getRandomValues(new Uint8Array(6))].map((x) => ALFABETO[x % 32]).join('');
  const r = await exec(env, `INSERT INTO certificados(numero, codigo, matricula_id, emitido_em, local_emissao, validade_meses, valido_ate, situacao)
    VALUES(?,?,?,?,?,?,?, 'valido')`, numero, codigo, m.id, b.emitido_em || new Date().toISOString().slice(0, 10),
    b.local_emissao || 'São Mateus/ES', t.validade_meses, t.validade_meses ? somarMeses(t.data_fim, t.validade_meses) : null);
  await auditar(env, 'admin', 'criar', 'certificados', r.meta.last_row_id, numero);
  return { numero, codigo, cpf: mascCpf(b.cpf), aluno_uid: aluno.uid };
}

async function atualizarCertificado(env, numero, b) {
  const c = await um(env, 'SELECT id FROM certificados WHERE numero = ?', numero);
  if (!c) throw new Error('Certificado inexistente');
  const ok = ['assinado_por', 'assinado_em', 'assinatura_tipo', 'via_consulta_drive_id', 'situacao', 'observacao'];
  const sets = Object.entries(b).filter(([k]) => ok.includes(k));
  if (!sets.length) throw new Error('Nada para alterar');
  await exec(env, `UPDATE certificados SET ${sets.map(([k]) => k + ' = ?').join(', ')} WHERE id = ?`, ...sets.map(([, v]) => v), c.id);
  await auditar(env, 'admin', b.situacao === 'revogado' ? 'revogar' : 'alterar', 'certificados', c.id, numero);
  return { numero, alterado: sets.map(([k]) => k) };
}

async function alunosDecifrados(env) {
  const rows = await todos(env, `SELECT a.id, a.uid, a.nome_cif, a.cpf_cif, a.cpf_masc, a.email_cif, a.telefone_cif, a.criado_em,
    (SELECT COUNT(*) FROM matriculas m WHERE m.aluno_id = a.id) AS matriculas FROM alunos a ORDER BY a.id`);
  const out = [];
  for (const r of rows) out.push({ id: r.id, uid: r.uid, nome: await decifrar(env, r.nome_cif), cpf: await decifrar(env, r.cpf_cif),
    email: await decifrar(env, r.email_cif), telefone: await decifrar(env, r.telefone_cif), matriculas: r.matriculas, criado_em: r.criado_em });
  await auditar(env, 'admin', 'consultar_dado_pessoal', 'alunos', null, `${out.length} registros`);
  return out;
}

// ------------------------------------------------------------------ roteador
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(req) });
    const url = new URL(req.url); const p = url.pathname.replace(/\/+$/, '');
    try {
      if (req.method === 'GET') {
        if (p === '/api/saude') return json(req, { ok: true, quando: agora(), versao: (await um(env, "SELECT valor FROM config WHERE chave='versao_esquema'"))?.valor });
        if (p === '/api/site') return json(req, { ...(await autor(env)), estatisticas: (await estatisticas(env)).gerais, cursos: await listaCursos(env) }, 200, 300);
        if (p === '/api/cursos') return json(req, await listaCursos(env), 200, 300);
        if (p.startsWith('/api/cursos/')) {
          const c = await curso(env, decodeURIComponent(p.split('/')[3]));
          return c ? json(req, c, 200, 300) : erro(req, 404, 'Curso não encontrado');
        }
        if (p === '/api/conteudo') {
          const lista = await listaCursos(env);
          const cursos = []; for (const c of lista) cursos.push(await curso(env, c.codigo));
          return json(req, { ...(await autor(env)), atualizado: (await um(env, "SELECT valor FROM config WHERE chave='conteudo_atualizado_em'"))?.valor,
            estatisticas: (await estatisticas(env)).gerais, cursos }, 200, 300);
        }
        if (p === '/api/estatisticas') return json(req, await estatisticas(env), 200, 300);
        if (p === '/api/validar') return json(req, await validar(env, url.searchParams.get('c'), url.searchParams.get('k')));
      }
      if (p.startsWith('/api/admin/')) {
        const tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
        if (!env.TOKEN_ADMIN || !(await iguais(tok, env.TOKEN_ADMIN))) return erro(req, 401, 'Não autorizado');
        const corpo = ['POST', 'PATCH'].includes(req.method) ? await req.json() : null;
        const seg = p.split('/');
        if (req.method === 'GET' && seg[3] === 'tabelas' && TABELAS.includes(seg[4]))
          return json(req, await todos(env, `SELECT * FROM ${seg[4]} ORDER BY 1`));
        if (req.method === 'GET' && p === '/api/admin/alunos') return json(req, await alunosDecifrados(env));
        if (req.method === 'POST' && p === '/api/admin/alunos') return json(req, await salvarAluno(env, corpo), 201);
        if (req.method === 'POST' && p === '/api/admin/turmas') return json(req, await criarTurma(env, corpo), 201);
        if (req.method === 'POST' && p === '/api/admin/certificados') return json(req, await emitirCertificado(env, corpo), 201);
        if (req.method === 'PATCH' && seg[3] === 'certificados' && seg[4]) return json(req, await atualizarCertificado(env, decodeURIComponent(seg[4]), corpo));
      }
      return erro(req, 404, 'Rota não encontrada');
    } catch (e) {
      return erro(req, 400, e.message || 'Erro');
    }
  },
};
