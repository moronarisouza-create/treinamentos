-- =====================================================================
-- CONSEG Treinar – Banco de dados (SQLite / Cloudflare D1)
-- Versão do esquema: 1
--
-- Convenções
--   * id INTEGER PRIMARY KEY  → chave interna
--   * uid TEXT                → identificador público (não sequencial), usado em URLs
--   * *_cif                   → dado pessoal cifrado com AES-256-GCM  ("v1:" + base64(iv|cifra|tag))
--   * *_hmac                  → HMAC-SHA256 do dado normalizado, para busca e para evitar duplicidade
--   * *_masc                  → versão mascarada para exibição pública (ex.: ***.872.877-**)
--   * datas em texto ISO 8601 (AAAA-MM-DD ou AAAA-MM-DDTHH:MM:SS-03:00)
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. ORGANIZAÇÃO E PESSOAS DA EQUIPE
-- ---------------------------------------------------------------------
CREATE TABLE organizacao (
  id            INTEGER PRIMARY KEY,
  razao_social  TEXT NOT NULL,
  nome_fantasia TEXT NOT NULL,
  cnpj          TEXT NOT NULL UNIQUE,
  endereco      TEXT,
  telefones     TEXT,
  email         TEXT,
  site          TEXT,
  logo_url      TEXT
);

CREATE TABLE instrutores (
  id           INTEGER PRIMARY KEY,
  uid          TEXT NOT NULL UNIQUE,
  nome         TEXT NOT NULL,
  formacao     TEXT NOT NULL,              -- ex.: Técnico em Segurança do Trabalho
  registros    TEXT NOT NULL DEFAULT '[]', -- JSON: ["MTE ES/001332.3","CREA-ES 052884/TD"]
  funcao       TEXT,                       -- ex.: Responsável Técnico / Instrutor
  foto_url     TEXT,
  principal    INTEGER NOT NULL DEFAULT 0 CHECK (principal IN (0,1)),
  ativo        INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0,1)),
  organizacao_id INTEGER NOT NULL REFERENCES organizacao(id)
);

-- Empresas que contratam treinamentos para seus empregados (B2B)
CREATE TABLE empresas_clientes (
  id            INTEGER PRIMARY KEY,
  uid           TEXT NOT NULL UNIQUE,
  razao_social  TEXT NOT NULL,
  cnpj          TEXT UNIQUE,
  segmento      TEXT,                      -- ex.: provedor de internet, construção
  cidade_uf     TEXT,
  contato_cif   TEXT,                      -- nome/telefone/e-mail do contato (cifrado)
  criado_em     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);

-- ---------------------------------------------------------------------
-- 2. CATÁLOGO DE CURSOS E CONTEÚDO (público)
-- ---------------------------------------------------------------------
CREATE TABLE cursos (
  id              INTEGER PRIMARY KEY,
  codigo          TEXT NOT NULL UNIQUE,    -- nr10, nr10tel, nr35, nr06 (usado nas URLs do site)
  sigla           TEXT NOT NULL,           -- NR 10
  titulo          TEXT NOT NULL,
  titulo_certificado TEXT,                 -- nome que sai no certificado
  norma           TEXT,                    -- NR-10
  segmento        TEXT,                    -- geral | provedores de fibra óptica
  carga_horas     REAL NOT NULL,
  carga_texto     TEXT NOT NULL,           -- "40 horas · curso básico"
  validade_meses  INTEGER,                 -- 24
  modalidade      TEXT NOT NULL DEFAULT 'presencial',
  cor             TEXT,
  icone           TEXT,
  aviso           TEXT,                    -- aviso de mudança de legislação
  ordem           INTEGER NOT NULL DEFAULT 0,
  publicado       INTEGER NOT NULL DEFAULT 1 CHECK (publicado IN (0,1)),
  atualizado_em   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);

CREATE TABLE curso_vigencias (            -- quadros "legislação vigente" do módulo 1
  id        INTEGER PRIMARY KEY,
  curso_id  INTEGER NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
  ordem     INTEGER NOT NULL,
  rotulo    TEXT NOT NULL,
  texto     TEXT NOT NULL,
  UNIQUE (curso_id, ordem)
);

CREATE TABLE modulos (
  id            INTEGER PRIMARY KEY,
  curso_id      INTEGER NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
  ordem         INTEGER NOT NULL,
  titulo        TEXT NOT NULL,
  conteudo      TEXT NOT NULL DEFAULT '[]', -- JSON: parágrafos (HTML simples)
  pontos_chave  TEXT NOT NULL DEFAULT '[]', -- JSON: lista de pontos-chave
  UNIQUE (curso_id, ordem)
);

