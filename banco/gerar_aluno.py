"""Gera aluno.sql: migração da área do aluno (contas, provas abertas, resultado das tentativas)
e carga das avaliações e questões. Idempotente depois da primeira execução (os ALTER ficam no início)."""
import json, os, random
from questoes import Q
B = os.path.dirname(os.path.abspath(__file__))
L = lambda v: 'NULL' if v is None else (repr(v) if isinstance(v, (int, float)) else "'" + str(v).replace("'", "''") + "'")
CID = lambda c: f"(SELECT id FROM cursos WHERE codigo={L(c)})"
AID = lambda c: f"(SELECT id FROM avaliacoes WHERE curso_id={CID(c)} AND tipo='teorica')"

MIGRA = [
 "ALTER TABLE usuarios ADD COLUMN codigo_hash TEXT;",
 "ALTER TABLE usuarios ADD COLUMN codigo_expira_em TEXT;",
 "ALTER TABLE usuarios ADD COLUMN falhas INTEGER NOT NULL DEFAULT 0;",
 "ALTER TABLE usuarios ADD COLUMN bloqueado_ate TEXT;",
 "ALTER TABLE tentativas ADD COLUMN acertos INTEGER;",
 "ALTER TABLE tentativas ADD COLUMN total INTEGER;",
 "ALTER TABLE tentativas ADD COLUMN percentual REAL;",
 "ALTER TABLE tentativas ADD COLUMN aprovado INTEGER;",
]
s = [
 "CREATE TABLE IF NOT EXISTS provas_abertas (id INTEGER PRIMARY KEY, uid TEXT NOT NULL UNIQUE, matricula_id INTEGER NOT NULL REFERENCES matriculas(id) ON DELETE CASCADE, avaliacao_id INTEGER NOT NULL REFERENCES avaliacoes(id), questoes TEXT NOT NULL, criada_em TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')), expira_em TEXT NOT NULL);",
 "CREATE INDEX IF NOT EXISTS ix_tentativas_matricula ON tentativas(matricula_id);",
 "CREATE INDEX IF NOT EXISTS ix_sessoes_usuario ON sessoes(usuario_id);",
 "INSERT OR IGNORE INTO config(chave, valor) VALUES('prova_questoes', '10'), ('prova_minimo_pct', '70');",
]
rnd = random.Random(2026)
for c, qs in Q.items():
    s.append(f"INSERT INTO avaliacoes(curso_id, titulo, tipo, nota_minima) SELECT {CID(c)}, 'Avaliação final', 'teorica', 7 "
             f"WHERE NOT EXISTS (SELECT 1 FROM avaliacoes WHERE curso_id={CID(c)} AND tipo='teorica');")
    for i, (mod, enun, alts, expl) in enumerate(qs, 1):
        ordem = list(range(4)); rnd.shuffle(ordem)
        alts2 = [alts[j] for j in ordem]; correta = ordem.index(0)
        s.append(f"INSERT INTO questoes(avaliacao_id, modulo_id, ordem, enunciado, alternativas, correta, explicacao) "
                 f"SELECT {AID(c)}, (SELECT id FROM modulos WHERE curso_id={CID(c)} AND ordem={mod}), {i}, {L(enun)}, {L(json.dumps(alts2, ensure_ascii=False))}, {correta}, {L(expl)} "
                 f"WHERE NOT EXISTS (SELECT 1 FROM questoes WHERE avaliacao_id={AID(c)} AND ordem={i});")
open(os.path.join(B, 'aluno.sql'), 'w', encoding='utf-8').write('\n'.join(MIGRA + s) + '\n')
print(len(MIGRA) + len(s), 'comandos')
