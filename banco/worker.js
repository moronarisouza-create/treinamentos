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
//   POST  /api/aluno/estudo               {curso,modulo,segundos} pulso de estudo (a cada ~60 s com a aula aberta)
//   GET   /api/aluno/duvidas              dúvidas enviadas e respostas do instrutor
//   POST  /api/aluno/duvida               {curso,modulo?,pergunta}
//
// Ensino a distância (NR-01, item 1.7.9 e Anexo II) – versão 2 do esquema:
//   GET   /api/projeto/:codigo            projeto pedagógico do curso (público: Anexo II, item 4.1)
//   POST  /api/admin/migrar               cria as tabelas e colunas da versão 2 (pode rodar mais de uma vez)
//   POST  /api/admin/cursos/:codigo       altera modalidade, cargas, prazo, aviso e projeto pedagógico
//   POST  /api/admin/pratica              {cpf,turma,data,local,instrutor,resultado} registra a parte prática presencial
//   GET   /api/admin/registros?cpf=       registros de acesso, tempo de estudo e avaliações do aluno (fiscalização)
//   GET   /api/admin/duvidas              dúvidas dos alunos
//   POST  /api/admin/duvidas/responder    {uid,resposta}
// =====================================================================

import { rotasEsocial } from './esocial.js';
import PAGINA_ESOCIAL from './esocial.html';
import { rotasSst } from './sst.js';
import PAGINA_SST from './sst.html';
import SST_DOCS from './sst-docs.txt';
import PAGINA_PORTAL from './portal.html';

const ORIGENS = ['https://treinamentos.consegtreinar.com', 'https://validar.consegtreinar.com', 'https://consegtreinar.com', 'https://www.consegtreinar.com'];
const TABELAS = ['organizacao', 'instrutores', 'empresas_clientes', 'cursos', 'curso_vigencias', 'modulos', 'videos',
  'modulo_videos', 'legislacao', 'curso_legislacao', 'alunos', 'usuarios', 'turmas', 'turma_instrutores', 'matriculas',
  'presencas', 'avaliacoes', 'questoes', 'tentativas', 'progresso_modulos', 'certificados', 'auditoria', 'config',
  'acessos', 'estudo_tempo', 'duvidas'];
