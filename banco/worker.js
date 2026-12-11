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
//   GET  /api/conteudo                   vitrine do site: cursos, conteúdo programático (títulos), vigência; sem o conteúdo das aulas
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
//   GET   /api/admin/turmas               turmas com curso e nº de alunos
//   GET   /api/admin/desempenho           progresso, tentativas e notas por matrícula
//   POST  /api/admin/matriculas           {nome,cpf,turma} matricula e devolve o código de primeiro acesso
//   POST  /api/admin/acesso               {cpf} novo código de acesso (zera a senha)
//
// Área do aluno (cabeçalho Authorization: Bearer <token da sessão>):
//   POST  /api/aluno/ativar               {cpf,codigo,senha,aceite} primeiro acesso: cria a senha e abre sessão
//   POST  /api/aluno/entrar               {cpf,senha}
//   POST  /api/aluno/sair
//   GET   /api/aluno/painel               cursos matriculados, progresso, tentativas
//   GET   /api/aluno/curso/:codigo        conteúdo completo das aulas (só se matriculado no curso)
//   POST  /api/aluno/progresso            {curso,modulo,feito}
//   POST  /api/aluno/prova/iniciar        {curso} 10 questões sorteadas (exige 100% dos módulos)
//   POST  /api/aluno/prova/enviar         {prova,respostas[]} correção imediata; abaixo de 70% zera o progresso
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

// vitrine pública: dados do curso e conteúdo programático (só os títulos dos módulos)
async function cursoPublico(env, codigo) {
  const c = await curso(env, codigo);
  if (!c) return null;
  return { ...c, modulos: c.modulos.map((m) => ({ ordem: m.ordem, titulo: m.titulo })), restrito: true };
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
  const instr = b.instrutores?.length ? b.instrutores : [{ papel: 'Responsável Técnico / Instrutor' },
    // NR 10 (e NR 10 Telecom): o engenheiro eletricista Rafael Boroto Pasitto assina junto
    ...(String(b.curso).startsWith('nr10') ? [{ uid: 'bbsIxIheOEq-', papel: 'Engenheiro Eletricista' }] : [])];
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


// ------------------------------------------------------------------ área do aluno
// Senhas: PBKDF2-SHA256 (100.000 iterações, sal de 16 bytes). Sessões: token aleatório; o banco guarda só o SHA-256.
const ITER = 100000, SESSAO_DIAS = 7, MAX_FALHAS = 5, BLOQUEIO_MIN = 15;
const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const maisMin = (min) => new Date(Date.now() + min * 60000).toISOString().replace(/\.\d+Z$/, 'Z');
const embaralhar = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const codigoAcesso = () => { const c = [...crypto.getRandomValues(new Uint8Array(8))].map((x) => ALFABETO[x % 32]).join(''); return c.slice(0, 4) + '-' + c.slice(4); };
const normCodigo = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

async function hashSenha(senha, salB64) {
  const sal = salB64 ? deb64(salB64) : crypto.getRandomValues(new Uint8Array(16));
  const k = await crypto.subtle.importKey('raw', enc.encode(senha), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: ITER }, k, 256);
  return `pbkdf2-sha256$${ITER}$${b64(sal)}$${b64(bits)}`;
}
async function confereSenha(senha, guardado) {
  if (!guardado) return false;
  const [, , sal] = guardado.split('$');
  return iguais(await hashSenha(senha, sal), guardado);
}
function senhaForte(s) {
  if (typeof s !== 'string' || s.length < 8) throw new Error('A senha deve ter pelo menos 8 caracteres');
  if (!/[A-Za-z]/.test(s) || !/\d/.test(s)) throw new Error('A senha deve ter letras e números');
}

// usuário do aluno; cria se não existir
async function usuarioDoAluno(env, alunoId, cpfHmac) {
  let u = await um(env, 'SELECT * FROM usuarios WHERE aluno_id = ?', alunoId);
  if (!u) {
    await exec(env, "INSERT INTO usuarios(uid, papel, aluno_id, login_hmac) VALUES(?, 'aluno', ?, ?)", uidNovo(), alunoId, cpfHmac);
    u = await um(env, 'SELECT * FROM usuarios WHERE aluno_id = ?', alunoId);
  }
  return u;
}
async function novoCodigo(env, usuarioId) {
  const codigo = codigoAcesso();
  await exec(env, 'UPDATE usuarios SET codigo_hash = ?, codigo_expira_em = ?, falhas = 0, bloqueado_ate = NULL WHERE id = ?',
    await hmac(env, 'acesso:' + normCodigo(codigo)), maisMin(60 * 24 * 30), usuarioId);
  return codigo;
}

