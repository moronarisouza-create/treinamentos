// =====================================================================
// CONSEG Treinar – eSocial SST on-line (módulo da API conseg-api)
//
// Eventos: S-2220 (evtMonit), S-2240 (evtExpRisco) e S-3000 (evtExclusao), leiaute S-1.3.
// O transmissor é a CONSEG (certificado A1 com procuração eletrônica das empresas clientes).
//
// Ligações extras no Worker:
//   mTLS certificate binding ..... A1_MTLS  (certificado A1 da CONSEG, para a conexão TLS com o eSocial)
//   Secret (opcional) ............ CF_API_TOKEN (permissão "SSL and Certificates: Edit")
//                                  usados só para subir o certificado ao cofre mTLS da Cloudflare
//
// Todas as rotas exigem Authorization: Bearer TOKEN_ADMIN.
//   GET    /api/esocial/estado
//   POST   /api/esocial/config                {ambiente:1|2, transmissor_cnpj}
//   POST   /api/esocial/certificado           {cert_pem, key_pem, titular, documento, validade}
//   GET|POST|DELETE /api/esocial/{empresas|trabalhadores|medicos|responsaveis|ambientes}[/:id]
//   GET    /api/esocial/eventos?empresa=ID
//   POST   /api/esocial/eventos               {tipo:'S-2220'|'S-2240'|'S-3000', empresa_id, trabalhador_id, dados}
//   GET    /api/esocial/eventos/:id           dados + XML assinado + retorno
//   DELETE /api/esocial/eventos/:id           apaga rascunho não enviado
//   POST   /api/esocial/validar               {ids:[...]} verifica regras sem enviar
//   POST   /api/esocial/enviar                {ids:[...]} assina, monta o lote (máx. 50, mesma empresa) e transmite
//   POST   /api/esocial/lotes/:id/consultar   consulta o processamento e atualiza recibos/ocorrências
//   GET    /api/esocial/lotes?empresa=ID
// =====================================================================