const MODALIDADES = ['ead', 'semipresencial', 'presencial'];
const FUSO_MIN = -180; // America/Sao_Paulo (UTC-3) para o limite diário de estudo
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
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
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
      c.modalidade, c.carga_ead_horas, c.carga_pratica_horas, c.cor, c.icone, c.ordem, e.modulos, e.videos, e.turmas, e.alunos, e.certificados_validos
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
    validade_meses, modalidade, carga_ead_horas, carga_pratica_horas, prazo_dias, dedicacao_diaria_min, max_horas_dia,
    projeto, projeto_versao, projeto_validado_em, projeto_validado_por, cor, icone, aviso, atualizado_em FROM cursos WHERE codigo = ? AND publicado = 1`, codigo);
  if (!c) return null;
  const [vig, mods, vids, leg] = await Promise.all([
    todos(env, 'SELECT rotulo, texto FROM curso_vigencias WHERE curso_id = ? ORDER BY ordem', c.id),
    todos(env, 'SELECT id, ordem, titulo, conteudo, pontos_chave, minutos_minimos FROM modulos WHERE curso_id = ? ORDER BY ordem', c.id),
    todos(env, `SELECT mv.modulo_id, v.youtube_id, v.titulo, v.canal, v.tipo FROM modulo_videos mv
      JOIN videos v ON v.id = mv.video_id JOIN modulos m ON m.id = mv.modulo_id WHERE m.curso_id = ? ORDER BY mv.modulo_id, mv.ordem`, c.id),
    todos(env, `SELECT l.tipo, l.identificacao, l.descricao, l.publicacao, l.vigencia, l.situacao, l.conferido_em
      FROM curso_legislacao cl JOIN legislacao l ON l.id = cl.legislacao_id WHERE cl.curso_id = ? ORDER BY l.publicacao`, c.id),
  ]);
  delete c.id; c.projeto = c.projeto ? JSON.parse(c.projeto) : null;
  return { ...c, vigencia: vig, legislacao: leg,
    modulos: mods.map((m) => ({ ordem: m.ordem, titulo: m.titulo, minutos_minimos: m.minutos_minimos, conteudo: JSON.parse(m.conteudo), pontos_chave: JSON.parse(m.pontos_chave),
      videos: vids.filter((v) => v.modulo_id === m.id).map(({ modulo_id, ...v }) => v) })) };
}

// vitrine pública: dados do curso e conteúdo programático (só os títulos dos módulos)
async function cursoPublico(env, codigo) {
  const c = await curso(env, codigo);
  if (!c) return null;
  const { projeto, ...resto } = c;
  return { ...resto, projeto_publicado: !!projeto, modulos: c.modulos.map((m) => ({ ordem: m.ordem, titulo: m.titulo, minutos_minimos: m.minutos_minimos })), restrito: true };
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
  const c = await um(env, 'SELECT id, carga_horas, modalidade FROM cursos WHERE codigo = ?', b.curso);
  if (!c) throw new Error('Curso inexistente: ' + b.curso);
  const modalidade = b.modalidade || c.modalidade || 'presencial';
  if (!MODALIDADES.includes(modalidade)) throw new Error('Modalidade inválida');
  if (c.modalidade === 'presencial' && modalidade !== 'presencial') throw new Error('Este curso só pode ser presencial');
  if (c.modalidade === 'semipresencial' && modalidade === 'ead') throw new Error('Este curso exige parte prática presencial: use semipresencial');
  for (const k of ['codigo', 'data_inicio', 'data_fim', 'periodo_texto', 'local', 'cidade_uf'])
    if (!b[k]) throw new Error('Campo obrigatório: ' + k);
  const uid = uidNovo();
  const r = await exec(env, `INSERT INTO turmas(uid, codigo, curso_id, data_inicio, data_fim, periodo_texto, local, cidade_uf, carga_horas, status, modalidade)
    VALUES(?,?,?,?,?,?,?,?,?,?,?)`, uid, b.codigo, c.id, b.data_inicio, b.data_fim, b.periodo_texto, b.local, b.cidade_uf,
    b.carga_horas ?? c.carga_horas, b.status ?? 'concluida', modalidade);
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
  const t = await um(env, `SELECT t.id, t.data_fim, t.modalidade, c.validade_meses FROM turmas t JOIN cursos c ON c.id = t.curso_id WHERE t.codigo = ?`, b.turma);
  if (!t) throw new Error('Turma inexistente: ' + b.turma);
  const aluno = await salvarAluno(env, b);
  let m = await um(env, 'SELECT id, pratica_resultado FROM matriculas WHERE aluno_id = ? AND turma_id = ?', aluno.id, t.id);
  if (t.modalidade && t.modalidade !== 'presencial') {
    // Anexo II da NR-01: só certifica quem concluiu a carga a distância e teve avaliação satisfatória
    if (!m || !(await um(env, 'SELECT 1 FROM tentativas WHERE matricula_id = ? AND aprovado = 1', m.id)))
      throw new Error('Aluno sem avaliação satisfatória nesta turma a distância');
    if (t.modalidade === 'semipresencial' && m.pratica_resultado !== 'satisfatorio')
      throw new Error('Registre antes a parte prática presencial com resultado satisfatório');
  }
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
    const pz = await um(env, 'SELECT c.prazo_dias, t.modalidade FROM turmas t JOIN cursos c ON c.id = t.curso_id WHERE t.id = ?', t.id);
    const dias = Number(b.prazo_dias || pz?.prazo_dias || 0);
    const prazo = pz?.modalidade !== 'presencial' && dias ? new Date(Date.now() + dias * 864e5).toISOString().slice(0, 10) : null;
    const r = await exec(env, "INSERT INTO matriculas(uid, aluno_id, turma_id, status, prazo_ate) VALUES(?,?,?, 'inscrito', ?)", uidNovo(), aluno.id, t.id, prazo);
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
  const rows = await todos(env, `SELECT m.id, a.nome_cif, a.cpf_masc, t.codigo AS turma, t.modalidade, c.sigla, c.id AS curso_id, m.status, m.prazo_ate, m.pratica_resultado,
      (SELECT COALESCE(SUM(e.segundos),0) FROM estudo_tempo e JOIN modulos x ON x.id = e.modulo_id WHERE e.aluno_id = a.id AND x.curso_id = c.id) AS segundos,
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
    certificado: r.certificado, ativou: !!r.ativou, modalidade: r.modalidade || 'presencial', prazo_ate: r.prazo_ate,
    horas_estudo: Math.round(r.segundos / 36) / 100, pratica: r.pratica_resultado });
  await auditar(env, 'admin', 'consultar_dado_pessoal', 'matriculas', null, `${out.length} registros`);
  return out;
}

