// =====================================================================
// CONSEG Treinar – Gestão de SST (levantamento para PGR, PCMSO, LTCAT e AEP)
// Integrado ao módulo eSocial: usa as mesmas empresas (esoc_empresas), setores (esoc_ambientes),
// trabalhadores (esoc_trabalhadores) e responsáveis pelos registros ambientais (esoc_responsaveis).
// Todas as rotas exigem Authorization: Bearer TOKEN_ADMIN.
// =====================================================================
import { garantir as garantirEsocial, salvarTrabalhador, criarEvento } from './esocial.js';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS sst_config (chave TEXT PRIMARY KEY, valor TEXT)`,
  `CREATE TABLE IF NOT EXISTS sst_empresa_info (empresa_id INTEGER PRIMARY KEY, nome_fantasia TEXT, cnae TEXT, atividade TEXT,
     grau_risco INTEGER, endereco TEXT, municipio TEXT, uf TEXT, cep TEXT, telefone TEXT, email TEXT,
     responsavel_legal TEXT, responsavel_cargo TEXT, jornada TEXT, porte TEXT, atualizado_em TEXT)`,
  `CREATE TABLE IF NOT EXISTS sst_funcoes (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, setor_id INTEGER, nome TEXT NOT NULL,
     cbo TEXT, gfip TEXT, descricao TEXT, jornada TEXT, ativo INTEGER DEFAULT 1, UNIQUE (empresa_id, nome))`,
  `CREATE TABLE IF NOT EXISTS sst_setor_info (setor_id INTEGER PRIMARY KEY, area TEXT, piso TEXT, cobertura TEXT, janelas TEXT,
     ventilacao TEXT, iluminacao TEXT, estrutura TEXT, descricao TEXT)`,
  `CREATE TABLE IF NOT EXISTS sst_exames (id INTEGER PRIMARY KEY, funcao_id INTEGER NOT NULL, exame TEXT NOT NULL, cod_t27 TEXT,
     admissional INTEGER DEFAULT 1, periodico_meses INTEGER, retorno INTEGER DEFAULT 1, mudanca INTEGER DEFAULT 1, demissional INTEGER DEFAULT 1, obs TEXT)`,
  `CREATE TABLE IF NOT EXISTS sst_lotacao (trabalhador_id INTEGER PRIMARY KEY, funcao_id INTEGER NOT NULL, desde TEXT)`,
  `CREATE TABLE IF NOT EXISTS sst_riscos (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, setor_id INTEGER NOT NULL, funcao_id INTEGER,
     tipo TEXT NOT NULL, perigo TEXT NOT NULL, risco TEXT, comprometimentos TEXT, fonte TEXT, exposicao TEXT, medidas TEXT,
     trajetoria TEXT, vias TEXT, lesoes TEXT, cod_esocial TEXT,
     tp_aval INTEGER, intensidade TEXT, limite TEXT, nivel_acao TEXT, unidade TEXT, tecnica TEXT, equipamento TEXT, data_aval TEXT,
     utiliz_epc INTEGER, efic_epc TEXT, epc TEXT, utiliz_epi INTEGER, efic_epi TEXT, epis TEXT,
     prob_rp TEXT NOT NULL, grav_rp TEXT NOT NULL, prob_rr TEXT, grav_rr TEXT,
     nr15_anexo TEXT, nr15_grau TEXT, nr16_anexo TEXT, aposent_cod TEXT, linach TEXT,
     obs TEXT, ativo INTEGER DEFAULT 1, criado_em TEXT, atualizado_em TEXT)`,
  `CREATE INDEX IF NOT EXISTS sst_riscos_emp ON sst_riscos (empresa_id, setor_id)`,
  `CREATE TABLE IF NOT EXISTS sst_fotos (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, risco_id INTEGER, setor_id INTEGER,
     legenda TEXT, dados TEXT NOT NULL, criado_em TEXT)`,
  `CREATE TABLE IF NOT EXISTS sst_acoes (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, risco_id INTEGER, medida TEXT NOT NULL,
     hierarquia TEXT, responsavel TEXT, data_projeto TEXT, prazo_dias INTEGER, prazo TEXT, situacao TEXT DEFAULT 'pendente', data_avaliacao TEXT,
     concluido_em TEXT, class_anterior TEXT, class_atual TEXT, acompanhamento TEXT, criado_em TEXT)`,
  `CREATE TABLE IF NOT EXISTS sst_profissionais (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, cpf TEXT, profissao TEXT NOT NULL,
     conselho TEXT, registro TEXT, uf TEXT, rqe TEXT, ativo INTEGER DEFAULT 1)`,
];

// Profissões e o que cada uma pode assinar (legislação vigente)
export const PROFISSOES = {
  eng_seg: { nome: 'Engenheiro(a) de Segurança do Trabalho', conselho: 'CREA', assina: ['PGR', 'LTCAT', 'AEP'] },
  med_trab: { nome: 'Médico(a) do Trabalho', conselho: 'CRM', assina: ['PCMSO', 'LTCAT', 'PGR', 'AEP'] },
  medico: { nome: 'Médico(a) (outra especialidade)', conselho: 'CRM', assina: ['PCMSO*'] },
  tec_seg: { nome: 'Técnico(a) em Segurança do Trabalho', conselho: 'MTE/CFT', assina: ['PGR', 'AEP'] },
  outro: { nome: 'Outro profissional', conselho: '', assina: [] },
};
export const BASE_LEGAL_ASSINATURA = {
  PGR: 'NR-01, item 1.5 (Portaria MTE 1.419/2024): a norma não exige profissional específico; o empregador responde pela implementação.',
  PCMSO: 'NR-07, item 7.4.1 c: médico do trabalho responsável; item 7.5.2: outra especialidade só se não houver médico do trabalho na localidade.',
  LTCAT: 'Lei 8.213/1991, art. 58, § 1º: médico do trabalho ou engenheiro de segurança do trabalho.',
  AEP: 'NR-17, item 17.3 e NR-01, item 1.5: avaliação ergonômica preliminar integrada ao GRO, incluindo fatores psicossociais.',
};

export const HIERARQUIA = { eliminacao: 'Eliminação', epc: 'EPC', adm: 'Medida administrativa / organizacional', epi: 'EPI' };
export const TIPOS = { fisico: 'Físico', quimico: 'Químico', biologico: 'Biológico', ergonomico: 'Ergonômico', acidente: 'Acidente / mecânico', psicossocial: 'Psicossocial' };

// Critérios do GRO (NR-01, 1.5.4.4.2) – metodologia do PGR da CONSEG:
// probabilidade (P/M/A/AT) × gravidade (I/L/P/EX), híbrido AIHA × HRN (NBR 14.153), risco puro e residual.
export const CRITERIOS = {
  probabilidade: [
    ['P', 'Pequena', 0.5, 'A exposição dos trabalhadores à condição de risco é pequena ou praticamente inexistente. A probabilidade de ocorrência é pequena.'],
    ['M', 'Média', 1.0, 'A exposição dos trabalhadores à condição de risco é esporádica ou eventual e por curto espaço de tempo (menor que 30 min por jornada, < 7%). A probabilidade de ocorrência é média.'],
    ['A', 'Alta', 1.5, 'A exposição dos trabalhadores à condição de risco é corriqueira e por períodos médios a longos (30 min a 4 h por jornada, > 7% a < 50%). A probabilidade de ocorrência é alta.'],
    ['AT', 'Altíssima', 2.0, 'A exposição dos trabalhadores à condição de risco é frequente e por longos períodos (4 a 8 h por jornada, > 50%). A probabilidade de ocorrência é altíssima.'],
  ],
  gravidade: [
    ['I', 'Inexistente', 1.0, 'Praticamente inexistente. Se possível de haver ocorrência, com pequenas contusões (sem lesões): escoriações ou arranhões superficiais sem lesão aparente na pele.'],
    ['L', 'Levemente prejudicial', 2.0, 'Ferimentos leves superficiais, pequenos cortes, queimaduras de primeiro grau, contusões de partes moles, corpo estranho superficial, entorses leves, dermatites localizadas, lombalgia sem compressão; lesões com até 3 dias de afastamento ou sem risco de complicações.'],
    ['P', 'Prejudicial', 3.0, 'Prejudicial com danos consideráveis: perda de consciência, queimaduras em mais de 10% do corpo, fraturas, ferimentos com hemorragia, entorses ou luxações de grandes articulações, lombalgia com suspeita de compressão radicular, dano ou doença reversível, intoxicação por produto de baixa toxidade, animais peçonhentos.'],
    ['EX', 'Extremamente prejudicial', 10.0, 'Incapacidade permanente com perda de membros, órgãos ou funções; queimaduras extensas; hemorragias com choque; perfurações de cavidades, TCE ou TRM; danos ou doenças irreversíveis; PCR; intoxicação por produto de alta toxidade.'],
  ],
  categorias: [
    ['TRI', 0, 1.0, 1, 'Não', 'Trivial ou admissível (até 365 dias)', 'Prioridade baixa. Manter as medidas existentes, que garantem redução do risco abaixo dos níveis de ação.'],
    ['MOD', 1.1, 2.0, 2, 'Sim', 'Moderada (até 180 dias)', 'Prioridade média. Medidas reduzem o risco abaixo dos limites de tolerância, mas acima do nível de ação: oportunidade de melhoria.'],
    ['SUB', 2.1, 4.5, 3, 'Sim', 'Alta/substancial (até 90 dias)', 'Prioridade alta. Adotar medidas de controle complementares; as existentes reduzem o risco apenas de forma parcial.'],
    ['INT', 4.6, 99, 4, 'Sim', 'Altíssima/intolerável (até 30 dias)', 'Prioridade muito alta. Adotar medidas provisórias imediatamente ou em até 30 dias.'],
  ],
};
const PESO_P = Object.fromEntries(CRITERIOS.probabilidade.map((x) => [x[0], x[2]]));
const PESO_G = Object.fromEntries(CRITERIOS.gravidade.map((x) => [x[0], x[2]]));
export function nivel(p, g) {
  if (!PESO_P[p] || !PESO_G[g]) return null;
  const v = Math.round(PESO_P[p] * PESO_G[g] * 10) / 10;
  const c = CRITERIOS.categorias.find((x) => v >= x[1] && v <= x[2]) || CRITERIOS.categorias[3];
  return { pontos: v, sigla: c[0], categoria: c[3], nivel_acao: c[4], prioridade: c[5] };
}

// Fatores de risco psicossociais (Guia MTE de fatores de risco psicossociais relacionados ao trabalho)
export const PSICOSSOCIAIS = [
  'Demandas excessivas de trabalho (ritmo, metas, prazos, volume)', 'Baixa demanda / subutilização', 'Baixo controle ou autonomia sobre o trabalho',
  'Baixo suporte da chefia ou dos colegas', 'Falta de clareza de papel ou de função', 'Má gestão de mudanças organizacionais',
  'Baixas recompensas e reconhecimento', 'Baixa justiça organizacional', 'Assédio moral ou sexual', 'Violência ou eventos traumáticos no trabalho',
  'Trabalho isolado ou remoto sem suporte', 'Jornadas longas, trabalho em turnos ou noturno', 'Conflitos interpessoais', 'Insegurança no emprego',
];

const agora = () => new Date().toISOString();
const dig = (s) => String(s || '').replace(/\D/g, '');
const int = (v, min, max) => { const n = parseInt(v, 10); if (isNaN(n) || n < min || n > max) throw new Error(`Valor fora da faixa ${min}–${max}`); return n; };
const txt = (v, max = 2000) => (v === undefined || v === null || String(v).trim() === '' ? null : String(v).trim().slice(0, max));

let esquemaOk = false;
async function garantir(env, h) {
  await garantirEsocial(env, h);
  if (esquemaOk) return;
  try { if ((await h.um(env, "SELECT valor FROM sst_config WHERE chave='schema'"))?.valor === '1') { esquemaOk = true; return; } } catch (_) { /* cria */ }
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  await h.exec(env, "INSERT INTO sst_config (chave, valor) VALUES ('schema','1') ON CONFLICT(chave) DO UPDATE SET valor='1'");
  esquemaOk = true;
}
async function empresaOk(env, h, id) { const e = await h.um(env, 'SELECT * FROM esoc_empresas WHERE id = ?', id); if (!e) throw new Error('Empresa não encontrada'); return e; }

// ---------------------------------------------------------------- funções e lotação
async function salvarFuncao(env, h, b) {
  await empresaOk(env, h, b.empresa_id);
  const nome = txt(b.nome, 120); if (!nome) throw new Error('Informe o nome do cargo/função');
  const cbo = dig(b.cbo); if (cbo && cbo.length !== 6) throw new Error(`CBO deve ter 6 dígitos: ${b.cbo}`);
  const gfip = txt(b.gfip, 2); if (gfip && !/^0?[1-8]$/.test(gfip)) throw new Error('Código GFIP de 1 a 8');
  const v = [b.setor_id || null, nome, cbo || null, txt(b.descricao, 4000), txt(b.jornada, 200), gfip];
  if (b.id) { await h.exec(env, 'UPDATE sst_funcoes SET setor_id=?, nome=?, cbo=?, descricao=?, jornada=?, gfip=?, ativo=1 WHERE id=? AND empresa_id=?', ...v, b.id, b.empresa_id); return { id: b.id }; }
  const ja = await h.um(env, 'SELECT id FROM sst_funcoes WHERE empresa_id=? AND lower(nome)=lower(?)', b.empresa_id, nome);
  if (ja) {
    await h.exec(env, 'UPDATE sst_funcoes SET cbo=COALESCE(?, cbo), setor_id=COALESCE(?, setor_id), descricao=COALESCE(?, descricao), ativo=1 WHERE id=?', cbo || null, b.setor_id || null, txt(b.descricao, 4000), ja.id);
    return { id: ja.id, existente: true };
  }
  const r = await h.exec(env, 'INSERT INTO sst_funcoes (empresa_id, setor_id, nome, cbo, descricao, jornada, gfip) VALUES (?,?,?,?,?,?,?)', b.empresa_id, ...v);
  return { id: r.meta.last_row_id };
}
async function lotar(env, h, trabalhadorId, funcaoId) {
  await h.exec(env, 'INSERT INTO sst_lotacao (trabalhador_id, funcao_id, desde) VALUES (?,?,?) ON CONFLICT(trabalhador_id) DO UPDATE SET funcao_id=excluded.funcao_id',
    trabalhadorId, funcaoId, agora().slice(0, 10));
}
async function setorPorNome(env, h, empresa, nome) {
  if (!nome) return null;
  const a = await h.um(env, 'SELECT id FROM esoc_ambientes WHERE empresa_id=? AND ativo=1 AND lower(dsc_setor)=lower(?)', empresa.id, String(nome).trim());
  if (a) return a.id;
  if (+empresa.tp_insc !== 1) return null;
  const r = await h.exec(env, 'INSERT INTO esoc_ambientes (empresa_id, local_amb, dsc_setor, tp_insc, nr_insc) VALUES (?,?,?,?,?)', empresa.id, 1, String(nome).trim().slice(0, 100), 1, empresa.nr_insc);
  return r.meta.last_row_id;
}
// Planilha do RH: nome, cpf, matricula, cargo/funcao, cbo, setor (opcional)
async function importar(env, h, b) {
  const emp = await empresaOk(env, h, b.empresa_id);
  const linhas = (b.linhas || []).slice(0, 1000), res = [];
  for (const x of linhas) {
    try {
      const cargo = txt(x.cargo, 120);
      if (!cargo) throw new Error('Cargo/função em branco');
      const setor = await setorPorNome(env, h, emp, x.setor);
      const f = await salvarFuncao(env, h, { empresa_id: emp.id, nome: cargo, cbo: x.cbo, setor_id: setor });
      const t = await salvarTrabalhador(env, h, { empresa_id: emp.id, nome: x.nome, cpf: x.cpf, matricula: x.matricula, cod_categ: x.categoria });
      await lotar(env, h, t.id, f.id);
      res.push({ linha: x.linha, nome: x.nome, ok: true });
    } catch (e) { res.push({ linha: x.linha, nome: x.nome, cpf: x.cpf, erro: e.message }); }
  }
  await h.auditar(env, 'admin', 'sst_importacao', 'esoc_empresas', emp.id, `${res.filter((r) => r.ok).length}/${res.length} linhas`);
  return res;
}
async function quadro(env, h, empresaId) {
  const ts = await h.todos(env, `SELECT t.id, t.nome_cif, t.cpf_cif, t.matricula, t.ativo, l.funcao_id FROM esoc_trabalhadores t
    LEFT JOIN sst_lotacao l ON l.trabalhador_id = t.id WHERE t.empresa_id = ?`, empresaId);
  const out = [];
  for (const t of ts) out.push({ id: t.id, nome: await h.decifrar(env, t.nome_cif), cpf: await h.decifrar(env, t.cpf_cif), matricula: t.matricula, ativo: t.ativo, funcao_id: t.funcao_id });
  return out.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}

// ---------------------------------------------------------------- riscos
const CAMPOS_RISCO = { perigo: 300, risco: 300, comprometimentos: 500, fonte: 500, exposicao: 40, medidas: 1000, trajetoria: 200, vias: 200, lesoes: 500,
  intensidade: 60, limite: 60, nivel_acao: 60, unidade: 10, tecnica: 200, equipamento: 200, data_aval: 10, efic_epc: 1, epc: 1000, efic_epi: 1,
  nr15_anexo: 60, nr15_grau: 20, nr16_anexo: 60, aposent_cod: 20, linach: 60, obs: 4000 };
async function salvarRisco(env, h, b) {
  await empresaOk(env, h, b.empresa_id);
  if (!TIPOS[b.tipo]) throw new Error('Grupo de risco inválido');
  if (!(await h.um(env, 'SELECT id FROM esoc_ambientes WHERE id=? AND empresa_id=?', b.setor_id, b.empresa_id))) throw new Error('Escolha o setor');
  if (b.funcao_id && !(await h.um(env, 'SELECT id FROM sst_funcoes WHERE id=? AND empresa_id=?', b.funcao_id, b.empresa_id))) throw new Error('Função não encontrada');
  if (!txt(b.perigo)) throw new Error('Descreva o perigo');
  if (!nivel(b.prob_rp, b.grav_rp)) throw new Error('Classifique o risco puro: probabilidade e gravidade');
  if ((b.prob_rr || b.grav_rr) && !nivel(b.prob_rr, b.grav_rr)) throw new Error('Risco residual: informe probabilidade e gravidade');
  const cod = txt(b.cod_esocial, 9);
  if (cod && !/^\d{2}\.\d{2}\.\d{3}$/.test(cod)) throw new Error('Código eSocial (Tabela 24) no formato 00.00.000');
  const tp = b.tp_aval ? int(b.tp_aval, 1, 2) : null;
  if (tp === 1 && (!txt(b.intensidade) || !txt(b.unidade) || !txt(b.tecnica))) throw new Error('Avaliação quantitativa: informe intensidade, unidade e técnica');
  const opc = (v) => (v === '' || v == null ? null : int(v, 0, 2));
  const col = { setor_id: b.setor_id, funcao_id: b.funcao_id || null, tipo: b.tipo, cod_esocial: cod, tp_aval: tp,
    utiliz_epc: opc(b.utiliz_epc), utiliz_epi: opc(b.utiliz_epi),
    epis: JSON.stringify((b.epis || []).filter((e) => e && (e.nome || e.ca)).map((e) => ({ nome: txt(e.nome, 120), ca: txt(e.ca, 20) })).slice(0, 30)),
    prob_rp: b.prob_rp, grav_rp: b.grav_rp, prob_rr: b.prob_rr || null, grav_rr: b.grav_rr || null, atualizado_em: agora() };
  for (const [k, max] of Object.entries(CAMPOS_RISCO)) col[k] = txt(b[k], max);
  const ks = Object.keys(col);
  if (b.id) { await h.exec(env, `UPDATE sst_riscos SET ${ks.map((k) => k + '=?').join(', ')} WHERE id=? AND empresa_id=?`, ...ks.map((k) => col[k]), b.id, b.empresa_id); return { id: b.id }; }
  const r = await h.exec(env, `INSERT INTO sst_riscos (${ks.join(', ')}, empresa_id, criado_em) VALUES (${ks.map(() => '?').join(', ')}, ?, ?)`, ...ks.map((k) => col[k]), b.empresa_id, agora());
  return { id: r.meta.last_row_id };
}
async function listarRiscos(env, h, empresaId) {
  const rs = await h.todos(env, `SELECT r.*, (SELECT COUNT(*) FROM sst_fotos f WHERE f.risco_id = r.id) fotos FROM sst_riscos r WHERE r.empresa_id = ? AND r.ativo = 1 ORDER BY r.setor_id, r.tipo, r.id`, empresaId);
  return rs.map((r) => ({ ...r, epis: JSON.parse(r.epis || '[]'), rp: nivel(r.prob_rp, r.grav_rp), rr: r.prob_rr ? nivel(r.prob_rr, r.grav_rr) : null }));
}

// ---------------------------------------------------------------- S-2240 a partir do inventário
const NOCIVOS = ['fisico', 'quimico', 'biologico'];
export function montarS2240(trab, funcao, setor, riscos, responsaveis, dtIni) {
  const aplic = riscos.filter((r) => r.setor_id === setor.id && (!r.funcao_id || r.funcao_id === funcao.id) && NOCIVOS.includes(r.tipo) && r.cod_esocial && r.cod_esocial !== '09.01.001');
  const agentes = aplic.map((r) => {
    const g = { codAgNoc: r.cod_esocial, dscAgNoc: r.perigo, tpAval: String(r.tp_aval || 2), utilizEPC: String(r.utiliz_epc ?? 1), utilizEPI: String(r.utiliz_epi ?? 1) };
    if (g.tpAval === '1') Object.assign(g, { intConc: String(r.intensidade || '').replace(',', '.'), limTol: String(r.limite || '').replace(',', '.'), unMed: r.unidade, tecMedicao: r.tecnica });
    if (g.utilizEPC === '2') g.eficEpc = r.efic_epc || 'S';
    if (g.utilizEPI === '2') {
      g.eficEpi = r.efic_epi || 'S';
      g.epis = (typeof r.epis === 'string' ? JSON.parse(r.epis || '[]') : r.epis || []).filter((e) => e.ca).map((e) => ({ docAval: String(e.ca) }));
      g.epiCompl = { medProtecao: 'S', condFuncto: 'S', usoInint: 'S', przValid: 'S', periodicTroca: 'S', higienizacao: 'S' };
    }
    return g;
  });
  return {
    dtIniCondicao: dtIni,
    ambientes: [{ localAmb: String(setor.local_amb), dscSetor: setor.dsc_setor, tpInsc: String(setor.tp_insc), nrInsc: setor.nr_insc }],
    dscAtivDes: (funcao.descricao || `Atividades do cargo de ${funcao.nome}`).slice(0, 999),
    agentes: agentes.length ? agentes : [{ codAgNoc: '09.01.001' }],
    responsaveis: responsaveis.map((r) => ({ cpf: r.cpf, ideOC: String(r.ide_oc), dscOC: r.dsc_oc, nrOC: r.nr_oc, ufOC: r.uf_oc })),
    obsCompl: 'Gerado a partir do inventário de riscos do PGR/LTCAT.',
  };
}
async function gerarS2240(env, h, b) {
  const emp = await empresaOk(env, h, b.empresa_id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.dtIniCondicao || '')) throw new Error('Informe a data de início da condição');
  const resp = [];
  for (const id of b.responsaveis || []) { const r = await h.um(env, 'SELECT * FROM esoc_responsaveis WHERE id=? AND ativo=1', id); if (r) resp.push(r); }
  if (!resp.length) throw new Error('Escolha o responsável pelos registros ambientais');
  const riscos = await listarRiscos(env, h, emp.id);
  const funcoes = Object.fromEntries((await h.todos(env, 'SELECT * FROM sst_funcoes WHERE empresa_id=?', emp.id)).map((f) => [f.id, f]));
  const setores = Object.fromEntries((await h.todos(env, 'SELECT * FROM esoc_ambientes WHERE empresa_id=?', emp.id)).map((s) => [s.id, s]));
  const alvo = b.trabalhadores?.length ? new Set(b.trabalhadores.map(Number)) : null;
  const out = [];
  for (const t of await quadro(env, h, emp.id)) {
    if (!t.ativo || (alvo && !alvo.has(t.id))) continue;
    const f = funcoes[t.funcao_id], s = f && setores[f.setor_id];
    if (!f) { out.push({ trabalhador: t.nome, erro: 'Sem cargo/função' }); continue; }
    if (!s) { out.push({ trabalhador: t.nome, erro: `A função ${f.nome} não tem setor` }); continue; }
    try {
      const r = await criarEvento(env, h, { tipo: 'S-2240', empresa_id: emp.id, trabalhador_id: t.id, dados: montarS2240(t, f, s, riscos, resp, b.dtIniCondicao) });
      out.push({ trabalhador: t.nome, evento: r.id, problemas: r.problemas });
    } catch (e) { out.push({ trabalhador: t.nome, erro: e.message }); }
  }
  return out;
}

// ---------------------------------------------------------------- rotas
export async function rotasSst(req, env, url, h) {
  const tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!env.TOKEN_ADMIN || !(await h.iguais(tok, env.TOKEN_ADMIN))) return h.erro(req, 401, 'Não autorizado');
  await garantir(env, h);
  const m = req.method, seg = url.pathname.split('/').slice(3), r = seg[0], id = seg[1] ? +seg[1] : null;
  const emp = +url.searchParams.get('empresa') || 0;
  const b = ['POST', 'PATCH'].includes(m) ? await req.json().catch(() => ({})) : null;
  const ok = (d, s = 200) => h.json(req, d, s);

  if (r === 'referencias' && m === 'GET') return ok({ criterios: CRITERIOS, tipos: TIPOS, hierarquia: HIERARQUIA, psicossociais: PSICOSSOCIAIS, profissoes: PROFISSOES, base_legal: BASE_LEGAL_ASSINATURA });
  if (r === 'empresa' && id) {
    await empresaOk(env, h, id);
    if (m === 'GET') return ok((await h.um(env, 'SELECT * FROM sst_empresa_info WHERE empresa_id=?', id)) || { empresa_id: id });
    if (m === 'POST') {
      const c = ['nome_fantasia', 'cnae', 'atividade', 'grau_risco', 'endereco', 'municipio', 'uf', 'cep', 'telefone', 'email', 'responsavel_legal', 'responsavel_cargo', 'jornada', 'porte'];
      if (b.grau_risco) int(b.grau_risco, 1, 4);
      await h.exec(env, `INSERT INTO sst_empresa_info (empresa_id, ${c.join(', ')}, atualizado_em) VALUES (?, ${c.map(() => '?').join(', ')}, ?)
        ON CONFLICT(empresa_id) DO UPDATE SET ${c.map((k) => `${k}=excluded.${k}`).join(', ')}, atualizado_em=excluded.atualizado_em`, id, ...c.map((k) => txt(b[k], 500)), agora());
      return ok({ ok: true });
    }
  }
  if (r === 'funcoes') {
    if (m === 'GET') return ok(await h.todos(env, `SELECT f.*, (SELECT COUNT(*) FROM sst_lotacao l JOIN esoc_trabalhadores t ON t.id=l.trabalhador_id WHERE l.funcao_id=f.id AND t.ativo=1) qtd
      FROM sst_funcoes f WHERE f.empresa_id=? AND f.ativo=1 ORDER BY f.nome`, emp));
    if (m === 'POST') return ok(await salvarFuncao(env, h, { ...b, id: id || b.id }), 201);
    if (m === 'DELETE' && id) { await h.exec(env, 'UPDATE sst_funcoes SET ativo=0 WHERE id=?', id); return ok({ ok: true }); }
  }
  if (r === 'quadro' && m === 'GET') return ok(await quadro(env, h, emp));
  if (r === 'lotacao' && m === 'POST') { await lotar(env, h, +b.trabalhador_id, +b.funcao_id); return ok({ ok: true }); }
  if (r === 'importar' && m === 'POST') return ok(await importar(env, h, b));
  if (r === 'riscos') {
    if (m === 'GET') return ok(await listarRiscos(env, h, emp));
    if (m === 'POST') return ok(await salvarRisco(env, h, { ...b, id: id || b.id }), 201);
    if (m === 'DELETE' && id) { await h.exec(env, 'UPDATE sst_riscos SET ativo=0 WHERE id=?', id); return ok({ ok: true }); }
  }
  if (r === 'fotos') {
    if (m === 'GET' && id) { const f = await h.um(env, 'SELECT * FROM sst_fotos WHERE id=?', id); return f ? ok(f) : h.erro(req, 404, 'Foto não encontrada'); }
    if (m === 'GET') return ok(await h.todos(env, 'SELECT id, risco_id, setor_id, legenda, criado_em FROM sst_fotos WHERE empresa_id=? ORDER BY id', emp));
    if (m === 'POST') {
      await empresaOk(env, h, b.empresa_id);
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.dados || '') || b.dados.length > 700000) throw new Error('Foto inválida ou grande demais');
      const rr = await h.exec(env, 'INSERT INTO sst_fotos (empresa_id, risco_id, setor_id, legenda, dados, criado_em) VALUES (?,?,?,?,?,?)', b.empresa_id, b.risco_id || null, b.setor_id || null, txt(b.legenda, 300), b.dados, agora());
      return ok({ id: rr.meta.last_row_id }, 201);
    }
    if (m === 'DELETE' && id) { await h.exec(env, 'DELETE FROM sst_fotos WHERE id=?', id); return ok({ ok: true }); }
  }
  if (r === 'acoes') {
    if (m === 'GET') return ok(await h.todos(env, "SELECT * FROM sst_acoes WHERE empresa_id=? ORDER BY CASE situacao WHEN 'concluida' THEN 1 ELSE 0 END, prazo", emp));
    if (m === 'POST') {
      await empresaOk(env, h, b.empresa_id);
      const medida = txt(b.medida, 1000); if (!medida) throw new Error('Descreva a medida de prevenção');
      if (b.hierarquia && !HIERARQUIA[b.hierarquia]) throw new Error('Hierarquia inválida');
      const sit = ['pendente', 'andamento', 'concluida'].includes(b.situacao) ? b.situacao : 'pendente';
      const dias = b.prazo_dias ? int(b.prazo_dias, 1, 3650) : null, proj = txt(b.data_projeto, 10) || agora().slice(0, 10);
      const prazo = txt(b.prazo, 10) || (dias ? new Date(Date.parse(proj) + dias * 864e5).toISOString().slice(0, 10) : null);
      const v = [b.risco_id || null, medida, b.hierarquia || null, txt(b.responsavel, 200) || 'Responsável pela empresa', proj, dias, prazo, sit, txt(b.data_avaliacao, 10),
        sit === 'concluida' ? (txt(b.concluido_em, 10) || agora().slice(0, 10)) : null, txt(b.class_anterior, 10), txt(b.class_atual, 10), txt(b.acompanhamento, 2000)];
      const cols = 'risco_id=?, medida=?, hierarquia=?, responsavel=?, data_projeto=?, prazo_dias=?, prazo=?, situacao=?, data_avaliacao=?, concluido_em=?, class_anterior=?, class_atual=?, acompanhamento=?';
      if (id || b.id) await h.exec(env, `UPDATE sst_acoes SET ${cols} WHERE id=? AND empresa_id=?`, ...v, id || b.id, b.empresa_id);
      else await h.exec(env, 'INSERT INTO sst_acoes (risco_id, medida, hierarquia, responsavel, data_projeto, prazo_dias, prazo, situacao, data_avaliacao, concluido_em, class_anterior, class_atual, acompanhamento, empresa_id, criado_em) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', ...v, b.empresa_id, agora());
      return ok({ ok: true }, 201);
    }
    if (m === 'DELETE' && id) { await h.exec(env, 'DELETE FROM sst_acoes WHERE id=?', id); return ok({ ok: true }); }
  }
  if (r === 'setor' && id) {
    if (!(await h.um(env, 'SELECT id FROM esoc_ambientes WHERE id=?', id))) throw new Error('Setor não encontrado');
    if (m === 'GET') return ok((await h.um(env, 'SELECT * FROM sst_setor_info WHERE setor_id=?', id)) || { setor_id: id });
    if (m === 'POST') {
      const c = ['area', 'piso', 'cobertura', 'janelas', 'ventilacao', 'iluminacao', 'estrutura', 'descricao'];
      await h.exec(env, `INSERT INTO sst_setor_info (setor_id, ${c.join(', ')}) VALUES (?, ${c.map(() => '?').join(', ')})
        ON CONFLICT(setor_id) DO UPDATE SET ${c.map((k) => `${k}=excluded.${k}`).join(', ')}`, id, ...c.map((k) => txt(b[k], 2000)));
      return ok({ ok: true });
    }
  }
  if (r === 'setores-info' && m === 'GET') return ok(await h.todos(env, 'SELECT i.* FROM sst_setor_info i JOIN esoc_ambientes a ON a.id=i.setor_id WHERE a.empresa_id=?', emp));
  if (r === 'exames') {
    if (m === 'GET') return ok(await h.todos(env, 'SELECT e.* FROM sst_exames e JOIN sst_funcoes f ON f.id=e.funcao_id WHERE f.empresa_id=? ORDER BY e.funcao_id, e.id', emp));
    if (m === 'POST') {
      if (!(await h.um(env, 'SELECT id FROM sst_funcoes WHERE id=?', b.funcao_id))) throw new Error('Função não encontrada');
      const ex = txt(b.exame, 200); if (!ex) throw new Error('Informe o exame');
      const c27 = txt(b.cod_t27, 4); if (c27 && !/^\d{4}$/.test(c27)) throw new Error('Código da Tabela 27 com 4 dígitos');
      const bo = (x) => (x === false || x === 0 || x === '0' ? 0 : 1);
      const v = [b.funcao_id, ex, c27, bo(b.admissional), b.periodico_meses ? int(b.periodico_meses, 1, 60) : null, bo(b.retorno), bo(b.mudanca), bo(b.demissional), txt(b.obs, 500)];
      if (id || b.id) await h.exec(env, 'UPDATE sst_exames SET funcao_id=?, exame=?, cod_t27=?, admissional=?, periodico_meses=?, retorno=?, mudanca=?, demissional=?, obs=? WHERE id=?', ...v, id || b.id);
      else await h.exec(env, 'INSERT INTO sst_exames (funcao_id, exame, cod_t27, admissional, periodico_meses, retorno, mudanca, demissional, obs) VALUES (?,?,?,?,?,?,?,?,?)', ...v);
      return ok({ ok: true }, 201);
    }
    if (m === 'DELETE' && id) { await h.exec(env, 'DELETE FROM sst_exames WHERE id=?', id); return ok({ ok: true }); }
  }
  if (r === 'profissionais') {
    if (m === 'GET') return ok(await h.todos(env, 'SELECT * FROM sst_profissionais WHERE ativo=1 ORDER BY nome'));
    if (m === 'POST') {
      if (!txt(b.nome) || !PROFISSOES[b.profissao]) throw new Error('Informe nome e profissão');
      if (['eng_seg', 'med_trab', 'medico'].includes(b.profissao) && !txt(b.registro)) throw new Error('Informe o número do registro no conselho');
      if (b.profissao === 'med_trab' && !txt(b.rqe)) throw new Error('Médico do trabalho: informe o RQE de Medicina do Trabalho');
      const v = [txt(b.nome, 200), dig(b.cpf) || null, b.profissao, txt(b.conselho, 20) || PROFISSOES[b.profissao].conselho, txt(b.registro, 40), txt(b.uf, 2), txt(b.rqe, 20)];
      if (id || b.id) await h.exec(env, 'UPDATE sst_profissionais SET nome=?, cpf=?, profissao=?, conselho=?, registro=?, uf=?, rqe=? WHERE id=?', ...v, id || b.id);
      else await h.exec(env, 'INSERT INTO sst_profissionais (nome, cpf, profissao, conselho, registro, uf, rqe) VALUES (?,?,?,?,?,?,?)', ...v);
      return ok({ ok: true }, 201);
    }
    if (m === 'DELETE' && id) { await h.exec(env, 'UPDATE sst_profissionais SET ativo=0 WHERE id=?', id); return ok({ ok: true }); }
  }
  if (r === 'desligamentos' && m === 'GET') {
    await empresaOk(env, h, emp);
    const evs = await h.todos(env, "SELECT id, trabalhador_id, tipo, situacao, recibo, dados_cif, criado_em FROM esoc_eventos WHERE empresa_id=? AND tipo IN ('S-2220','S-2240') AND situacao <> 'excluido' ORDER BY id", emp);
    const porT = {};
    for (const ev of evs) {
      const dd = JSON.parse(await h.decifrar(env, ev.dados_cif));
      (porT[ev.trabalhador_id] ||= { s2220: [], s2240: [] })[ev.tipo === 'S-2220' ? 's2220' : 's2240'].push({ id: ev.id, situacao: ev.situacao, recibo: ev.recibo, dados: dd });
    }
    const quadroEmp = Object.fromEntries((await quadro(env, h, emp)).map((t) => [t.id, t]));
    const out = [];
    for (const [tid, v] of Object.entries(porT)) {
      const dem = v.s2220.filter((x) => String(x.dados.tpExameOcup) === '9').pop();
      if (!dem || !quadroEmp[tid]) continue;
      out.push({ trabalhador: quadroEmp[tid], demissional: dem, s2220: v.s2220, s2240: v.s2240 });
    }
    return ok(out);
  }
  if (r === 'gerar-s2240' && m === 'POST') return ok(await gerarS2240(env, h, b));
  return h.erro(req, 404, 'Rota não encontrada');
}

export const _testeSst = { nivel, montarS2240 };