CREATE TABLE videos (
  id          INTEGER PRIMARY KEY,
  youtube_id  TEXT NOT NULL UNIQUE,
  titulo      TEXT NOT NULL,
  canal       TEXT NOT NULL,
  tipo        TEXT NOT NULL CHECK (tipo IN ('acidente','orientação')),
  verificado_em TEXT                       -- última vez que o vídeo foi conferido como incorporável
);

CREATE TABLE modulo_videos (
  modulo_id  INTEGER NOT NULL REFERENCES modulos(id) ON DELETE CASCADE,
  video_id   INTEGER NOT NULL REFERENCES videos(id),
  ordem      INTEGER NOT NULL,
  PRIMARY KEY (modulo_id, video_id)
);

CREATE TABLE legislacao (
  id           INTEGER PRIMARY KEY,
  tipo         TEXT NOT NULL,             -- NR | Portaria | Lei | Resolução | Norma técnica
  identificacao TEXT NOT NULL UNIQUE,     -- "Portaria MTE nº 737/2026"
  descricao    TEXT NOT NULL,
  publicacao   TEXT,                      -- data de publicação (ISO)
  vigencia     TEXT,                      -- início de vigência (ISO)
  situacao     TEXT NOT NULL DEFAULT 'vigente' CHECK (situacao IN ('vigente','publicada – vigência futura','revogada')),
  conferido_em TEXT NOT NULL
);

CREATE TABLE curso_legislacao (
  curso_id      INTEGER NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
  legislacao_id INTEGER NOT NULL REFERENCES legislacao(id),
  PRIMARY KEY (curso_id, legislacao_id)
);

-- ---------------------------------------------------------------------
-- 3. ALUNOS E ACESSO (dados pessoais cifrados – LGPD)
-- ---------------------------------------------------------------------
CREATE TABLE alunos (
  id              INTEGER PRIMARY KEY,
  uid             TEXT NOT NULL UNIQUE,
  nome_cif        TEXT NOT NULL,
  cpf_cif         TEXT NOT NULL,
  cpf_hmac        TEXT NOT NULL UNIQUE,     -- impede aluno duplicado sem expor o CPF
  cpf_masc        TEXT NOT NULL,
  email_cif       TEXT,
  email_hmac      TEXT UNIQUE,
  telefone_cif    TEXT,
  nascimento_cif  TEXT,
  empresa_cliente_id INTEGER REFERENCES empresas_clientes(id),
  consentimento_lgpd_em TEXT,               -- quando o aluno autorizou o tratamento dos dados
  criado_em       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);

-- Preparado para a futura área do aluno (login). Senha guardada só como hash PBKDF2.
CREATE TABLE usuarios (
  id            INTEGER PRIMARY KEY,
  uid           TEXT NOT NULL UNIQUE,
  papel         TEXT NOT NULL CHECK (papel IN ('admin','instrutor','aluno')),
  aluno_id      INTEGER UNIQUE REFERENCES alunos(id),
  instrutor_id  INTEGER UNIQUE REFERENCES instrutores(id),
  login_hmac    TEXT NOT NULL UNIQUE,      -- HMAC do e-mail ou CPF usado no login
  senha_hash    TEXT,                      -- pbkdf2-sha256$iteracoes$sal$hash
  ativo         INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0,1)),
  criado_em     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
  ultimo_acesso TEXT
);

CREATE TABLE sessoes (
  id          INTEGER PRIMARY KEY,
  usuario_id  INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  token_hash  TEXT NOT NULL UNIQUE,
  expira_em   TEXT NOT NULL,
  criado_em   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);

-- ---------------------------------------------------------------------
-- 4. OFERTA: TURMAS, MATRÍCULAS, PRESENÇA, AVALIAÇÃO, PROGRESSO
-- ---------------------------------------------------------------------
CREATE TABLE turmas (
  id                 INTEGER PRIMARY KEY,
  uid                TEXT NOT NULL UNIQUE,
  codigo             TEXT NOT NULL UNIQUE,  -- ex.: NR10-2026-11-NV
  curso_id           INTEGER NOT NULL REFERENCES cursos(id),
  empresa_cliente_id INTEGER REFERENCES empresas_clientes(id),
  data_inicio        TEXT NOT NULL,
  data_fim           TEXT NOT NULL,
  periodo_texto      TEXT NOT NULL,         -- como sai no certificado: "30/11/2026 a 04/12/2026"
  local              TEXT NOT NULL,
  cidade_uf          TEXT NOT NULL,
  carga_horas        REAL NOT NULL,
  status             TEXT NOT NULL DEFAULT 'concluida' CHECK (status IN ('planejada','em andamento','concluida','cancelada'))
);