// ---- admin: matricular aluno numa turma e entregar código de acesso
async function matricular(env, b) {
  const t = await um(env, 'SELECT t.id, t.codigo, c.codigo AS curso, c.titulo FROM turmas t JOIN cursos c ON c.id = t.curso_id WHERE t.codigo = ?', b.turma);
  if (!t) throw new Error('Turma inexistente: ' + b.turma);
  const aluno = await salvarAluno(env, b);
  let m = await um(env, 'SELECT id FROM matriculas WHERE aluno_id = ? AND turma_id = ?', aluno.id, t.id);
  if (!m) {
    const r = await exec(env, "INSERT INTO matriculas(uid, aluno_id, turma_id, status) VALUES(?,?,?, 'inscrito')", uidNovo(), aluno.id, t.id);
    m = { id: r.meta.last_row_id };
    await auditar(env, 'admin', 'criar', 'matriculas', m.id, t.codigo);
  }
  const u = await usuarioDoAluno(env, aluno.id, await hmac(env, soDigitos(b.cpf)));
  const codigo = (!u.senha_hash || b.novo_codigo) ? await novoCodigo(env, u.id) : null;
  return { turma: t.codigo, curso: t.titulo, cpf: mascCpf(b.cpf), codigo_acesso: codigo,
    aviso: codigo ? 'Entregue o código ao aluno. Ele vale 30 dias e serve para o primeiro acesso.' : 'O aluno já tem senha; ele entra com CPF e senha.' };
}
async function codigoNovoAdmin(env, b) {
  const cpf = soDigitos(b.cpf);
  const a = await um(env, 'SELECT id, cpf_hmac FROM alunos WHERE cpf_hmac = ?', await hmac(env, cpf));
  if (!a) throw new Error('Aluno não encontrado');
  const u = await usuarioDoAluno(env, a.id, a.cpf_hmac);
  await exec(env, 'UPDATE usuarios SET senha_hash = NULL WHERE id = ?', u.id);
  await exec(env, 'DELETE FROM sessoes WHERE usuario_id = ?', u.id);
  await auditar(env, 'admin', 'novo_codigo', 'usuarios', u.id);
  return { cpf: mascCpf(cpf), codigo_acesso: await novoCodigo(env, u.id) };
}
async function turmasAdmin(env) {
  return todos(env, `SELECT t.codigo, c.codigo AS curso, c.sigla, t.periodo_texto, t.local, t.cidade_uf, t.status,
    (SELECT COUNT(*) FROM matriculas m WHERE m.turma_id = t.id) AS alunos FROM turmas t JOIN cursos c ON c.id = t.curso_id ORDER BY t.id DESC`);
}
async function desempenhoAdmin(env) {
  const rows = await todos(env, `SELECT m.id, a.nome_cif, a.cpf_masc, t.codigo AS turma, c.sigla, c.id AS curso_id, m.status,
      (SELECT COUNT(*) FROM modulos x WHERE x.curso_id = c.id) AS total,
      (SELECT COUNT(*) FROM progresso_modulos p JOIN modulos x ON x.id = p.modulo_id WHERE p.aluno_id = a.id AND x.curso_id = c.id) AS feitos,
      (SELECT COUNT(*) FROM tentativas te WHERE te.matricula_id = m.id) AS tentativas,
      (SELECT MAX(percentual) FROM tentativas te WHERE te.matricula_id = m.id) AS melhor,
      (SELECT percentual FROM tentativas te WHERE te.matricula_id = m.id ORDER BY te.id DESC LIMIT 1) AS ultima,
      (SELECT numero FROM certificados ce WHERE ce.matricula_id = m.id) AS certificado,
      (SELECT senha_hash IS NOT NULL FROM usuarios u WHERE u.aluno_id = a.id) AS ativou
    FROM matriculas m JOIN alunos a ON a.id = m.aluno_id JOIN turmas t ON t.id = m.turma_id JOIN cursos c ON c.id = t.curso_id ORDER BY m.id DESC`);
  const out = [];
  for (const r of rows) out.push({ aluno: await decifrar(env, r.nome_cif), cpf: r.cpf_masc, turma: r.turma, curso: r.sigla, status: r.status,
    progresso: r.total ? Math.round(100 * r.feitos / r.total) : 0, tentativas: r.tentativas, melhor: r.melhor, ultima: r.ultima,
    certificado: r.certificado, ativou: !!r.ativou });
  await auditar(env, 'admin', 'consultar_dado_pessoal', 'matriculas', null, `${out.length} registros`);
  return out;
}