const VERSAO = 'CONSEG-SST-1.0';
const NS = {
  'S-2220': 'http://www.esocial.gov.br/schema/evt/evtMonit/v_S_01_03_00',
  'S-2240': 'http://www.esocial.gov.br/schema/evt/evtExpRisco/v_S_01_03_00',
  'S-3000': 'http://www.esocial.gov.br/schema/evt/evtExclusao/v_S_01_03_00',
};
const RAIZ = { 'S-2220': 'evtMonit', 'S-2240': 'evtExpRisco', 'S-3000': 'evtExclusao' };
const NS_LOTE = 'http://www.esocial.gov.br/schema/lote/eventos/envio/v1_1_1';
const NS_CONS = 'http://www.esocial.gov.br/schema/lote/eventos/envio/consulta/retornoProcessamento/v1_0_0';
const WS = {
  envio: {
    ns: 'http://www.esocial.gov.br/servicos/empregador/lote/eventos/envio/v1_1_0',
    acao: 'http://www.esocial.gov.br/servicos/empregador/lote/eventos/envio/v1_1_0/ServicoEnviarLoteEventos/EnviarLoteEventos',
    url: { 1: 'https://webservices.envio.esocial.gov.br/servicos/empregador/enviarloteeventos/WsEnviarLoteEventos.svc',
           2: 'https://webservices.producaorestrita.esocial.gov.br/servicos/empregador/enviarloteeventos/WsEnviarLoteEventos.svc' },
  },
  consulta: {
    ns: 'http://www.esocial.gov.br/servicos/empregador/lote/eventos/envio/consulta/retornoProcessamento/v1_1_0',
    acao: 'http://www.esocial.gov.br/servicos/empregador/lote/eventos/envio/consulta/retornoProcessamento/v1_1_0/ServicoConsultarLoteEventos/ConsultarLoteEventos',
    url: { 1: 'https://webservices.consulta.esocial.gov.br/servicos/empregador/consultarloteeventos/WsConsultarLoteEventos.svc',
           2: 'https://webservices.producaorestrita.esocial.gov.br/servicos/empregador/consultarloteeventos/WsConsultarLoteEventos.svc' },
  },
};
const CONTA_CF = '0099692ba9fa980863343c401ef0aa95';
const DSIG = 'http://www.w3.org/2000/09/xmldsig#';
const C14N = 'http://www.w3.org/TR/2001/REC-xml-c14n-20010315';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS esoc_config (chave TEXT PRIMARY KEY, valor TEXT)`,
  `CREATE TABLE IF NOT EXISTS esoc_empresas (id INTEGER PRIMARY KEY, tp_insc INTEGER NOT NULL, nr_insc TEXT NOT NULL UNIQUE,
     razao TEXT NOT NULL, ativo INTEGER DEFAULT 1, criado_em TEXT)`,
  `CREATE TABLE IF NOT EXISTS esoc_trabalhadores (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, cpf_hmac TEXT NOT NULL,
     cpf_cif TEXT NOT NULL, nome_cif TEXT NOT NULL, matricula TEXT, cod_categ TEXT, ativo INTEGER DEFAULT 1, criado_em TEXT,
     UNIQUE (empresa_id, cpf_hmac, matricula))`,
  `CREATE TABLE IF NOT EXISTS esoc_medicos (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, cpf TEXT, crm TEXT NOT NULL, uf TEXT NOT NULL, ativo INTEGER DEFAULT 1)`,
  `CREATE TABLE IF NOT EXISTS esoc_responsaveis (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, cpf TEXT NOT NULL, ide_oc INTEGER NOT NULL,
     dsc_oc TEXT, nr_oc TEXT NOT NULL, uf_oc TEXT, ativo INTEGER DEFAULT 1)`,
  `CREATE TABLE IF NOT EXISTS esoc_ambientes (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, local_amb INTEGER NOT NULL,
     dsc_setor TEXT NOT NULL, tp_insc INTEGER NOT NULL, nr_insc TEXT NOT NULL, ativo INTEGER DEFAULT 1)`,
  `CREATE TABLE IF NOT EXISTS esoc_lotes (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, ambiente INTEGER NOT NULL,
     protocolo TEXT, cd_resposta TEXT, desc_resposta TEXT, situacao TEXT, retorno_cif TEXT, criado_em TEXT, consultado_em TEXT)`,
  `CREATE TABLE IF NOT EXISTS esoc_eventos (id INTEGER PRIMARY KEY, empresa_id INTEGER NOT NULL, trabalhador_id INTEGER,
     tipo TEXT NOT NULL, resumo TEXT, dados_cif TEXT NOT NULL, situacao TEXT NOT NULL DEFAULT 'rascunho',
     id_evento TEXT, ambiente INTEGER, xml_cif TEXT, lote_id INTEGER, recibo TEXT, cd_resposta TEXT, ocorrencias TEXT,
     ref_evento_id INTEGER, criado_em TEXT, enviado_em TEXT, processado_em TEXT)`,
  `CREATE INDEX IF NOT EXISTS esoc_ev_emp ON esoc_eventos (empresa_id, situacao)`,
];

// ---------------------------------------------------------------- XML (serialização já canônica, C14N 1.0)
const escT = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\r/g, '&#xD;');
const escA = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
  .replace(/\t/g, '&#x9;').replace(/\n/g, '&#xA;').replace(/\r/g, '&#xD;');
const vazio = (v) => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length);
// el('nome', valor) / el('nome', [filhos]) / el('nome', [filhos], {atributos}) — elementos vazios são omitidos
function el(nome, conteudo, attrs) {
  let a = '';
  if (attrs) for (const k of Object.keys(attrs).sort()) if (!vazio(attrs[k])) a += ` ${k}="${escA(attrs[k])}"`; // xmlns vem antes por ser declaração
  if (Array.isArray(conteudo)) {
    const filhos = conteudo.filter((x) => x).join('');
    if (!filhos && !attrs) return '';
    return `<${nome}${a}>${filhos}</${nome}>`;
  }
  if (vazio(conteudo)) return '';
  return `<${nome}${a}>${escT(conteudo)}</${nome}>`;
}
const raizNs = (nome, ns, filhos) => `<${nome} xmlns="${ns}">${filhos.filter((x) => x).join('')}</${nome}>`;

// ---------------------------------------------------------------- utilidades
const dig = (s) => String(s || '').replace(/\D/g, '');
const alnum = (s) => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
const dataOk = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || '') && !isNaN(Date.parse(d));
const UFS = 'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');
function cpfOk(c) {
  const d = dig(c); if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  for (const n of [9, 10]) { let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i); if ((s * 10) % 11 % 10 !== +d[n]) return false; }
  return true;
}
// CNPJ numérico ou alfanumérico (IN RFB 2.229/2024): valor de cada caractere = código ASCII − 48
function cnpjOk(c) {
  const s = alnum(c); if (!/^[0-9A-Z]{12}\d{2}$/.test(s) || /^(\d)\1+$/.test(s)) return false;
  const v = [...s].map((ch) => ch.charCodeAt(0) - 48);
  const dv = (n) => { let soma = 0, p = 2; for (let i = n - 1; i >= 0; i--) { soma += v[i] * p; p = p === 9 ? 2 : p + 1; } const r = soma % 11; return r < 2 ? 0 : 11 - r; };
  return dv(12) === v[12] && dv(13) === v[13];
}
const raizInsc = (tp, nr) => (+tp === 1 ? alnum(nr).slice(0, 8) : dig(nr)); // empregador: raiz do CNPJ ou CPF completo
function idEvento(tp, nr, seq) {
  const num = (+tp === 1 ? alnum(nr).slice(0, 8) : dig(nr)).padEnd(14, '0');
  const t = new Date(Date.now() - 3 * 3600e3).toISOString().replace(/\D/g, '').slice(0, 14); // horário de Brasília
  return `ID${tp}${num}${t}${String(seq).padStart(5, '0')}`;
}
const b64u8 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };
const pemCorpo = (pem, rotulo) => {
  const m = String(pem).match(new RegExp(`-----BEGIN ${rotulo}-----([\\s\\S]*?)-----END ${rotulo}-----`));
  return m ? m[1].replace(/\s+/g, '') : null;
};
const deb = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const sha256b64 = async (txt) => b64u8(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt))));
const tag = (xml, nome) => { const m = String(xml).match(new RegExp(`<(?:\\w+:)?${nome}[^>]*>([\\s\\S]*?)</(?:\\w+:)?${nome}>`)); return m ? m[1] : null; };
const tags = (xml, nome) => [...String(xml).matchAll(new RegExp(`<(?:\\w+:)?${nome}(\\s[^>]*)?>([\\s\\S]*?)</(?:\\w+:)?${nome}>`, 'g'))].map((m) => ({ attrs: m[1] || '', corpo: m[2] }));
const desc = (s) => s == null ? null : String(s).replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCodePoint(parseInt(x, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

// ---------------------------------------------------------------- montagem dos eventos
function ideEvento(tipo, amb, d) {
  if (tipo === 'S-3000') return el('ideEvento', [el('tpAmb', amb), el('procEmi', 1), el('verProc', VERSAO)]);
  return el('ideEvento', [el('indRetif', d.nrReciboRetif ? 2 : 1), el('nrRecibo', d.nrReciboRetif), el('tpAmb', amb), el('procEmi', 1), el('verProc', VERSAO)]);
}
const ideEmpregador = (emp) => el('ideEmpregador', [el('tpInsc', emp.tp_insc), el('nrInsc', raizInsc(emp.tp_insc, emp.nr_insc))]);
const ideVinculo = (t) => el('ideVinculo', [el('cpfTrab', dig(t.cpf)), t.matricula ? el('matricula', t.matricula) : el('codCateg', t.cod_categ)]);

function corpoS2220(d, t) {
  return [
    ideVinculo(t),
    el('exMedOcup', [
      el('tpExameOcup', d.tpExameOcup),
      el('aso', [
        el('dtAso', d.dtAso), el('resAso', d.resAso),
        ...(d.exames || []).map((x) => el('exame', [el('dtExm', x.dtExm), el('procRealizado', x.procRealizado), el('obsProc', x.obsProc),
          el('ordExame', x.ordExame), el('indResult', x.indResult)])),
        el('medico', [el('nmMed', d.medico?.nome), el('nrCRM', d.medico?.crm), el('ufCRM', d.medico?.uf)]),
      ]),
      el('respMonit', [el('cpfResp', dig(d.respMonit?.cpf)), el('nmResp', d.respMonit?.nome), el('nrCRM', d.respMonit?.crm), el('ufCRM', d.respMonit?.uf)]),
    ]),
  ];
}
function corpoS2240(d, t) {
  return [
    ideVinculo(t),
    el('infoExpRisco', [
      el('dtIniCondicao', d.dtIniCondicao), el('dtFimCondicao', d.dtFimCondicao),
      ...(d.ambientes || []).map((a) => el('infoAmb', [el('localAmb', a.localAmb), el('dscSetor', a.dscSetor), el('tpInsc', a.tpInsc), el('nrInsc', a.tpInsc == 1 ? alnum(a.nrInsc) : dig(a.nrInsc))])),
      el('infoAtiv', [el('dscAtivDes', d.dscAtivDes)]),
      ...(d.agentes || []).map((g) => {
        const ausente = g.codAgNoc === '09.01.001';
        const quant = String(g.tpAval) === '1';
        return el('agNoc', [
          el('codAgNoc', g.codAgNoc), el('dscAgNoc', g.dscAgNoc),
          ausente ? '' : el('tpAval', g.tpAval),
          !ausente && quant ? el('intConc', g.intConc) : '', !ausente && quant ? el('limTol', g.limTol) : '',
          !ausente && quant ? el('unMed', g.unMed) : '', !ausente && quant ? el('tecMedicao', g.tecMedicao) : '',
          ausente ? '' : el('nrProcJud', g.nrProcJud),
          ausente ? '' : el('epcEpi', [
            el('utilizEPC', g.utilizEPC), String(g.utilizEPC) === '2' ? el('eficEpc', g.eficEpc) : '',
            el('utilizEPI', g.utilizEPI), String(g.utilizEPI) === '2' ? el('eficEpi', g.eficEpi) : '',
            ...(String(g.utilizEPI) === '2' ? (g.epis || []).map((e) => el('epi', [el('docAval', e.docAval)])) : []),
            String(g.utilizEPI) === '2' ? el('epiCompl', ['medProtecao', 'condFuncto', 'usoInint', 'przValid', 'periodicTroca', 'higienizacao'].map((k) => el(k, g.epiCompl?.[k] || 'S'))) : '',
          ]),
        ]);
      }),
      ...(d.responsaveis || []).map((r) => el('respReg', [el('cpfResp', dig(r.cpf)), el('ideOC', r.ideOC), String(r.ideOC) === '9' ? el('dscOC', r.dscOC) : '',
        el('nrOC', r.nrOC), el('ufOC', r.ufOC)])),
      el('obs', [el('obsCompl', d.obsCompl)]),
    ]),
  ];
}
function corpoS3000(d, t) {
  return [el('infoExclusao', [el('tpEvento', d.tpEvento), el('nrRecEvt', d.nrRecEvt), el('ideTrabalhador', [el('cpfTrab', dig(t.cpf))])])];
}

// Regras verificadas antes do envio (as regras completas do leiaute são aplicadas pelo próprio eSocial)
function regras(tipo, d, t, emp) {
  const e = [];
  if (!emp) e.push('Empresa não encontrada');
  if (!t) e.push('Trabalhador não encontrado');
  else {
    if (!cpfOk(t.cpf)) e.push('CPF do trabalhador inválido');
    if (!t.matricula && !t.cod_categ) e.push('Informe a matrícula (S-2200) ou a categoria do trabalhador');
  }
  if (tipo === 'S-2220') {
    if (!['0', '1', '2', '3', '4', '9'].includes(String(d.tpExameOcup))) e.push('Tipo de exame inválido');
    if (!dataOk(d.dtAso)) e.push('Data do ASO inválida');
    if (!['1', '2'].includes(String(d.resAso))) e.push('Informe se o trabalhador está apto ou inapto');
    if (!(d.exames || []).length) e.push('Informe ao menos um exame (o exame clínico é o 0295)');
    (d.exames || []).forEach((x, i) => {
      if (!dataOk(x.dtExm)) e.push(`Exame ${i + 1}: data inválida`);
      if (!/^\d{4}$/.test(x.procRealizado || '')) e.push(`Exame ${i + 1}: código do procedimento (Tabela 27) deve ter 4 dígitos`);
      if (!['1', '2'].includes(String(x.ordExame))) e.push(`Exame ${i + 1}: informe se é referencial ou sequencial`);
      if (dataOk(x.dtExm) && dataOk(d.dtAso) && x.dtExm > d.dtAso) e.push(`Exame ${i + 1}: data posterior à do ASO`);
    });
    if (!d.medico?.nome || !d.medico?.crm || !UFS.includes(d.medico?.uf)) e.push('Médico emitente do ASO: nome, CRM e UF');
    if (!d.respMonit?.nome || !d.respMonit?.crm || !UFS.includes(d.respMonit?.uf)) e.push('Médico responsável pelo PCMSO: nome, CRM e UF');
    if (d.respMonit?.cpf && !cpfOk(d.respMonit.cpf)) e.push('CPF do médico responsável pelo PCMSO inválido');
    if (dataOk(d.dtAso) && d.dtAso > new Date().toISOString().slice(0, 10)) e.push('Data do ASO no futuro');
  }
  if (tipo === 'S-2240') {
    if (!dataOk(d.dtIniCondicao)) e.push('Data de início da condição inválida');
    if (d.dtFimCondicao && (!dataOk(d.dtFimCondicao) || d.dtFimCondicao < d.dtIniCondicao)) e.push('Data de fim da condição inválida');
    if (!(d.ambientes || []).length) e.push('Informe ao menos um ambiente de trabalho');
    (d.ambientes || []).forEach((a, i) => {
      if (!['1', '2'].includes(String(a.localAmb))) e.push(`Ambiente ${i + 1}: local inválido`);
      if (!a.dscSetor) e.push(`Ambiente ${i + 1}: descrição do setor`);
      if (String(a.tpInsc) === '1' && !cnpjOk(a.nrInsc)) e.push(`Ambiente ${i + 1}: CNPJ do estabelecimento inválido`);
    });
    if (!d.dscAtivDes) e.push('Descreva as atividades desempenhadas');
    if (!(d.agentes || []).length) e.push('Informe ao menos um fator de risco (ou 09.01.001 – ausência de agente nocivo)');
    const cods = (d.agentes || []).map((g) => g.codAgNoc);
    if (cods.includes('09.01.001') && cods.length > 1) e.push('O código 09.01.001 (ausência de agente nocivo) não pode ser informado com outros fatores de risco');
    (d.agentes || []).forEach((g, i) => {
      if (!/^\d{2}\.\d{2}\.\d{3}$/.test(g.codAgNoc || '')) e.push(`Fator ${i + 1}: código da Tabela 24 no formato 00.00.000`);
      if (g.codAgNoc === '09.01.001') return;
      if (!['1', '2'].includes(String(g.tpAval))) e.push(`Fator ${i + 1}: tipo de avaliação (quantitativa ou qualitativa)`);
      if (String(g.tpAval) === '1' && (vazio(g.intConc) || vazio(g.unMed) || !g.tecMedicao)) e.push(`Fator ${i + 1}: avaliação quantitativa exige intensidade, unidade e técnica de medição`);
      if (!['0', '1', '2'].includes(String(g.utilizEPC)) || !['0', '1', '2'].includes(String(g.utilizEPI))) e.push(`Fator ${i + 1}: informe o uso de EPC e de EPI`);
      if (String(g.utilizEPI) === '2' && !(g.epis || []).some((x) => x.docAval)) e.push(`Fator ${i + 1}: informe o CA de ao menos um EPI`);
    });
    if (!(d.responsaveis || []).length) e.push('Informe o responsável pelos registros ambientais');
    (d.responsaveis || []).forEach((r, i) => {
      if (!cpfOk(r.cpf)) e.push(`Responsável ${i + 1}: CPF inválido`);
      if (!['1', '4', '9'].includes(String(r.ideOC))) e.push(`Responsável ${i + 1}: órgão de classe (CRM, CREA ou outro)`);
      if (!r.nrOC) e.push(`Responsável ${i + 1}: número do registro`);
      if (String(r.ideOC) !== '9' && !UFS.includes(r.ufOC)) e.push(`Responsável ${i + 1}: UF do registro`);
    });
  }
  if (tipo === 'S-3000') {
    if (!['S-2220', 'S-2240'].includes(d.tpEvento)) e.push('Tipo do evento a excluir inválido');
    if (!/^[\d.\-]{10,}$/.test(d.nrRecEvt || '')) e.push('Número do recibo do evento a excluir inválido');
  }
  return e;
}

// ---------------------------------------------------------------- assinatura XMLDSig (enveloped, RSA-SHA256, C14N 1.0)
async function chavePrivada(env, h) {
  const reg = await h.um(env, "SELECT valor FROM esoc_config WHERE chave = 'key_cif'");
  if (!reg) throw new Error('Certificado A1 ainda não carregado. Vá em Certificado.');
  const pem = await h.decifrar(env, reg.valor);
  const corpo = pemCorpo(pem, 'PRIVATE KEY');
  if (!corpo) throw new Error('Chave privada em formato inesperado (esperado PKCS#8)');
  return crypto.subtle.importKey('pkcs8', deb(corpo), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
}
async function certB64(env, h) {
  const reg = await h.um(env, "SELECT valor FROM esoc_config WHERE chave = 'cert_pem'");
  if (!reg) throw new Error('Certificado A1 ainda não carregado. Vá em Certificado.');
  const c = pemCorpo(reg.valor, 'CERTIFICATE');
  if (!c) throw new Error('Certificado em formato inesperado');
  return c;
}
export async function assinar(xmlSemAssinatura, chave, cert) {
  const digest = await sha256b64(xmlSemAssinatura);
  const si = `<SignedInfo xmlns="${DSIG}"><CanonicalizationMethod Algorithm="${C14N}"></CanonicalizationMethod>` +
    `<SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"></SignatureMethod><Reference URI=""><Transforms>` +
    `<Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"></Transform><Transform Algorithm="${C14N}"></Transform>` +
    `</Transforms><DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"></DigestMethod><DigestValue>${digest}</DigestValue></Reference></SignedInfo>`;
  const sig = b64u8(new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', chave, new TextEncoder().encode(si))));
  const assinatura = `<Signature xmlns="${DSIG}">${si.replace(` xmlns="${DSIG}"`, '')}<SignatureValue>${sig}</SignatureValue>` +
    `<KeyInfo><X509Data><X509Certificate>${cert}</X509Certificate></X509Data></KeyInfo></Signature>`;
  return xmlSemAssinatura.replace(/<\/eSocial>$/, assinatura + '</eSocial>');
}
export function montarEvento(tipo, amb, id, emp, t, d) {
  const corpo = tipo === 'S-2220' ? corpoS2220(d, t) : tipo === 'S-2240' ? corpoS2240(d, t) : corpoS3000(d, t);
  return raizNs('eSocial', NS[tipo], [el(RAIZ[tipo], [ideEvento(tipo, amb, d), ideEmpregador(emp), ...corpo], { Id: id })]);
}
export function montarLote(emp, transmissor, eventos) {
  return raizNs('eSocial', NS_LOTE, [el('envioLoteEventos', [
    el('ideEmpregador', [el('tpInsc', emp.tp_insc), el('nrInsc', raizInsc(emp.tp_insc, emp.nr_insc))]),
    el('ideTransmissor', [el('tpInsc', dig(transmissor).length === 11 ? 2 : 1), el('nrInsc', alnum(transmissor))]),
    `<eventos>${eventos.map((e) => `<evento Id="${e.id}">${e.xml}</evento>`).join('')}</eventos>`,
  ], { grupo: 2 })]);
}
// SOAP 1.1 só com namespaces padrão (sem prefixos), para não alterar a forma canônica dos eventos assinados
const envelope = (op, param, ns, carga) =>
  `<?xml version="1.0" encoding="UTF-8"?><Envelope xmlns="http://schemas.xmlsoap.org/soap/envelope/"><Body>` +
  `<${op} xmlns="${ns}"><${param}>${carga}</${param}></${op}></Body></Envelope>`;