CREATE TABLE turma_instrutores (
  turma_id     INTEGER NOT NULL REFERENCES turmas(id) ON DELETE CASCADE,
  instrutor_id INTEGER NOT NULL REFERENCES instrutores(id),
  papel        TEXT NOT NULL,              -- Responsável Técnico / Instrutor / Técnico Instrutor
  PRIMARY KEY (turma_id, instrutor_id)
);

CREATE TABLE matriculas (
  id             INTEGER PRIMARY KEY,
  uid            TEXT NOT NULL UNIQUE,
  aluno_id       INTEGER NOT NULL REFERENCES alunos(id),
  turma_id       INTEGER NOT NULL REFERENCES turmas(id),
  status         TEXT NOT NULL DEFAULT 'inscrito' CHECK (status IN ('inscrito','cursando','aprovado','reprovado','cancelado')),
  frequencia_pct REAL CHECK (frequencia_pct BETWEEN 0 AND 100),
  nota_final     REAL CHECK (nota_final BETWEEN 0 AND 10),
  concluida_em   TEXT,
  criado_em      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
  UNIQUE (aluno_id, turma_id)
);

CREATE TABLE presencas (
  id           INTEGER PRIMARY KEY,
  matricula_id INTEGER NOT NULL REFERENCES matriculas(id) ON DELETE CASCADE,
  data         TEXT NOT NULL,
  horas        REAL NOT NULL,
  presente     INTEGER NOT NULL CHECK (presente IN (0,1)),
  UNIQUE (matricula_id, data)
);

CREATE TABLE avaliacoes (
  id          INTEGER PRIMARY KEY,
  curso_id    INTEGER NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
  titulo      TEXT NOT NULL,
  tipo        TEXT NOT NULL CHECK (tipo IN ('teorica','pratica')),
  nota_minima REAL NOT NULL DEFAULT 7
);

CREATE TABLE questoes (
  id           INTEGER PRIMARY KEY,
  avaliacao_id INTEGER NOT NULL REFERENCES avaliacoes(id) ON DELETE CASCADE,
  modulo_id    INTEGER REFERENCES modulos(id),
  ordem        INTEGER NOT NULL,
  enunciado    TEXT NOT NULL,
  alternativas TEXT NOT NULL,              -- JSON
  correta      INTEGER NOT NULL,
  explicacao   TEXT
);

CREATE TABLE tentativas (
  id           INTEGER PRIMARY KEY,
  matricula_id INTEGER NOT NULL REFERENCES matriculas(id) ON DELETE CASCADE,
  avaliacao_id INTEGER NOT NULL REFERENCES avaliacoes(id),
  respostas    TEXT,                       -- JSON
  nota         REAL NOT NULL,
  realizada_em TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);

CREATE TABLE progresso_modulos (           -- substituirá o "marcar como estudado" do navegador
  aluno_id     INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  modulo_id    INTEGER NOT NULL REFERENCES modulos(id) ON DELETE CASCADE,
  concluido_em TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
  PRIMARY KEY (aluno_id, modulo_id)
);

-- ---------------------------------------------------------------------
-- 5. CERTIFICADOS
-- ---------------------------------------------------------------------
CREATE TABLE certificados (
  id                 INTEGER PRIMARY KEY,
  numero             TEXT UNIQUE,           -- CT-AAAA-NNNN (NULL nos emitidos antes da numeração)
  codigo             TEXT,                  -- código de verificação de 6 caracteres (QR)
  matricula_id       INTEGER NOT NULL UNIQUE REFERENCES matriculas(id),
  emitido_em         TEXT NOT NULL,         -- data de emissão (ISO)
  local_emissao      TEXT,
  validade_meses     INTEGER,
  valido_ate         TEXT,                  -- calculado a partir da realização
  situacao           TEXT NOT NULL DEFAULT 'valido' CHECK (situacao IN ('valido','vencido','revogado')),
  assinado_por       TEXT,
  assinado_em        TEXT,
  assinatura_tipo    TEXT,                  -- ex.: gov.br (PAdES)
  via_consulta_drive_id TEXT,               -- imagem com CPF mascarado mostrada na validação
  observacao         TEXT,
  CHECK ((numero IS NULL AND codigo IS NULL) OR (numero IS NOT NULL AND codigo IS NOT NULL))
);