// ---- aluno: primeiro acesso, login e sessão
async function abrirSessao(env, u) {
  const token = b64(crypto.getRandomValues(new Uint8Array(32))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  await exec(env, 'DELETE FROM sessoes WHERE usuario_id = ? AND expira_em < ?', u.id, agora());
  await exec(env, 'INSERT INTO sessoes(usuario_id, token_hash, expira_em) VALUES(?,?,?)', u.id, await sha256(token), maisMin(60 * 24 * SESSAO_DIAS));
  await exec(env, 'UPDATE usuarios SET ultimo_acesso = ?, falhas = 0, bloqueado_ate = NULL WHERE id = ?', agora(), u.id);
  return { token, expira_em: maisMin(60 * 24 * SESSAO_DIAS) };
}
async function usuarioPorCpf(env, cpf) {
  const a = await um(env, 'SELECT id FROM alunos WHERE cpf_hmac = ?', await hmac(env, soDigitos(cpf)));
  return a ? um(env, "SELECT * FROM usuarios WHERE aluno_id = ? AND papel = 'aluno' AND ativo = 1", a.id) : null;
}
async function falhou(env, u) {
  if (!u) return;
  const f = (u.falhas || 0) + 1;
  await exec(env, 'UPDATE usuarios SET falhas = ?, bloqueado_ate = ? WHERE id = ?', f, f >= MAX_FALHAS ? maisMin(BLOQUEIO_MIN) : null, u.id);
}
const bloqueado = (u) => u?.bloqueado_ate && u.bloqueado_ate > agora();
const ERRO_LOGIN = 'CPF, código ou senha incorretos';

async function ativar(env, b) {
  const u = await usuarioPorCpf(env, b.cpf);
  if (bloqueado(u)) throw new Error(`Muitas tentativas. Tente de novo em ${BLOQUEIO_MIN} minutos.`);
  const ok = u && u.codigo_hash && u.codigo_expira_em > agora() && await iguais(await hmac(env, 'acesso:' + normCodigo(b.codigo)), u.codigo_hash);
  if (!ok) { await falhou(env, u); throw new Error(ERRO_LOGIN); }
  if (!b.aceite) throw new Error('É preciso concordar com o uso dos dados para o treinamento');
  senhaForte(b.senha);
  await exec(env, 'UPDATE usuarios SET senha_hash = ?, codigo_hash = NULL, codigo_expira_em = NULL WHERE id = ?', await hashSenha(b.senha), u.id);
  await exec(env, 'UPDATE alunos SET consentimento_lgpd_em = COALESCE(consentimento_lgpd_em, ?) WHERE id = ?', agora(), u.aluno_id);
  await auditar(env, 'aluno:' + u.uid, 'ativar_conta', 'usuarios', u.id);
  return abrirSessao(env, u);
}
async function entrar(env, b) {
  const u = await usuarioPorCpf(env, b.cpf);
  if (bloqueado(u)) throw new Error(`Muitas tentativas. Tente de novo em ${BLOQUEIO_MIN} minutos.`);
  if (!u || !(await confereSenha(String(b.senha || ''), u.senha_hash))) { await falhou(env, u); throw new Error(ERRO_LOGIN); }
  return abrirSessao(env, u);
}
async function sessao(env, req) {
  const tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!tok) return null;
  return um(env, `SELECT u.id, u.uid, u.aluno_id, s.id AS sessao_id FROM sessoes s JOIN usuarios u ON u.id = s.usuario_id
    WHERE s.token_hash = ? AND s.expira_em > ? AND u.ativo = 1`, await sha256(tok), agora());
}