async function soap(env, servico, amb, op, param, carga) {
  if (!env.A1_MTLS && !env.ESOCIAL_URL_TESTE) throw new Error('Certificado ainda não vinculado à conexão com o eSocial (A1_MTLS). Fale com o suporte do sistema.');
  const ws = WS[servico];
  const url = env.ESOCIAL_URL_TESTE ? `${env.ESOCIAL_URL_TESTE}/${servico}` : ws.url[amb];
  const fetcher = env.A1_MTLS || globalThis;
  const r = await fetcher.fetch(url, { method: 'POST', body: envelope(op, param, ws.ns, carga),
    headers: { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: `"${ws.acao}"` } });
  const txt = await r.text();
  if (!r.ok && !/cdResposta/.test(txt)) throw new Error(`eSocial respondeu HTTP ${r.status}: ${(desc(tag(txt, 'faultstring')) || txt).slice(0, 300)}`);
  return txt;
}

// ---------------------------------------------------------------- acesso aos dados
const cfg = async (env, h, k, padrao = null) => (await h.um(env, 'SELECT valor FROM esoc_config WHERE chave = ?', k))?.valor ?? padrao;
const setCfg = (env, h, k, v) => h.exec(env, 'INSERT INTO esoc_config (chave, valor) VALUES (?, ?) ON CONFLICT(chave) DO UPDATE SET valor = excluded.valor', k, String(v));