// ---- aluno: primeiro acesso, login e sessão
async function abrirSessao(env, u, req, evento = 'entrar') {
  const token = b64(crypto.getRandomValues(new Uint8Array(32))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  await exec(env, 'DELETE FROM sessoes WHERE usuario_id = ? AND expira_em < ?', u.id, agora());
  await exec(env, 'INSERT INTO sessoes(usuario_id, token_hash, expira_em) VALUES(?,?,?)', u.id, await sha256(token), maisMin(60 * 24 * SESSAO_DIAS));
  await exec(env, 'UPDATE usuarios SET ultimo_acesso = ?, falhas = 0, bloqueado_ate = NULL WHERE id = ?', agora(), u.id);
  await registrar(env, req, { id: u.id, aluno_id: u.aluno_id }, evento);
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

async function ativar(env, b, req) {
  const u = await usuarioPorCpf(env, b.cpf);
  if (bloqueado(u)) throw new Error(`Muitas tentativas. Tente de novo em ${BLOQUEIO_MIN} minutos.`);
  const ok = u && u.codigo_hash && u.codigo_expira_em > agora() && await iguais(await hmac(env, 'acesso:' + normCodigo(b.codigo)), u.codigo_hash);
  if (!ok) { await falhou(env, u); throw new Error(ERRO_LOGIN); }
  if (!b.aceite) throw new Error('É preciso concordar com o uso dos dados para o treinamento');
  senhaForte(b.senha);
  await exec(env, 'UPDATE usuarios SET senha_hash = ?, codigo_hash = NULL, codigo_expira_em = NULL WHERE id = ?', await hashSenha(b.senha), u.id);
  await exec(env, 'UPDATE alunos SET consentimento_lgpd_em = COALESCE(consentimento_lgpd_em, ?) WHERE id = ?', agora(), u.aluno_id);
  await auditar(env, 'aluno:' + u.uid, 'ativar_conta', 'usuarios', u.id);
  return abrirSessao(env, u, req, 'ativar_conta');
}
async function entrar(env, b, req) {
  const u = await usuarioPorCpf(env, b.cpf);
  if (bloqueado(u)) throw new Error(`Muitas tentativas. Tente de novo em ${BLOQUEIO_MIN} minutos.`);
  if (!u || !(await confereSenha(String(b.senha || ''), u.senha_hash))) {
    await falhou(env, u); if (u) await registrar(env, req, { id: u.id, aluno_id: u.aluno_id }, 'senha_incorreta'); throw new Error(ERRO_LOGIN); }
  return abrirSessao(env, u, req);
}
async function sessao(env, req) {
  const tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!tok) return null;
  return um(env, `SELECT u.id, u.uid, u.aluno_id, s.id AS sessao_id, s.ultimo_pulso FROM sessoes s JOIN usuarios u ON u.id = s.usuario_id
    WHERE s.token_hash = ? AND s.expira_em > ? AND u.ativo = 1`, await sha256(tok), agora());
}

// matrícula mais recente do aluno no curso (só cursos em que está matriculado)
async function matriculaNoCurso(env, alunoId, curso) {
  return um(env, `SELECT m.id, m.status, m.prazo_ate, m.pratica_resultado, t.modalidade, c.id AS curso_id, c.codigo, c.max_horas_dia,
      (SELECT COUNT(*) FROM certificados ce WHERE ce.matricula_id = m.id) AS tem_cert
    FROM matriculas m JOIN turmas t ON t.id = m.turma_id JOIN cursos c ON c.id = t.curso_id
    WHERE m.aluno_id = ? AND c.codigo = ? AND m.status <> 'cancelado' ORDER BY m.id DESC LIMIT 1`, alunoId, curso);
}
async function feitosNoCurso(env, alunoId, cursoId) {
  return (await todos(env, `SELECT x.ordem FROM progresso_modulos p JOIN modulos x ON x.id = p.modulo_id
    WHERE p.aluno_id = ? AND x.curso_id = ? ORDER BY x.ordem`, alunoId, cursoId)).map((r) => r.ordem);
}

async function painel(env, s) {
  const a = await um(env, 'SELECT nome_cif, cpf_masc FROM alunos WHERE id = ?', s.aluno_id);
  const mats = await todos(env, `SELECT m.id, m.status, m.nota_final, m.prazo_ate, m.pratica_em, m.pratica_local, m.pratica_resultado,
      t.codigo AS turma, t.periodo_texto, t.modalidade, c.id AS curso_id, c.codigo, c.sigla, c.titulo, c.icone, c.cor,
      c.carga_ead_horas, c.carga_pratica_horas, c.dedicacao_diaria_min, c.max_horas_dia,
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
    const ead = m.modalidade && m.modalidade !== 'presencial';
    const tempo = ead ? await tempoNoCurso(env, s.aluno_id, m.curso_id) : null;
    const vencido = ead && m.prazo_ate && m.prazo_ate < hojeLocal();
    cursos.push({ codigo: m.codigo, sigla: m.sigla, titulo: m.titulo, icone: m.icone, cor: m.cor, turma: m.turma, periodo: m.periodo_texto,
      status: m.status, modulos_total: m.total, feitos, progresso: m.total ? Math.round(100 * feitos.length / m.total) : 0,
      modalidade: m.modalidade || 'presencial', carga_ead_horas: m.carga_ead_horas, carga_pratica_horas: m.carga_pratica_horas,
      dedicacao_diaria_min: m.dedicacao_diaria_min, max_horas_dia: m.max_horas_dia, prazo_ate: m.prazo_ate, prazo_vencido: !!vencido,
      tempo, pratica: m.modalidade === 'semipresencial' ? { em: m.pratica_em, local: m.pratica_local, resultado: m.pratica_resultado } : null,
      tentativas: tent.map((x) => ({ ...x, resultado: x.aprovado ? 'Satisfatório' : 'Insatisfatório' })),
      carga_cumprida: !ead || !m.carga_ead_horas || (tempo?.total_segundos || 0) >= m.carga_ead_horas * 3600,
      aprovado_na_prova: aprovado, prova_liberada: !aprovado && !vencido && feitos.length === m.total
        && (!ead || !m.carga_ead_horas || (tempo?.total_segundos || 0) >= m.carga_ead_horas * 3600), certificado: m.certificado });
  }
  return { nome: await decifrar(env, a.nome_cif), cpf: a.cpf_masc, minimo_pct: 70, cursos };
}

async function progresso(env, s, b) {
  const m = await matriculaNoCurso(env, s.aluno_id, b.curso);
  if (!m) throw new Error('Você não está matriculado neste curso');
  const mod = await um(env, 'SELECT id, minutos_minimos FROM modulos WHERE curso_id = ? AND ordem = ?', m.curso_id, Number(b.modulo));
  if (!mod) throw new Error('Módulo inexistente');
  const ead = m.modalidade && m.modalidade !== 'presencial';
  if (b.feito === false) await exec(env, 'DELETE FROM progresso_modulos WHERE aluno_id = ? AND modulo_id = ?', s.aluno_id, mod.id);
  else {
    if (ead) {
      if (m.prazo_ate && m.prazo_ate < hojeLocal()) throw new Error('O prazo para concluir este curso terminou. Fale com o instrutor.');
      const seg = (await um(env, 'SELECT COALESCE(SUM(segundos),0) AS s FROM estudo_tempo WHERE aluno_id = ? AND modulo_id = ?', s.aluno_id, mod.id)).s;
      const min = (mod.minutos_minimos || 0) * 60;
      if (seg < min) throw new Error(`Este módulo exige pelo menos ${mod.minutos_minimos} minutos de estudo. Você tem ${Math.floor(seg / 60)} min. Continue estudando com a aula aberta.`);
    }
    await exec(env, 'INSERT OR IGNORE INTO progresso_modulos(aluno_id, modulo_id) VALUES(?, ?)', s.aluno_id, mod.id);
    await registrar(env, null, s, 'concluir_modulo', b.curso, Number(b.modulo));
  }
  if (m.status === 'inscrito') await exec(env, "UPDATE matriculas SET status = 'cursando' WHERE id = ?", m.id);
  return { feitos: await feitosNoCurso(env, s.aluno_id, m.curso_id) };
}

async function iniciarProva(env, s, b) {
  const m = await matriculaNoCurso(env, s.aluno_id, b.curso);
  if (!m) throw new Error('Você não está matriculado neste curso');
  if (m.modalidade && m.modalidade !== 'presencial' && m.prazo_ate && m.prazo_ate < hojeLocal()) throw new Error('O prazo para concluir este curso terminou. Fale com o instrutor.');
  const total = (await um(env, 'SELECT COUNT(*) AS n FROM modulos WHERE curso_id = ?', m.curso_id)).n;
  if ((await feitosNoCurso(env, s.aluno_id, m.curso_id)).length < total) throw new Error('Conclua todos os módulos para liberar a avaliação');
  if (m.modalidade && m.modalidade !== 'presencial') {
    const c = await um(env, 'SELECT carga_ead_horas FROM cursos WHERE id = ?', m.curso_id);
    const seg = (await tempoNoCurso(env, s.aluno_id, m.curso_id)).total_segundos;
    if (c?.carga_ead_horas && seg < c.carga_ead_horas * 3600)
      throw new Error(`A avaliação libera quando você completar ${c.carga_ead_horas} h de estudo a distância (NR-01, Anexo II, item 2.3). Faltam ${Math.ceil((c.carga_ead_horas * 3600 - seg) / 60)} minutos.`);
  }
  if (await um(env, 'SELECT 1 FROM tentativas WHERE matricula_id = ? AND aprovado = 1', m.id)) throw new Error('Você já foi aprovado nesta avaliação');
  const av = await um(env, "SELECT id FROM avaliacoes WHERE curso_id = ? AND tipo = 'teorica'", m.curso_id);
  const n = Number((await um(env, "SELECT valor FROM config WHERE chave = 'prova_questoes'"))?.valor || 10);
  const qs = embaralhar(await todos(env, 'SELECT id, enunciado, alternativas FROM questoes WHERE avaliacao_id = ?', av.id)).slice(0, n);
  const itens = qs.map((q) => ({ id: q.id, perm: embaralhar([0, 1, 2, 3].slice(0, JSON.parse(q.alternativas).length)) }));
  const uid = uidNovo();
  await exec(env, 'DELETE FROM provas_abertas WHERE matricula_id = ?', m.id);
  await exec(env, 'INSERT INTO provas_abertas(uid, matricula_id, avaliacao_id, questoes, expira_em) VALUES(?,?,?,?,?)', uid, m.id, av.id, JSON.stringify(itens), maisMin(180));
  await registrar(env, null, s, 'prova_iniciar', b.curso, null, uid);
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
  await registrar(env, null, s, 'prova_enviar', null, null, `${pct}% – ${aprovado ? 'satisfatório' : 'insatisfatório'}`);
  return { acertos, total: itens.length, percentual: pct, aprovado, resultado: aprovado ? 'Satisfatório' : 'Insatisfatório', minimo_pct: 70,
    // gabarito comentado só para quem foi aprovado; quem refaz vê apenas o que errou e os módulos a revisar
    correcao: correcao.map((c) => aprovado ? c : { n: c.n, certa: c.certa, resposta: c.resposta }),
    revisar: [...revisar].map((x) => JSON.parse(x)).sort((a, b2) => a[0] - b2[0]).map(([ordem, titulo]) => ({ ordem, titulo })) };
}

// ------------------------------------------------------------------ ensino a distância (NR-01, Anexo II)
const hojeLocal = (d = Date.now()) => new Date(d + FUSO_MIN * 60000).toISOString().slice(0, 10);

// registro de acessos (Anexo II, itens 4.7 e 4.7.1): guardado sem prazo de exclusão automática
async function registrar(env, req, u, evento, curso = null, modulo = null, detalhe = null) {
  let ip = null, agente = null;
  if (req) {
    const bruto = req.headers.get('CF-Connecting-IP');
    ip = bruto ? (await hmac(env, 'ip:' + bruto)).slice(0, 16) : null;
    agente = (req.headers.get('User-Agent') || '').slice(0, 200) || null;
  }
  await exec(env, 'INSERT INTO acessos(usuario_id, aluno_id, evento, curso, modulo, detalhe, ip_hash, agente) VALUES(?,?,?,?,?,?,?,?)',
    u?.id ?? null, u?.aluno_id ?? null, evento, curso, modulo, detalhe, ip, agente);
}

async function tempoNoCurso(env, alunoId, cursoId) {
  const mods = await todos(env, `SELECT x.ordem, x.minutos_minimos, COALESCE((SELECT SUM(e.segundos) FROM estudo_tempo e WHERE e.aluno_id = ? AND e.modulo_id = x.id), 0) AS segundos
    FROM modulos x WHERE x.curso_id = ? ORDER BY x.ordem`, alunoId, cursoId);
  const hoje = (await um(env, `SELECT COALESCE(SUM(segundos),0) AS s FROM estudo_tempo WHERE aluno_id = ? AND data = ?`, alunoId, hojeLocal())).s;
  return { total_segundos: mods.reduce((a, m) => a + m.segundos, 0), hoje_segundos: hoje,
    modulos: mods.map((m) => ({ ordem: m.ordem, minutos_minimos: m.minutos_minimos || 0, segundos: m.segundos })) };
}

// pulso de estudo: o site envia a cada ~60 s enquanto a aula está aberta e o aluno ativo
async function estudo(env, s, b, req) {
  const m = await matriculaNoCurso(env, s.aluno_id, b.curso);
  if (!m) throw new Error('Você não está matriculado neste curso');
  if (!m.modalidade || m.modalidade === 'presencial') return { registrado: 0 };
  if (m.prazo_ate && m.prazo_ate < hojeLocal()) throw new Error('O prazo para concluir este curso terminou. Fale com o instrutor.');
  const mod = await um(env, 'SELECT id FROM modulos WHERE curso_id = ? AND ordem = ?', m.curso_id, Number(b.modulo));
  if (!mod) throw new Error('Módulo inexistente');
  const agoraMs = Date.now();
  const desde = s.ultimo_pulso ? (agoraMs - Date.parse(s.ultimo_pulso)) / 1000 : 60;
  let seg = Math.max(0, Math.min(Number(b.segundos) || 0, 75, desde + 5)); // nunca mais do que o tempo real entre pulsos
  await exec(env, 'UPDATE sessoes SET ultimo_pulso = ? WHERE id = ?', agora(), s.sessao_id);
  const dia = hojeLocal(agoraMs);
  const limite = (m.max_horas_dia || 8) * 3600;
  const jaHoje = (await um(env, 'SELECT COALESCE(SUM(segundos),0) AS s FROM estudo_tempo WHERE aluno_id = ? AND data = ?', s.aluno_id, dia)).s;
  seg = Math.floor(Math.min(seg, Math.max(0, limite - jaHoje)));
  if (seg > 0) {
    const ex = await um(env, 'SELECT 1 FROM estudo_tempo WHERE aluno_id = ? AND modulo_id = ? AND data = ?', s.aluno_id, mod.id, dia);
    if (ex) await exec(env, 'UPDATE estudo_tempo SET segundos = segundos + ?, ultimo_em = ? WHERE aluno_id = ? AND modulo_id = ? AND data = ?', seg, agora(), s.aluno_id, mod.id, dia);
    else {
      await exec(env, 'INSERT INTO estudo_tempo(aluno_id, modulo_id, data, segundos, primeiro_em, ultimo_em) VALUES(?,?,?,?,?,?)', s.aluno_id, mod.id, dia, seg, agora(), agora());
      await registrar(env, req, s, 'estudar_modulo', b.curso, Number(b.modulo));
    }
    if (m.status === 'inscrito') await exec(env, "UPDATE matriculas SET status = 'cursando' WHERE id = ?", m.id);
  }
  const t = await tempoNoCurso(env, s.aluno_id, m.curso_id);
  return { registrado: seg, limite_diario_atingido: jaHoje + seg >= limite, tempo: t };
}

// canal de dúvidas com o instrutor (Anexo II, item 4.5)
async function enviarDuvida(env, s, b, req) {
  const pergunta = String(b.pergunta || '').trim();
  if (pergunta.length < 5) throw new Error('Escreva a sua dúvida');
  if (!(await matriculaNoCurso(env, s.aluno_id, b.curso))) throw new Error('Você não está matriculado neste curso');
  const uid = uidNovo();
  await exec(env, 'INSERT INTO duvidas(uid, aluno_id, curso, modulo, pergunta) VALUES(?,?,?,?,?)', uid, s.aluno_id, b.curso, b.modulo ? Number(b.modulo) : null, pergunta.slice(0, 2000));
  await registrar(env, req, s, 'duvida', b.curso, b.modulo ? Number(b.modulo) : null);
  return { uid, ok: true };
}
const duvidasDoAluno = (env, s) => todos(env, 'SELECT uid, curso, modulo, pergunta, criada_em, resposta, respondida_em, respondida_por FROM duvidas WHERE aluno_id = ? ORDER BY id DESC', s.aluno_id);
async function duvidasAdmin(env) {
  const rows = await todos(env, `SELECT d.uid, d.curso, d.modulo, d.pergunta, d.criada_em, d.resposta, d.respondida_em, a.nome_cif, a.cpf_masc
    FROM duvidas d JOIN alunos a ON a.id = d.aluno_id ORDER BY d.resposta IS NOT NULL, d.id DESC LIMIT 200`);
  const out = []; for (const r of rows) { const { nome_cif, ...x } = r; out.push({ ...x, aluno: await decifrar(env, nome_cif) }); }
  return out;
}
async function responderDuvida(env, b) {
  if (!b.uid || !String(b.resposta || '').trim()) throw new Error('Informe a dúvida e a resposta');
  const r = await exec(env, 'UPDATE duvidas SET resposta = ?, respondida_em = ?, respondida_por = ? WHERE uid = ?', String(b.resposta).trim(), agora(), b.por || 'Instrutor', b.uid);
  if (!r.meta.changes) throw new Error('Dúvida não encontrada');
  await auditar(env, 'admin', 'responder', 'duvidas', null, b.uid);
  return { ok: true };
}

// parte prática presencial das turmas semipresenciais
async function registrarPratica(env, b) {
  const t = await um(env, 'SELECT id, modalidade FROM turmas WHERE codigo = ?', b.turma);
  if (!t) throw new Error('Turma inexistente: ' + b.turma);
  if (!['satisfatorio', 'insatisfatorio'].includes(b.resultado)) throw new Error('Resultado deve ser satisfatorio ou insatisfatorio');
  if (!b.data || !b.local) throw new Error('Informe data e local da prática');
  const a = await um(env, 'SELECT id FROM alunos WHERE cpf_hmac = ?', await hmac(env, soDigitos(b.cpf)));
  if (!a) throw new Error('Aluno não encontrado');
  const r = await exec(env, 'UPDATE matriculas SET pratica_em = ?, pratica_local = ?, pratica_instrutor = ?, pratica_resultado = ? WHERE aluno_id = ? AND turma_id = ?',
    b.data, b.local, b.instrutor || null, b.resultado, a.id, t.id);
  if (!r.meta.changes) throw new Error('Aluno não matriculado nesta turma');
  await auditar(env, 'admin', 'pratica', 'matriculas', null, `${b.turma} ${b.resultado}`);
  return { ok: true };
}

// relatório para a fiscalização: acessos, tempo de estudo por dia e avaliações do aluno
async function registrosAdmin(env, cpf) {
  const a = await um(env, 'SELECT id, nome_cif, cpf_masc FROM alunos WHERE cpf_hmac = ?', await hmac(env, soDigitos(cpf)));
  if (!a) throw new Error('Aluno não encontrado');
  const [acessos, estudoDia, tentativas, matriculas] = await Promise.all([
    todos(env, 'SELECT quando, evento, curso, modulo, detalhe, ip_hash, agente FROM acessos WHERE aluno_id = ? ORDER BY id', a.id),
    todos(env, `SELECT e.data, c.codigo AS curso, x.ordem AS modulo, e.segundos, e.primeiro_em, e.ultimo_em FROM estudo_tempo e
      JOIN modulos x ON x.id = e.modulo_id JOIN cursos c ON c.id = x.curso_id WHERE e.aluno_id = ? ORDER BY e.data, c.codigo, x.ordem`, a.id),
    todos(env, `SELECT t.codigo AS turma, te.realizada_em, te.acertos, te.total, te.percentual, te.aprovado FROM tentativas te
      JOIN matriculas m ON m.id = te.matricula_id JOIN turmas t ON t.id = m.turma_id WHERE m.aluno_id = ? ORDER BY te.id`, a.id),
    todos(env, `SELECT t.codigo AS turma, t.modalidade, m.status, m.criado_em, m.prazo_ate, m.concluida_em, m.pratica_em, m.pratica_local, m.pratica_instrutor, m.pratica_resultado
      FROM matriculas m JOIN turmas t ON t.id = m.turma_id WHERE m.aluno_id = ? ORDER BY m.id`, a.id),
  ]);
  await auditar(env, 'admin', 'consultar_dado_pessoal', 'acessos', a.id, 'relatório de registros');
  return { aluno: await decifrar(env, a.nome_cif), cpf: a.cpf_masc, matriculas,
    avaliacoes: tentativas.map((x) => ({ ...x, resultado: x.aprovado ? 'Satisfatório' : 'Insatisfatório' })), estudo_por_dia: estudoDia, acessos };
}

// alteração de dados do curso (modalidade, cargas, prazo, aviso, projeto pedagógico)
async function alterarCurso(env, codigo, b) {
  const c = await um(env, 'SELECT id FROM cursos WHERE codigo = ?', codigo);
  if (!c) throw new Error('Curso inexistente');
  if (b.modalidade && !MODALIDADES.includes(b.modalidade)) throw new Error('Modalidade inválida');
  const ok = ['modalidade', 'carga_ead_horas', 'carga_pratica_horas', 'prazo_dias', 'dedicacao_diaria_min', 'max_horas_dia', 'aviso',
    'projeto', 'projeto_versao', 'projeto_validado_em', 'projeto_validado_por'];
  const sets = Object.entries(b).filter(([k]) => ok.includes(k)).map(([k, v]) => [k, k === 'projeto' && v && typeof v === 'object' ? JSON.stringify(v) : v]);
  if (!sets.length) throw new Error('Nada para alterar');
  await exec(env, `UPDATE cursos SET ${sets.map(([k]) => k + ' = ?').join(', ')}, atualizado_em = ? WHERE id = ?`, ...sets.map(([, v]) => v), agora(), c.id);
  if (b.minutos_por_modulo != null) {
    await exec(env, 'UPDATE modulos SET minutos_minimos = ? WHERE curso_id = ?', Number(b.minutos_por_modulo), c.id);
  } else if (b.recalcular_minutos) {
    const n = (await um(env, 'SELECT COUNT(*) AS n, (SELECT carga_ead_horas FROM cursos WHERE id = ?) AS h FROM modulos WHERE curso_id = ?', c.id, c.id));
    const min = n.n && n.h ? Math.round(n.h * 60 / n.n) : 0;
    await exec(env, 'UPDATE modulos SET minutos_minimos = ? WHERE curso_id = ?', min, c.id);
  }
  await auditar(env, 'admin', 'alterar', 'cursos', c.id, sets.map(([k]) => k).join(','));
  return { codigo, alterado: sets.map(([k]) => k) };
}

async function projetoPublico(env, codigo) {
  const c = await curso(env, codigo);
  if (!c || !c.projeto) return null;
  const inst = await todos(env, 'SELECT nome, formacao, registros, funcao FROM instrutores WHERE ativo = 1 ORDER BY principal DESC, id');
  return { codigo: c.codigo, sigla: c.sigla, titulo: c.titulo, norma: c.norma, modalidade: c.modalidade, carga_horas: c.carga_horas,
    carga_ead_horas: c.carga_ead_horas, carga_pratica_horas: c.carga_pratica_horas, prazo_dias: c.prazo_dias,
    dedicacao_diaria_min: c.dedicacao_diaria_min, max_horas_dia: c.max_horas_dia, validade_meses: c.validade_meses,
    versao: c.projeto_versao, validado_em: c.projeto_validado_em, validado_por: c.projeto_validado_por,
    instrutores: inst.map((i) => ({ ...i, registros: JSON.parse(i.registros || '[]') })),
    modulos: c.modulos.map((m) => ({ ordem: m.ordem, titulo: m.titulo, minutos_minimos: m.minutos_minimos })),
    legislacao: c.legislacao, ...c.projeto };
}

// versão 2 do esquema: pode ser executada mais de uma vez
async function migrar(env) {
  const feito = [];
  const colunas = async (t) => (await todos(env, `PRAGMA table_info(${t})`)).map((c) => c.name);
  const add = async (t, col, def) => { if (!(await colunas(t)).includes(col)) { await exec(env, `ALTER TABLE ${t} ADD COLUMN ${col} ${def}`); feito.push(`${t}.${col}`); } };
  await add('cursos', 'carga_ead_horas', 'REAL');
  await add('cursos', 'carga_pratica_horas', 'REAL');
  await add('cursos', 'prazo_dias', 'INTEGER');
  await add('cursos', 'dedicacao_diaria_min', 'INTEGER');
  await add('cursos', 'max_horas_dia', 'REAL DEFAULT 8');
  await add('cursos', 'projeto', 'TEXT');
  await add('cursos', 'projeto_versao', 'TEXT');
  await add('cursos', 'projeto_validado_em', 'TEXT');
  await add('cursos', 'projeto_validado_por', 'TEXT');
  await add('modulos', 'minutos_minimos', 'INTEGER');
  await add('turmas', 'modalidade', "TEXT DEFAULT 'presencial'");
  await add('matriculas', 'prazo_ate', 'TEXT');
  await add('matriculas', 'pratica_em', 'TEXT');
  await add('matriculas', 'pratica_local', 'TEXT');
  await add('matriculas', 'pratica_instrutor', 'TEXT');
  await add('matriculas', 'pratica_resultado', 'TEXT');
  await add('sessoes', 'ultimo_pulso', 'TEXT');
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS acessos (id INTEGER PRIMARY KEY, quando TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
      usuario_id INTEGER, aluno_id INTEGER, evento TEXT NOT NULL, curso TEXT, modulo INTEGER, detalhe TEXT, ip_hash TEXT, agente TEXT)`),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS ix_acessos_aluno ON acessos(aluno_id, id)'),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS estudo_tempo (aluno_id INTEGER NOT NULL, modulo_id INTEGER NOT NULL, data TEXT NOT NULL,
      segundos INTEGER NOT NULL DEFAULT 0, primeiro_em TEXT, ultimo_em TEXT, PRIMARY KEY (aluno_id, modulo_id, data))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS duvidas (id INTEGER PRIMARY KEY, uid TEXT NOT NULL UNIQUE, aluno_id INTEGER NOT NULL, curso TEXT NOT NULL,
      modulo INTEGER, pergunta TEXT NOT NULL, criada_em TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')), resposta TEXT, respondida_em TEXT, respondida_por TEXT)`),
    env.DB.prepare("UPDATE turmas SET modalidade = 'presencial' WHERE modalidade IS NULL"),
    env.DB.prepare("INSERT INTO config(chave, valor) VALUES('versao_esquema','2') ON CONFLICT(chave) DO UPDATE SET valor = '2'"),
  ]);
  await auditar(env, 'admin', 'migrar', 'config', null, 'esquema v2: ' + feito.join(','));
  return { ok: true, colunas_novas: feito };
}