// matrícula mais recente do aluno no curso (só cursos em que está matriculado)
async function matriculaNoCurso(env, alunoId, curso) {
  return um(env, `SELECT m.id, m.status, c.id AS curso_id, c.codigo, (SELECT COUNT(*) FROM certificados ce WHERE ce.matricula_id = m.id) AS tem_cert
    FROM matriculas m JOIN turmas t ON t.id = m.turma_id JOIN cursos c ON c.id = t.curso_id
    WHERE m.aluno_id = ? AND c.codigo = ? AND m.status <> 'cancelado' ORDER BY m.id DESC LIMIT 1`, alunoId, curso);
}
async function feitosNoCurso(env, alunoId, cursoId) {
  return (await todos(env, `SELECT x.ordem FROM progresso_modulos p JOIN modulos x ON x.id = p.modulo_id
    WHERE p.aluno_id = ? AND x.curso_id = ? ORDER BY x.ordem`, alunoId, cursoId)).map((r) => r.ordem);
}

async function painel(env, s) {
  const a = await um(env, 'SELECT nome_cif, cpf_masc FROM alunos WHERE id = ?', s.aluno_id);
  const mats = await todos(env, `SELECT m.id, m.status, m.nota_final, t.codigo AS turma, t.periodo_texto, c.id AS curso_id, c.codigo, c.sigla, c.titulo, c.icone, c.cor,
      (SELECT COUNT(*) FROM modulos x WHERE x.curso_id = c.id) AS total,
      (SELECT numero FROM certificados ce WHERE ce.matricula_id = m.id) AS certificado
    FROM matriculas m JOIN turmas t ON t.id = m.turma_id JOIN cursos c ON c.id = t.curso_id
    WHERE m.aluno_id = ? AND m.status <> 'cancelado' AND m.id IN (SELECT MAX(m2.id) FROM matriculas m2 JOIN turmas t2 ON t2.id = m2.turma_id WHERE m2.aluno_id = ? GROUP BY t2.curso_id)
    ORDER BY c.ordem`, s.aluno_id, s.aluno_id);
  const cursos = [];
  for (const m of mats) {
    const feitos = await feitosNoCurso(env, s.aluno_id, m.curso_id);
    const tent = await todos(env, 'SELECT percentual, aprovado, acertos, total, realizada_em FROM tentativas WHERE matricula_id = ? ORDER BY id', m.id);
    const aprovado = tent.some((x) => x.aprovado);
    cursos.push({ codigo: m.codigo, sigla: m.sigla, titulo: m.titulo, icone: m.icone, cor: m.cor, turma: m.turma, periodo: m.periodo_texto,
      status: m.status, modulos_total: m.total, feitos, progresso: m.total ? Math.round(100 * feitos.length / m.total) : 0,
      tentativas: tent, aprovado_na_prova: aprovado, prova_liberada: !aprovado && feitos.length === m.total, certificado: m.certificado });
  }
  return { nome: await decifrar(env, a.nome_cif), cpf: a.cpf_masc, minimo_pct: 70, cursos };
}

async function progresso(env, s, b) {
  const m = await matriculaNoCurso(env, s.aluno_id, b.curso);
  if (!m) throw new Error('Você não está matriculado neste curso');
  const mod = await um(env, 'SELECT id FROM modulos WHERE curso_id = ? AND ordem = ?', m.curso_id, Number(b.modulo));
  if (!mod) throw new Error('Módulo inexistente');
  if (b.feito === false) await exec(env, 'DELETE FROM progresso_modulos WHERE aluno_id = ? AND modulo_id = ?', s.aluno_id, mod.id);
  else await exec(env, 'INSERT OR IGNORE INTO progresso_modulos(aluno_id, modulo_id) VALUES(?, ?)', s.aluno_id, mod.id);
  if (m.status === 'inscrito') await exec(env, "UPDATE matriculas SET status = 'cursando' WHERE id = ?", m.id);
  return { feitos: await feitosNoCurso(env, s.aluno_id, m.curso_id) };
}

