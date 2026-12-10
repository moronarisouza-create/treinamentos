"""Gera novos_cursos.sql (idempotente, sem ids fixos) e aplica numa cópia local do banco para teste."""
import json, sqlite3, shutil, os
import novos_cursos as N
B = os.path.dirname(os.path.abspath(__file__))
HOJE = '2026-12-10'
def L(v):
    if v is None: return 'NULL'
    if isinstance(v, (int, float)): return repr(v)
    return "'" + str(v).replace("'", "''") + "'"
J = lambda x: json.dumps(x, ensure_ascii=False)
CID = lambda c: f"(SELECT id FROM cursos WHERE codigo={L(c)})"
LEG = [
 ('Portaria', 'Portaria MTP nº 1.690/2022', 'Nova redação da NR-33 – Segurança e saúde nos trabalhos em espaços confinados', '2022-06-15', None, ['nr33sup', 'nr33trab']),
 ('Portaria', 'Portaria MTPS nº 505/2016', 'Última alteração da NR-11 – Transporte, movimentação, armazenagem e manuseio de materiais', '2016-04-29', None, ['nr11']),
 ('Portaria', 'Portaria SEPRT nº 916/2019', 'Redação da NR-12 – Segurança no trabalho em máquinas e equipamentos', '2019-07-30', None, ['nr12']),
 ('Portaria', 'Portaria SEPRT nº 3.733/2020', 'Redação da NR-18 – Segurança e saúde no trabalho na indústria da construção', '2020-02-10', None, ['nr18']),
 ('Portaria', 'Portaria MTE nº 836/2026', 'NR-18: proteção contra queda de materiais e andaime multidirecional', '2026-06-29', '2026-06-29', ['nr18']),
 ('Portaria', 'Portaria SEPRT nº 1.360/2019', 'Redação da NR-20 – Inflamáveis e combustíveis', '2019-12-09', None, ['nr20']),
 ('Portaria', 'Portaria MTE nº 60/2025', 'Altera o Anexo III da NR-20', '2025-01-01', None, ['nr20']),
 ('Portaria', 'Portaria SIT nº 200/2011', 'NR-34 – Condições e meio ambiente de trabalho na indústria da construção, reparação e desmonte naval (trabalho a quente, item 34.5)', '2011-01-20', None, ['nr34']),
 ('Portaria', 'Portaria MTP nº 4.219/2022', 'Alteração da NR-34', '2022-12-20', None, ['nr34']),
 ('Portaria', 'Portaria MTP nº 2.769/2022', 'Redação da NR-23 – Proteção contra incêndios', '2022-09-05', None, ['incendio']),
 ('NR', 'NR-15, Anexo 11', 'Limite de tolerância do H₂S: 8 ppm', '1978-06-08', None, ['h2s']),
 ('Lei', 'Lei nº 9.503/1997', 'Código de Trânsito Brasileiro', '1997-09-23', None, ['direcao']),
 ('Lei', 'Lei nº 12.760/2012', 'Tolerância zero para álcool na direção', '2012-12-20', None, ['direcao']),
 ('Lei', 'Lei nº 8.213/1991, art. 22', 'Comunicação de Acidente de Trabalho (CAT)', '1991-07-24', None, ['acidentes']),
 ('Lei', 'Código Penal, art. 135', 'Omissão de socorro', '1940-12-07', None, ['socorros']),
]
CAT_ANTIGOS = {'nr10': 'nr', 'nr10tel': 'nr', 'nr35': 'nr', 'nr06': 'nr'}

s = ["ALTER TABLE cursos ADD COLUMN categoria TEXT NOT NULL DEFAULT 'nr';"]
for i, c in enumerate(N.ORDEM, 5):
    d = N.CURSOS[c]
    s.append(f"INSERT OR IGNORE INTO cursos(codigo,sigla,titulo,titulo_certificado,norma,segmento,carga_horas,carga_texto,validade_meses,cor,icone,aviso,ordem,categoria) VALUES("
             + ','.join(map(L, [c, d['sigla'], d['titulo'], d['titulo_cert'], d['norma'], 'geral', d['horas'], d['carga'], d['validade'], d['cor'], d['icone'], d.get('aviso'), i, d['categoria']])) + ');')
    for j, (a, b) in enumerate(d['vigencia'], 1):
        s.append(f"INSERT OR IGNORE INTO curso_vigencias(curso_id,ordem,rotulo,texto) VALUES({CID(c)},{j},{L(a)},{L(b)});")
    for j, m in enumerate(d['modulos'], 1):
        s.append(f"INSERT OR IGNORE INTO modulos(curso_id,ordem,titulo,conteudo,pontos_chave) VALUES({CID(c)},{j},{L(m['t'])},{L(J(m['r']))},{L(J(m['k']))});")
        for o, (yt, tit, canal, tipo) in enumerate(m['v'], 1):
            s.append(f"INSERT OR IGNORE INTO videos(youtube_id,titulo,canal,tipo,verificado_em) VALUES({L(yt)},{L(tit)},{L(canal)},{L(tipo)},{L(HOJE)});")
            s.append(f"INSERT OR IGNORE INTO modulo_videos(modulo_id,video_id,ordem) VALUES((SELECT id FROM modulos WHERE curso_id={CID(c)} AND ordem={j}),(SELECT id FROM videos WHERE youtube_id={L(yt)}),{o});")
for tipo, ident, desc, pub, vig, cursos in LEG:
    s.append(f"INSERT OR IGNORE INTO legislacao(tipo,identificacao,descricao,publicacao,vigencia,situacao,conferido_em) VALUES({L(tipo)},{L(ident)},{L(desc)},{L(pub)},{L(vig)},'vigente',{L(HOJE)});")
    for c in cursos:
        s.append(f"INSERT OR IGNORE INTO curso_legislacao VALUES({CID(c)},(SELECT id FROM legislacao WHERE identificacao={L(ident)}));")
s.append(f"UPDATE config SET valor={L(HOJE)} WHERE chave='conteudo_atualizado_em';")
open(os.path.join(B, 'novos_cursos.sql'), 'w', encoding='utf-8').write('\n'.join(s) + '\n')
print(len(s), 'comandos')

# teste local
shutil.copy(os.path.join(B, 'conseg.db'), '/tmp/teste_novos.db')
db = sqlite3.connect('/tmp/teste_novos.db'); db.execute('PRAGMA foreign_keys=ON')
db.executescript(open(os.path.join(B, 'novos_cursos.sql'), encoding='utf-8').read())
db.executescript(open(os.path.join(B, 'novos_cursos.sql'), encoding='utf-8').read().split('\n', 1)[1])  # 2ª vez sem ALTER: idempotente
db.commit()
for r in db.execute('SELECT codigo, modulos, videos FROM v_estatisticas_cursos'): print(r)
print(db.execute('SELECT * FROM v_estatisticas_gerais').fetchone())