function seguro(r) {
  const h = new Headers(r.headers);
  h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  h.set('X-Content-Type-Options', 'nosniff'); h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.set('Permissions-Policy', 'camera=(self), microphone=(), geolocation=()');
  if ((h.get('Content-Type') || '').includes('text/html') && !h.has('X-Frame-Options')) h.set('X-Frame-Options', 'SAMEORIGIN');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}

// ------------------------------------------------------------------ roteador
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(req) });
    const url = new URL(req.url); const p = url.pathname.replace(/\/+$/, '');
    // ---- plataforma unificada em consegtreinar.com
    if (url.hostname === 'www.consegtreinar.com') return Response.redirect('https://consegtreinar.com' + url.pathname + url.search, 301);
    if (url.hostname === 'consegtreinar.com') {
      if (url.protocol !== 'https:') return Response.redirect('https://consegtreinar.com' + url.pathname + url.search, 301);
      if (p === '' && req.method === 'GET') return seguro(new Response(PAGINA_PORTAL, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } }));
      for (const [pref, origem] of [['/treinamentos', 'https://treinamentos.consegtreinar.com'], ['/validar', 'https://validar.consegtreinar.com']]) {
        if (url.pathname === pref) return Response.redirect('https://consegtreinar.com' + pref + '/' + url.search, 301);
        if (url.pathname.startsWith(pref + '/')) {
          if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Método não permitido', { status: 405 });
          const r = await fetch(origem + url.pathname.slice(pref.length) + url.search, { headers: { 'User-Agent': 'conseg-plataforma' }, cf: { cacheTtl: 120 } });
          return seguro(new Response(r.body, { status: r.status, headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', 'Cache-Control': 'public, max-age=120' } }));
        }
      }
    }
    if (p === '/sst-docs.js' && req.method === 'GET') return new Response(SST_DOCS, { headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' } });
    if ((p === '/esocial' || p === '/sst') && req.method === 'GET') return seguro(new Response(p === '/sst' ? PAGINA_SST : PAGINA_ESOCIAL, { headers: { 'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' } }));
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
        if (p.startsWith('/api/projeto/')) {
          const pr = await projetoPublico(env, decodeURIComponent(p.split('/')[3] || ''));
          return pr ? json(req, pr, 200, 300) : erro(req, 404, 'Projeto pedagógico não publicado');
        }
      }
      if (p.startsWith('/api/aluno/')) {
        const corpo = req.method === 'POST' ? await req.json().catch(() => ({})) : null;
        if (req.method === 'POST' && p === '/api/aluno/ativar') return json(req, await ativar(env, corpo, req));
        if (req.method === 'POST' && p === '/api/aluno/entrar') return json(req, await entrar(env, corpo, req));
        const s = await sessao(env, req);
        if (!s) return erro(req, 401, 'Sessão expirada. Entre novamente.');
        if (req.method === 'POST' && p === '/api/aluno/sair') { await registrar(env, req, s, 'sair'); await exec(env, 'DELETE FROM sessoes WHERE id = ?', s.sessao_id); return json(req, { ok: true }); }
        if (req.method === 'GET' && p === '/api/aluno/painel') return json(req, await painel(env, s));
        if (req.method === 'GET' && p.startsWith('/api/aluno/curso/')) {
          // conteúdo completo só para quem está matriculado no curso
          const codigo = decodeURIComponent(p.split('/')[4] || '');
          if (!(await matriculaNoCurso(env, s.aluno_id, codigo))) return erro(req, 403, 'Conteúdo disponível apenas para alunos matriculados neste curso');
          const c = await curso(env, codigo);
          if (c) await registrar(env, req, s, 'abrir_curso', codigo);
          return c ? json(req, c) : erro(req, 404, 'Curso não encontrado');
        }
        if (req.method === 'POST' && p === '/api/aluno/estudo') return json(req, await estudo(env, s, corpo, req));
        if (req.method === 'POST' && p === '/api/aluno/duvida') return json(req, await enviarDuvida(env, s, corpo, req), 201);
        if (req.method === 'GET' && p === '/api/aluno/duvidas') return json(req, await duvidasDoAluno(env, s));
        if (req.method === 'POST' && p === '/api/aluno/progresso') return json(req, await progresso(env, s, corpo));
        if (req.method === 'POST' && p === '/api/aluno/prova/iniciar') return json(req, await iniciarProva(env, s, corpo));
        if (req.method === 'POST' && p === '/api/aluno/prova/enviar') return json(req, await enviarProva(env, s, corpo));
        return erro(req, 404, 'Rota não encontrada');
      }
      if (p.startsWith('/api/sst/')) return await rotasSst(req, env, url, { json, erro, todos, um, exec, cifrar, decifrar, hmac, iguais, auditar });
      if (p.startsWith('/api/esocial/')) return await rotasEsocial(req, env, url, { json, erro, todos, um, exec, cifrar, decifrar, hmac, iguais, auditar });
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
        if (req.method === 'POST' && p === '/api/admin/migrar') return json(req, await migrar(env));
        if (req.method === 'POST' && seg[3] === 'cursos' && seg[4]) return json(req, await alterarCurso(env, decodeURIComponent(seg[4]), corpo));
        if (req.method === 'POST' && p === '/api/admin/pratica') return json(req, await registrarPratica(env, corpo));
        if (req.method === 'GET' && p === '/api/admin/registros') return json(req, await registrosAdmin(env, url.searchParams.get('cpf')));
        if (req.method === 'GET' && p === '/api/admin/duvidas') return json(req, await duvidasAdmin(env));
        if (req.method === 'POST' && p === '/api/admin/duvidas/responder') return json(req, await responderDuvida(env, corpo));
      }
      return erro(req, 404, 'Rota não encontrada');
    } catch (e) {
      return erro(req, 400, e.message || 'Erro');
    }
  },
};