async function iniciarProva(env, s, b) {
  const m = await matriculaNoCurso(env, s.aluno_id, b.curso);
  if (!m) throw new Error('Você não está matriculado neste curso');
  const total = (await um(env, 'SELECT COUNT(*) AS n FROM modulos WHERE curso_id = ?', m.curso_id)).n;
  if ((await feitosNoCurso(env, s.aluno_id, m.curso_id)).length < total) throw new Error('Conclua todos os módulos para liberar a avaliação');
  if (await um(env, 'SELECT 1 FROM tentativas WHERE matricula_id = ? AND aprovado = 1', m.id)) throw new Error('Você já foi aprovado nesta avaliação');
  const av = await um(env, "SELECT id FROM avaliacoes WHERE curso_id = ? AND tipo = 'teorica'", m.curso_id);
  const n = Number((await um(env, "SELECT valor FROM config WHERE chave = 'prova_questoes'"))?.valor || 10);
  const qs = embaralhar(await todos(env, 'SELECT id, enunciado, alternativas FROM questoes WHERE avaliacao_id = ?', av.id)).slice(0, n);
  const itens = qs.map((q) => ({ id: q.id, perm: embaralhar([0, 1, 2, 3].slice(0, JSON.parse(q.alternativas).length)) }));
  const uid = uidNovo();
  await exec(env, 'DELETE FROM provas_abertas WHERE matricula_id = ?', m.id);
  await exec(env, 'INSERT INTO provas_abertas(uid, matricula_id, avaliacao_id, questoes, expira_em) VALUES(?,?,?,?,?)', uid, m.id, av.id, JSON.stringify(itens), maisMin(180));
  return { prova: uid, minimo_pct: 70, questoes: qs.map((q, i) => { const alts = JSON.parse(q.alternativas); return { n: i + 1, enunciado: q.enunciado, alternativas: itens[i].perm.map((j) => alts[j]) }; }) };
}