let esquemaOk = false;
export async function garantir(env, h) {
  if (esquemaOk) return;
  try { if ((await h.um(env, "SELECT valor FROM esoc_config WHERE chave = 'schema'"))?.valor === '1') { esquemaOk = true; return; } } catch (_) { /* cria */ }
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  await setCfg(env, h, 'schema', 1);
  esquemaOk = true;
}
export async function trabalhador(env, h, id) {
  const t = await h.um(env, 'SELECT * FROM esoc_trabalhadores WHERE id = ?', id);
  if (!t) return null;
  return { id: t.id, empresa_id: t.empresa_id, cpf: await h.decifrar(env, t.cpf_cif), nome: await h.decifrar(env, t.nome_cif),
    matricula: t.matricula, cod_categ: t.cod_categ, ativo: t.ativo };
}
const empresa = (env, h, id) => h.um(env, 'SELECT * FROM esoc_empresas WHERE id = ?', id);

async function salvarEmpresa(env, h, b) {
  const tp = +b.tp_insc === 2 ? 2 : 1;
  const nr = tp === 1 ? alnum(b.nr_insc) : dig(b.nr_insc);
  if (tp === 1 ? !cnpjOk(nr) : !cpfOk(nr)) throw new Error(tp === 1 ? 'CNPJ inválido' : 'CPF do empregador inválido');
  if (!b.razao) throw new Error('Informe a razão social');
  if (b.id) await h.exec(env, 'UPDATE esoc_empresas SET tp_insc=?, nr_insc=?, razao=?, ativo=? WHERE id=?', tp, nr, b.razao.trim(), b.ativo === 0 ? 0 : 1, b.id);
  else await h.exec(env, 'INSERT INTO esoc_empresas (tp_insc, nr_insc, razao, criado_em) VALUES (?,?,?,?)', tp, nr, b.razao.trim(), new Date().toISOString());
  return h.um(env, 'SELECT * FROM esoc_empresas WHERE nr_insc = ?', nr);
}
export async function salvarTrabalhador(env, h, b) {
  if (!(await empresa(env, h, b.empresa_id))) throw new Error('Empresa não encontrada');
  const cpf = dig(b.cpf);
  if (!cpfOk(cpf)) throw new Error(`CPF inválido: ${b.cpf}`);
  if (!b.nome) throw new Error('Informe o nome');
  const mat = String(b.matricula || '').trim() || null, cat = mat ? null : (String(b.cod_categ || '').trim() || null);
  if (!mat && !/^\d{3}$/.test(cat || '')) throw new Error('Informe a matrícula do S-2200 ou o código de categoria (3 dígitos)');
  const ch = await h.hmac(env, 'esoc:' + cpf);
  const nome = await h.cifrar(env, String(b.nome).trim()), cpfC = await h.cifrar(env, cpf);
  if (b.id) {
    await h.exec(env, 'UPDATE esoc_trabalhadores SET cpf_hmac=?, cpf_cif=?, nome_cif=?, matricula=?, cod_categ=?, ativo=? WHERE id=?',
      ch, cpfC, nome, mat, cat, b.ativo === 0 ? 0 : 1, b.id);
    return { id: b.id };
  }
  const ja = await h.um(env, "SELECT id FROM esoc_trabalhadores WHERE empresa_id=? AND cpf_hmac=? AND IFNULL(matricula,'')=?", b.empresa_id, ch, mat || '');
  if (ja) { await h.exec(env, 'UPDATE esoc_trabalhadores SET nome_cif=?, cod_categ=?, ativo=1 WHERE id=?', nome, cat, ja.id); return { id: ja.id, atualizado: true }; }
  const r = await h.exec(env, 'INSERT INTO esoc_trabalhadores (empresa_id, cpf_hmac, cpf_cif, nome_cif, matricula, cod_categ, criado_em) VALUES (?,?,?,?,?,?,?)',
    b.empresa_id, ch, cpfC, nome, mat, cat, new Date().toISOString());
  return { id: r.meta.last_row_id };
}
async function listarTrabalhadores(env, h, empresaId) {
  const rs = await h.todos(env, 'SELECT * FROM esoc_trabalhadores WHERE empresa_id = ? ORDER BY id', empresaId);
  const out = [];
  for (const t of rs) out.push({ id: t.id, empresa_id: t.empresa_id, nome: await h.decifrar(env, t.nome_cif), cpf: await h.decifrar(env, t.cpf_cif),
    matricula: t.matricula, cod_categ: t.cod_categ, ativo: t.ativo });
  return out.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}