-- ---------------------------------------------------------------------
-- 6. CONTROLE
-- ---------------------------------------------------------------------
CREATE TABLE auditoria (
  id          INTEGER PRIMARY KEY,
  quando      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
  ator        TEXT NOT NULL,              -- admin | sistema | usuario:<uid>
  acao        TEXT NOT NULL,              -- criar | alterar | revogar | consultar_dado_pessoal | importar
  tabela      TEXT NOT NULL,
  registro_id INTEGER,
  detalhe     TEXT
);

CREATE TABLE config (
  chave TEXT PRIMARY KEY,
  valor TEXT NOT NULL
);

-- ---------------------------------------------------------------------
-- 7. ÍNDICES
-- ---------------------------------------------------------------------
CREATE INDEX ix_modulos_curso        ON modulos(curso_id, ordem);
CREATE INDEX ix_modulo_videos_mod    ON modulo_videos(modulo_id, ordem);
CREATE INDEX ix_turmas_curso         ON turmas(curso_id);
CREATE INDEX ix_matriculas_turma     ON matriculas(turma_id);
CREATE INDEX ix_matriculas_aluno     ON matriculas(aluno_id);
CREATE INDEX ix_certificados_codigo  ON certificados(numero, codigo);
CREATE INDEX ix_auditoria_quando     ON auditoria(quando);

-- ---------------------------------------------------------------------
-- 8. VISÕES (somente dados que podem ser públicos)
-- ---------------------------------------------------------------------
CREATE VIEW v_estatisticas_cursos AS
SELECT c.id AS curso_id, c.codigo, c.sigla,
       (SELECT COUNT(*) FROM modulos m WHERE m.curso_id = c.id)                                  AS modulos,
       (SELECT COUNT(*) FROM modulo_videos mv JOIN modulos m ON m.id = mv.modulo_id WHERE m.curso_id = c.id) AS videos,
       (SELECT COUNT(*) FROM turmas t WHERE t.curso_id = c.id AND t.status <> 'cancelada')        AS turmas,
       (SELECT COUNT(DISTINCT ma.aluno_id) FROM matriculas ma JOIN turmas t ON t.id = ma.turma_id
          WHERE t.curso_id = c.id AND ma.status <> 'cancelado')                                  AS alunos,
       (SELECT COUNT(*) FROM certificados ce JOIN matriculas ma ON ma.id = ce.matricula_id
          JOIN turmas t ON t.id = ma.turma_id WHERE t.curso_id = c.id AND ce.situacao = 'valido') AS certificados_validos
FROM cursos c;

CREATE VIEW v_estatisticas_gerais AS
SELECT (SELECT COUNT(*) FROM alunos)                                   AS alunos,
       (SELECT COUNT(*) FROM turmas WHERE status <> 'cancelada')       AS turmas,
       (SELECT COUNT(*) FROM certificados)                             AS certificados_emitidos,
       (SELECT COUNT(*) FROM certificados WHERE situacao = 'valido')   AS certificados_validos,
       (SELECT COALESCE(SUM(t.carga_horas),0) FROM matriculas ma JOIN turmas t ON t.id = ma.turma_id
          WHERE ma.status = 'aprovado')                                AS horas_de_treinamento,
       (SELECT COUNT(*) FROM cursos WHERE publicado = 1)               AS cursos_publicados;

-- Base da validação pública. O nome continua cifrado: a API decifra só o certificado consultado.
CREATE VIEW v_validacao AS
SELECT ce.numero, ce.codigo, ce.situacao, ce.emitido_em, ce.valido_ate, ce.validade_meses,
       ce.assinado_por, ce.assinado_em, ce.assinatura_tipo, ce.via_consulta_drive_id,
       a.nome_cif, a.cpf_masc,
       COALESCE(c.titulo_certificado, c.sigla || ' – ' || c.titulo) AS curso,
       t.carga_horas, t.periodo_texto, t.local, t.cidade_uf
FROM certificados ce
JOIN matriculas ma ON ma.id = ce.matricula_id
JOIN alunos a      ON a.id  = ma.aluno_id
JOIN turmas t      ON t.id  = ma.turma_id
JOIN cursos c      ON c.id  = t.curso_id;