async function enviarProva(env, s, b) {
  const p = await um(env, `SELECT pa.*, m.aluno_id, m.status, t.curso_id, (SELECT COUNT(*) FROM certificados ce WHERE ce.matricula_id = m.id) AS tem_cert
    FROM provas_abertas pa JOIN matriculas m ON m.id = pa.matricula_id JOIN turmas t ON t.id = m.turma_id WHERE pa.uid = ?`, b.prova);
  if (!p || p.aluno_id !== s.aluno_id) throw new Error('Avaliação não encontrada. Comece de novo.');
  if (p.expira_em < agora()) { await exec(env, 'DELETE FROM provas_abertas WHERE id = ?', p.id); throw new Error('O tempo desta avaliação expirou. Comece de novo.'); }
  const itens = JSON.parse(p.questoes); const resp = Array.isArray(b.respostas) ? b.respostas : [];
  if (resp.length !== itens.length || resp.some((r) => !Number.isInteger(r))) throw new Error('Responda todas as questões');
  let acertos = 0; const correcao = []; const revisar = new Set();
  for (let i = 0; i < itens.length; i++) {
    const q = await um(env, 'SELECT q.correta, q.explicacao, q.enunciado, m.titulo AS modulo, m.ordem FROM questoes q LEFT JOIN modulos m ON m.id = q.modulo_id WHERE q.id = ?', itens[i].id);
    const marcada = itens[i].perm[resp[i]]; const certa = marcada === q.correta;
    if (certa) acertos++; else revisar.add(JSON.stringify([q.ordem, q.modulo]));
    correcao.push({ n: i + 1, certa, resposta: resp[i], correta: itens[i].perm.indexOf(q.correta), explicacao: q.explicacao });
  }
  const pct = Math.round(1000 * acertos / itens.length) / 10, aprovado = pct >= 70;
  await exec(env, 'INSERT INTO tentativas(matricula_id, avaliacao_id, respostas, nota, acertos, total, percentual, aprovado) VALUES(?,?,?,?,?,?,?,?)',
    p.matricula_id, p.avaliacao_id, JSON.stringify(itens.map((it, i) => ({ q: it.id, marcada: it.perm[resp[i]] }))), pct / 10, acertos, itens.length, pct, aprovado ? 1 : 0);
  await exec(env, 'DELETE FROM provas_abertas WHERE id = ?', p.id);
  if (aprovado) {
    if (!p.tem_cert) await exec(env, "UPDATE matriculas SET status = 'aprovado', nota_final = ?, concluida_em = COALESCE(concluida_em, ?) WHERE id = ?", pct / 10, agora().slice(0, 10), p.matricula_id);
  } else {
    await exec(env, 'DELETE FROM progresso_modulos WHERE aluno_id = ? AND modulo_id IN (SELECT id FROM modulos WHERE curso_id = ?)', s.aluno_id, p.curso_id);
    if (!p.tem_cert) await exec(env, "UPDATE matriculas SET status = 'cursando' WHERE id = ?", p.matricula_id);
  }
  await auditar(env, 'aluno:' + s.uid, 'avaliacao', 'tentativas', null, `${pct}%`);
  return { acertos, total: itens.length, percentual: pct, aprovado, minimo_pct: 70,
    // gabarito comentado só para quem foi aprovado; quem refaz vê apenas o que errou e os módulos a revisar
    correcao: correcao.map((c) => aprovado ? c : { n: c.n, certa: c.certa, resposta: c.resposta }),
    revisar: [...revisar].map((x) => JSON.parse(x)).sort((a, b2) => a[0] - b2[0]).map(([ordem, titulo]) => ({ ordem, titulo })) };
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
          const c = await cursoPublico(env, decodeURIComponent(p.split('/')[3]));
          return c ? json(req, c, 200, 300) : erro(req, 404, 'Curso não encontrado');
        }
        if (p === '/api/conteudo') {
          const lista = await listaCursos(env);
          const cursos = []; for (const c of lista) cursos.push(await cursoPublico(env, c.codigo));
          return json(req, { ...(await autor(env)), atualizado: (await um(env, "SELECT valor FROM config WHERE chave='conteudo_atualizado_em'"))?.valor,
            estatisticas: (await estatisticas(env)).gerais, cursos }, 200, 300);
        }
        if (p === '/api/estatisticas') return json(req, await estatisticas(env), 200, 300);
        if (p === '/api/validar') return json(req, await validar(env, url.searchParams.get('c'), url.searchParams.get('k')));
      }
      if (p.startsWith('/api/aluno/')) {
        const corpo = req.method === 'POST' ? await req.json().catch(() => ({})) : null;
        if (req.method === 'POST' && p === '/api/aluno/ativar') return json(req, await ativar(env, corpo));
        if (req.method === 'POST' && p === '/api/aluno/entrar') return json(req, await entrar(env, corpo));
        const s = await sessao(env, req);
        if (!s) return erro(req, 401, 'Sessão expirada. Entre novamente.');
        if (req.method === 'POST' && p === '/api/aluno/sair') { await exec(env, 'DELETE FROM sessoes WHERE id = ?', s.sessao_id); return json(req, { ok: true }); }
        if (req.method === 'GET' && p === '/api/aluno/painel') return json(req, await painel(env, s));
        if (req.method === 'GET' && p.startsWith('/api/aluno/curso/')) {
          // conteúdo completo só para quem está matriculado no curso
          const codigo = decodeURIComponent(p.split('/')[4] || '');
          if (!(await matriculaNoCurso(env, s.aluno_id, codigo))) return erro(req, 403, 'Conteúdo disponível apenas para alunos matriculados neste curso');
          const c = await curso(env, codigo);
          return c ? json(req, c) : erro(req, 404, 'Curso não encontrado');
        }
        if (req.method === 'POST' && p === '/api/aluno/progresso') return json(req, await progresso(env, s, corpo));
        if (req.method === 'POST' && p === '/api/aluno/prova/iniciar') return json(req, await iniciarProva(env, s, corpo));
        if (req.method === 'POST' && p === '/api/aluno/prova/enviar') return json(req, await enviarProva(env, s, corpo));
        return erro(req, 404, 'Rota não encontrada');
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
        if (req.method === 'GET' && p === '/api/admin/turmas') return json(req, await turmasAdmin(env));
        if (req.method === 'GET' && p.startsWith('/api/admin/curso/')) {
          const c = await curso(env, decodeURIComponent(p.split('/')[4] || ''));
          return c ? json(req, c) : erro(req, 404, 'Curso não encontrado');
        }
        if (req.method === 'GET' && p === '/api/admin/desempenho') return json(req, await desempenhoAdmin(env));
        if (req.method === 'POST' && p === '/api/admin/matriculas') return json(req, await matricular(env, corpo), 201);
        if (req.method === 'POST' && p === '/api/admin/acesso') return json(req, await codigoNovoAdmin(env, corpo));
        if (req.method === 'POST' && p === '/api/admin/certificados') return json(req, await emitirCertificado(env, corpo), 201);
        if (req.method === 'PATCH' && seg[3] === 'certificados' && seg[4]) return json(req, await atualizarCertificado(env, decodeURIComponent(seg[4]), corpo));
      }
      return erro(req, 404, 'Rota não encontrada');
    } catch (e) {
      return erro(req, 400, e.message || 'Erro');
    }
  },
};