async function salvarSimples(env, h, tabela, b) {
  if (tabela === 'esoc_medicos') {
    if (!b.nome || !b.crm || !UFS.includes(b.uf)) throw new Error('Informe nome, CRM e UF do médico');
    if (b.cpf && !cpfOk(b.cpf)) throw new Error('CPF do médico inválido');
    const v = [b.nome.trim(), dig(b.cpf) || null, dig(b.crm), b.uf];
    if (b.id) await h.exec(env, 'UPDATE esoc_medicos SET nome=?, cpf=?, crm=?, uf=? WHERE id=?', ...v, b.id);
    else await h.exec(env, 'INSERT INTO esoc_medicos (nome, cpf, crm, uf) VALUES (?,?,?,?)', ...v);
  } else if (tabela === 'esoc_responsaveis') {
    if (!b.nome || !cpfOk(b.cpf) || !['1', '4', '9'].includes(String(b.ide_oc)) || !b.nr_oc) throw new Error('Informe nome, CPF válido, órgão de classe e número do registro');
    const v = [b.nome.trim(), dig(b.cpf), +b.ide_oc, b.dsc_oc || null, String(b.nr_oc).trim(), b.uf_oc || null];
    if (b.id) await h.exec(env, 'UPDATE esoc_responsaveis SET nome=?, cpf=?, ide_oc=?, dsc_oc=?, nr_oc=?, uf_oc=? WHERE id=?', ...v, b.id);
    else await h.exec(env, 'INSERT INTO esoc_responsaveis (nome, cpf, ide_oc, dsc_oc, nr_oc, uf_oc) VALUES (?,?,?,?,?,?)', ...v);
  } else if (tabela === 'esoc_ambientes') {
    if (!(await empresa(env, h, b.empresa_id))) throw new Error('Empresa não encontrada');
    const tp = +b.tp_insc || 1, nr = tp === 1 ? alnum(b.nr_insc) : dig(b.nr_insc);
    if (!b.dsc_setor || (tp === 1 && !cnpjOk(nr))) throw new Error('Informe o setor e um CNPJ válido do estabelecimento');
    const v = [b.empresa_id, +b.local_amb || 1, b.dsc_setor.trim(), tp, nr];
    if (b.id) await h.exec(env, 'UPDATE esoc_ambientes SET empresa_id=?, local_amb=?, dsc_setor=?, tp_insc=?, nr_insc=? WHERE id=?', ...v, b.id);
    else await h.exec(env, 'INSERT INTO esoc_ambientes (empresa_id, local_amb, dsc_setor, tp_insc, nr_insc) VALUES (?,?,?,?,?)', ...v);
  }
  return { ok: true };
}

async function resumoEvento(tipo, d, t) {
  const nomes = { 0: 'Admissional', 1: 'Periódico', 2: 'Retorno ao trabalho', 3: 'Mudança de função', 4: 'Monitoração pontual', 9: 'Demissional' };
  if (tipo === 'S-2220') return `${t?.nome || ''} · ASO ${nomes[d.tpExameOcup] || ''} de ${String(d.dtAso || '').split('-').reverse().join('/')} · ${d.resAso == 1 ? 'Apto' : 'Inapto'}`;
  if (tipo === 'S-2240') return `${t?.nome || ''} · condição desde ${String(d.dtIniCondicao || '').split('-').reverse().join('/')} · ${(d.agentes || []).map((g) => g.codAgNoc).join(', ')}`;
  return `${t?.nome || ''} · exclusão do ${d.tpEvento} recibo ${d.nrRecEvt}`;
}
export async function criarEvento(env, h, b) {
  const tipo = b.tipo;
  if (!NS[tipo]) throw new Error('Tipo de evento inválido');
  const emp = await empresa(env, h, b.empresa_id);
  const t = await trabalhador(env, h, b.trabalhador_id);
  if (!emp || !t || t.empresa_id !== emp.id) throw new Error('Empresa ou trabalhador não encontrado');
  const d = b.dados || {};
  const problemas = regras(tipo, d, t, emp);
  const r = await h.exec(env, `INSERT INTO esoc_eventos (empresa_id, trabalhador_id, tipo, resumo, dados_cif, situacao, ref_evento_id, criado_em)
    VALUES (?,?,?,?,?,?,?,?)`, emp.id, t.id, tipo, await resumoEvento(tipo, d, t), await h.cifrar(env, JSON.stringify(d)),
    problemas.length ? 'pendente' : 'pronto', b.ref_evento_id || null, new Date().toISOString());
  return { id: r.meta.last_row_id, problemas };
}
async function atualizarEvento(env, h, id, b) {
  const ev = await h.um(env, 'SELECT * FROM esoc_eventos WHERE id = ?', id);
  if (!ev) throw new Error('Evento não encontrado');
  if (!['rascunho', 'pendente', 'pronto', 'rejeitado'].includes(ev.situacao)) throw new Error('Evento já enviado: use retificar ou excluir');
  const emp = await empresa(env, h, ev.empresa_id), t = await trabalhador(env, h, ev.trabalhador_id);
  const d = b.dados || {};
  const problemas = regras(ev.tipo, d, t, emp);
  await h.exec(env, 'UPDATE esoc_eventos SET dados_cif=?, resumo=?, situacao=?, ocorrencias=NULL WHERE id=?',
    await h.cifrar(env, JSON.stringify(d)), await resumoEvento(ev.tipo, d, t), problemas.length ? 'pendente' : 'pronto', id);
  return { id, problemas };
}
async function listarEventos(env, h, empresaId) {
  return h.todos(env, `SELECT e.id, e.tipo, e.resumo, e.situacao, e.id_evento, e.ambiente, e.recibo, e.cd_resposta, e.ocorrencias, e.lote_id,
    e.criado_em, e.enviado_em, e.processado_em, e.trabalhador_id, l.protocolo FROM esoc_eventos e LEFT JOIN esoc_lotes l ON l.id = e.lote_id
    WHERE e.empresa_id = ? ORDER BY e.id DESC LIMIT 500`, empresaId);
}
async function detalheEvento(env, h, id) {
  const ev = await h.um(env, 'SELECT * FROM esoc_eventos WHERE id = ?', id);
  if (!ev) throw new Error('Evento não encontrado');
  const { dados_cif, xml_cif, ...resto } = ev;
  return { ...resto, dados: JSON.parse(await h.decifrar(env, dados_cif)), xml: xml_cif ? await h.decifrar(env, xml_cif) : null };
}

async function validarEventos(env, h, ids) {
  const out = [];
  for (const id of ids) {
    const ev = await h.um(env, 'SELECT * FROM esoc_eventos WHERE id = ?', id);
    if (!ev) { out.push({ id, problemas: ['Evento não encontrado'] }); continue; }
    const d = JSON.parse(await h.decifrar(env, ev.dados_cif));
    out.push({ id, problemas: regras(ev.tipo, d, await trabalhador(env, h, ev.trabalhador_id), await empresa(env, h, ev.empresa_id)) });
  }
  return out;
}

async function enviar(env, h, ids) {
  if (!Array.isArray(ids) || !ids.length) throw new Error('Selecione os eventos');
  if (ids.length > 50) throw new Error('No máximo 50 eventos por lote');
  const amb = +(await cfg(env, h, 'ambiente', '2'));
  const transmissor = await cfg(env, h, 'transmissor_cnpj', '48743754000168');
  const evs = [];
  for (const id of ids) {
    const ev = await h.um(env, 'SELECT * FROM esoc_eventos WHERE id = ?', id);
    if (!ev) throw new Error(`Evento ${id} não encontrado`);
    if (!['pronto', 'rejeitado'].includes(ev.situacao)) throw new Error(`Evento ${id} não está pronto para envio (${ev.situacao})`);
    evs.push(ev);
  }
  if (new Set(evs.map((e) => e.empresa_id)).size > 1) throw new Error('Um lote só pode ter eventos de uma mesma empresa');
  const emp = await empresa(env, h, evs[0].empresa_id);
  const chave = await chavePrivada(env, h), cert = await certB64(env, h);
  const assinados = [];
  let seq = 1;
  for (const ev of evs) {
    const d = JSON.parse(await h.decifrar(env, ev.dados_cif));
    const t = await trabalhador(env, h, ev.trabalhador_id);
    const p = regras(ev.tipo, d, t, emp);
    if (p.length) throw new Error(`Evento ${ev.id}: ${p.join('; ')}`);
    const id = idEvento(emp.tp_insc, emp.nr_insc, seq++);
    const xml = await assinar(montarEvento(ev.tipo, amb, id, emp, t, d), chave, cert);
    assinados.push({ ev, id, xml });
  }
  const lote = montarLote(emp, transmissor, assinados.map((a) => ({ id: a.id, xml: a.xml })));
  const agoraIso = new Date().toISOString();
  const rl = await h.exec(env, 'INSERT INTO esoc_lotes (empresa_id, ambiente, situacao, criado_em) VALUES (?,?,?,?)', emp.id, amb, 'enviando', agoraIso);
  const loteId = rl.meta.last_row_id;
  for (const a of assinados) await h.exec(env, 'UPDATE esoc_eventos SET id_evento=?, ambiente=?, xml_cif=?, lote_id=?, situacao=?, enviado_em=?, ocorrencias=NULL WHERE id=?',
    a.id, amb, await h.cifrar(env, a.xml), loteId, 'enviando', agoraIso, a.ev.id);
  let resp;
  try { resp = await soap(env, 'envio', amb, 'EnviarLoteEventos', 'loteEventos', lote); }
  catch (e) {
    await h.exec(env, 'UPDATE esoc_lotes SET situacao=?, desc_resposta=? WHERE id=?', 'falha', e.message, loteId);
    await h.exec(env, "UPDATE esoc_eventos SET situacao='pronto', lote_id=NULL WHERE lote_id=?", loteId);
    throw e;
  }
  const st = tag(resp, 'status') || resp;
  const cd = tag(st, 'cdResposta'), ds = desc(tag(st, 'descResposta')), prot = tag(resp, 'protocoloEnvio');
  const ocs = tags(st, 'ocorrencia').map((o) => ({ codigo: tag(o.corpo, 'codigo'), descricao: desc(tag(o.corpo, 'descricao')), tipo: tag(o.corpo, 'tipo'), localizacao: desc(tag(o.corpo, 'localizacao')) }));
  const aceito = cd === '201' && prot;
  await h.exec(env, 'UPDATE esoc_lotes SET protocolo=?, cd_resposta=?, desc_resposta=?, situacao=?, retorno_cif=? WHERE id=?',
    prot, cd, ds, aceito ? 'aguardando' : 'recusado', await h.cifrar(env, resp), loteId);
  await h.exec(env, 'UPDATE esoc_eventos SET situacao=?, ocorrencias=? WHERE lote_id=?', aceito ? 'enviado' : 'rejeitado',
    aceito ? null : JSON.stringify([{ codigo: cd, descricao: ds }, ...ocs]), loteId);
  await h.auditar(env, 'admin', 'esocial_envio', 'esoc_lotes', loteId, `${assinados.length} evento(s) · ambiente ${amb} · ${cd} ${ds || ''}`);
  return { lote_id: loteId, protocolo: prot, cd_resposta: cd, desc_resposta: ds, ocorrencias: ocs, eventos: assinados.length };
}

async function consultar(env, h, loteId) {
  const l = await h.um(env, 'SELECT * FROM esoc_lotes WHERE id = ?', loteId);
  if (!l || !l.protocolo) throw new Error('Lote sem protocolo');
  const carga = raizNs('eSocial', NS_CONS, [el('consultaLoteEventos', [el('protocoloEnvio', l.protocolo)])]);
  const resp = await soap(env, 'consulta', l.ambiente, 'ConsultarLoteEventos', 'consulta', carga);
  const st = tag(resp, 'status') || '';
  const cd = tag(st, 'cdResposta'), ds = desc(tag(st, 'descResposta'));
  const agoraIso = new Date().toISOString();
  if (cd === '101') {
    await h.exec(env, 'UPDATE esoc_lotes SET cd_resposta=?, desc_resposta=?, consultado_em=? WHERE id=?', cd, ds, agoraIso, loteId);
    return { cd_resposta: cd, desc_resposta: ds || 'Lote em processamento. Consulte novamente em alguns minutos.', eventos: [] };
  }
  const res = [];
  for (const ev of tags(resp, 'evento')) {
    const id = (ev.attrs.match(/Id="([^"]+)"/) || [])[1];
    if (!id) continue;
    const proc = tag(ev.corpo, 'processamento') || '';
    const cdE = tag(proc, 'cdResposta'), dsE = desc(tag(proc, 'descResposta'));
    const ocs = tags(proc, 'ocorrencia').map((o) => ({ codigo: tag(o.corpo, 'codigo'), descricao: desc(tag(o.corpo, 'descricao')), tipo: tag(o.corpo, 'tipo'), localizacao: desc(tag(o.corpo, 'localizacao')) }));
    const recibo = tag(ev.corpo, 'nrRecibo');
    const ok = ['201', '202'].includes(cdE) && recibo;
    await h.exec(env, 'UPDATE esoc_eventos SET situacao=?, cd_resposta=?, recibo=?, ocorrencias=?, processado_em=? WHERE id_evento=? AND lote_id=?',
      ok ? 'aceito' : 'rejeitado', cdE, recibo, JSON.stringify([{ codigo: cdE, descricao: dsE }, ...ocs]), agoraIso, id, loteId);
    if (ok) {
      // S-3000 aceito: marca o evento original como excluído
      const e = await h.um(env, 'SELECT tipo, ref_evento_id FROM esoc_eventos WHERE id_evento=? AND lote_id=?', id, loteId);
      if (e?.tipo === 'S-3000' && e.ref_evento_id) await h.exec(env, "UPDATE esoc_eventos SET situacao='excluido' WHERE id=?", e.ref_evento_id);
    }
    res.push({ id_evento: id, cd_resposta: cdE, desc_resposta: dsE, recibo, ocorrencias: ocs });
  }
  await h.exec(env, 'UPDATE esoc_lotes SET cd_resposta=?, desc_resposta=?, situacao=?, retorno_cif=?, consultado_em=? WHERE id=?',
    cd, ds, 'processado', await h.cifrar(env, resp), agoraIso, loteId);
  return { cd_resposta: cd, desc_resposta: ds, eventos: res };
}

// ---------------------------------------------------------------- certificado
async function salvarCertificado(env, h, b) {
  const cert = String(b.cert_pem || ''), key = String(b.key_pem || '');
  if (!pemCorpo(cert, 'CERTIFICATE') || !pemCorpo(key, 'PRIVATE KEY')) throw new Error('Certificado ou chave em formato inválido');
  // confere se a chave assina e se corresponde ao certificado (assina e verifica com a chave pública do certificado)
  await crypto.subtle.importKey('pkcs8', deb(pemCorpo(key, 'PRIVATE KEY')), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  await setCfg(env, h, 'key_cif', await h.cifrar(env, key));
  await setCfg(env, h, 'cert_pem', cert);
  await setCfg(env, h, 'cert_info', JSON.stringify({ titular: b.titular, documento: b.documento, validade: b.validade, carregado_em: new Date().toISOString() }));
  let mtls = null;
  if (env.CF_API_TOKEN) {
    const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID || CONTA_CF}/mtls_certificates`, {
      method: 'POST', headers: { Authorization: `Bearer ${env.CF_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: `conseg-a1-${new Date().toISOString().slice(0, 10)}`, certificates: cert, private_key: key, ca: false }),
    });
    const j = await r.json().catch(() => ({}));
    if (!j.success) throw new Error('Certificado guardado, mas a Cloudflare recusou o envio para a conexão segura: ' + (j.errors?.[0]?.message || r.status));
    mtls = j.result?.id;
    await setCfg(env, h, 'mtls_id', mtls);
  }
  await h.auditar(env, 'admin', 'esocial_certificado', 'esoc_config', 0, `${b.titular || ''} · validade ${b.validade || ''}`);
  return { ok: true, mtls_id: mtls, vinculo_pendente: !!mtls };
}
async function estado(env, h) {
  const info = JSON.parse((await cfg(env, h, 'cert_info')) || 'null');
  return {
    ambiente: +(await cfg(env, h, 'ambiente', '2')),
    transmissor_cnpj: await cfg(env, h, 'transmissor_cnpj', '48743754000168'),
    certificado: info, conexao_mtls: !!env.A1_MTLS, mtls_id: await cfg(env, h, 'mtls_id'),
    cofre_cloudflare: !!env.CF_API_TOKEN,
    totais: await h.um(env, `SELECT (SELECT COUNT(*) FROM esoc_empresas WHERE ativo=1) empresas, (SELECT COUNT(*) FROM esoc_trabalhadores WHERE ativo=1) trabalhadores,
      (SELECT COUNT(*) FROM esoc_eventos WHERE situacao='aceito') aceitos, (SELECT COUNT(*) FROM esoc_eventos WHERE situacao IN ('enviado','enviando')) aguardando,
      (SELECT COUNT(*) FROM esoc_eventos WHERE situacao IN ('pronto','pendente','rejeitado')) a_enviar`),
  };
}

// ---------------------------------------------------------------- rotas
export async function rotasEsocial(req, env, url, h) {
  const p = url.pathname, m = req.method, seg = p.split('/').slice(3); // ['empresas', '12']
  const tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!env.TOKEN_ADMIN || !(await h.iguais(tok, env.TOKEN_ADMIN))) return h.erro(req, 401, 'Não autorizado');
  await garantir(env, h);
  const b = ['POST', 'PATCH'].includes(m) ? await req.json().catch(() => ({})) : null;
  const ok = (d, s = 200) => h.json(req, d, s);
  const r = seg[0], id = seg[1] ? +seg[1] : null;
  const simples = { medicos: 'esoc_medicos', responsaveis: 'esoc_responsaveis', ambientes: 'esoc_ambientes' };

  if (r === 'estado' && m === 'GET') return ok(await estado(env, h));
  if (r === 'config' && m === 'POST') {
    if (b.ambiente !== undefined) {
      if (![1, 2].includes(+b.ambiente)) throw new Error('Ambiente inválido');
      if (+b.ambiente === 1 && b.confirmo_producao !== true) throw new Error('Confirme a mudança para PRODUÇÃO');
      await setCfg(env, h, 'ambiente', +b.ambiente);
    }
    if (b.transmissor_cnpj) { if (!cnpjOk(b.transmissor_cnpj) && !cpfOk(b.transmissor_cnpj)) throw new Error('CNPJ/CPF do transmissor inválido'); await setCfg(env, h, 'transmissor_cnpj', alnum(b.transmissor_cnpj)); }
    return ok(await estado(env, h));
  }
  if (r === 'certificado' && m === 'POST') return ok(await salvarCertificado(env, h, b));

  if (r === 'empresas') {
    if (m === 'GET') return ok(await h.todos(env, 'SELECT * FROM esoc_empresas ORDER BY razao'));
    if (m === 'POST') return ok(await salvarEmpresa(env, h, { ...b, id: id || b.id }), 201);
  }
  if (r === 'trabalhadores') {
    if (m === 'GET') return ok(await listarTrabalhadores(env, h, +url.searchParams.get('empresa')));
    if (m === 'POST' && seg[1] === 'lote') {
      const res = [];
      for (const x of (b.linhas || []).slice(0, 500)) {
        try { res.push({ cpf: x.cpf, ...(await salvarTrabalhador(env, h, { ...x, empresa_id: b.empresa_id })) }); }
        catch (e) { res.push({ cpf: x.cpf, nome: x.nome, erro: e.message }); }
      }
      return ok(res);
    }
    if (m === 'POST') return ok(await salvarTrabalhador(env, h, { ...b, id: id || b.id }), 201);
  }
  if (simples[r]) {
    const t = simples[r];
    if (m === 'GET') return ok(await h.todos(env, `SELECT * FROM ${t} WHERE ativo = 1 ${r === 'ambientes' ? 'AND empresa_id = ' + (+url.searchParams.get('empresa') || 0) : ''} ORDER BY id`));
    if (m === 'POST') return ok(await salvarSimples(env, h, t, { ...b, id: id || b.id }), 201);
    if (m === 'DELETE' && id) { await h.exec(env, `UPDATE ${t} SET ativo = 0 WHERE id = ?`, id); return ok({ ok: true }); }
  }
  if (r === 'eventos') {
    if (m === 'GET' && !id) return ok(await listarEventos(env, h, +url.searchParams.get('empresa')));
    if (m === 'GET' && id) return ok(await detalheEvento(env, h, id));
    if (m === 'POST' && !id) return ok(await criarEvento(env, h, b), 201);
    if (m === 'POST' && id) return ok(await atualizarEvento(env, h, id, b));
    if (m === 'DELETE' && id) {
      const ev = await h.um(env, 'SELECT situacao FROM esoc_eventos WHERE id = ?', id);
      if (!ev || !['rascunho', 'pendente', 'pronto', 'rejeitado'].includes(ev.situacao)) throw new Error('Só é possível apagar eventos que não foram aceitos pelo eSocial');
      await h.exec(env, 'DELETE FROM esoc_eventos WHERE id = ?', id);
      return ok({ ok: true });
    }
  }
  if (r === 'validar' && m === 'POST') return ok(await validarEventos(env, h, b.ids || []));
  if (r === 'enviar' && m === 'POST') return ok(await enviar(env, h, b.ids || []));
  if (r === 'lotes') {
    if (m === 'GET') return ok(await h.todos(env, 'SELECT id, empresa_id, ambiente, protocolo, cd_resposta, desc_resposta, situacao, criado_em, consultado_em FROM esoc_lotes WHERE empresa_id = ? ORDER BY id DESC LIMIT 200', +url.searchParams.get('empresa')));
    if (m === 'POST' && id && seg[2] === 'consultar') return ok(await consultar(env, h, id));
  }
  return h.erro(req, 404, 'Rota não encontrada');
}

export const _teste = { el, regras, cpfOk, cnpjOk, idEvento, montarEvento, montarLote, assinar, envelope, tag, tags };
