"""Integração do gerador de certificados com o banco CONSEG (API no Cloudflare).

Fluxo para cada certificado novo:
  1. garantir_turma(...)     cria a turma no banco, se ainda não existir
  2. emitir(...)             cadastra o aluno (dados cifrados no banco), matricula e reserva
                             o número CT-AAAA-NNNN e o código do QR
  3. registrar_assinatura()  depois da assinatura gov.br, grava quem assinou, quando e a via de consulta

O número sai sempre do banco: não existe mais numeração local, para não haver dois números iguais.
"""
import json, os, re, urllib.request, urllib.error

API = os.environ.get('CONSEG_API', 'https://conseg-api.adm-009.workers.dev')
_CH = '/home/claude/banco/segredos/chaves.json'


def _token():
    t = os.environ.get('CONSEG_TOKEN')
    if t: return t
    return json.load(open(_CH))['TOKEN_ADMIN']


def _req(metodo, rota, corpo=None):
    dados = json.dumps(corpo).encode() if corpo is not None else None
    r = urllib.request.Request(API + rota, data=dados, method=metodo,
                               headers={'Authorization': 'Bearer ' + _token(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r, timeout=30) as resp:
            return json.load(resp)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'API {e.code}: {e.read().decode()}') from None


def garantir_turma(codigo, curso, data_inicio, data_fim, periodo_texto, local, cidade_uf, carga_horas=None):
    try:
        return _req('POST', '/api/admin/turmas', dict(codigo=codigo, curso=curso, data_inicio=data_inicio, data_fim=data_fim,
                    periodo_texto=periodo_texto, local=local, cidade_uf=cidade_uf, carga_horas=carga_horas))
    except RuntimeError as e:
        if 'UNIQUE' in str(e): return {'codigo': codigo, 'ja_existia': True}
        raise


def emitir(turma, nome, cpf, emitido_em, frequencia=100, nota=10, email=None, telefone=None, local_emissao='São Mateus/ES'):
    """Devolve {'numero': 'CT-AAAA-NNNN', 'codigo': 'XXXXXX', 'cpf': '***.…'}; repetir a chamada devolve o mesmo número."""
    return _req('POST', '/api/admin/certificados', dict(turma=turma, nome=nome, cpf=re.sub(r'\D', '', cpf), emitido_em=emitido_em,
                frequencia=frequencia, nota=nota, email=email, telefone=telefone, local_emissao=local_emissao))


def registrar_assinatura(numero, assinado_em, via_consulta_drive_id=None, assinado_por='Lucas Moronari de Souza'):
    return _req('PATCH', f'/api/admin/certificados/{numero}', dict(assinado_por=assinado_por, assinado_em=assinado_em,
                assinatura_tipo='gov.br (PAdES)', via_consulta_drive_id=via_consulta_drive_id))


def revogar(numero, motivo):
    return _req('PATCH', f'/api/admin/certificados/{numero}', dict(situacao='revogado', observacao=motivo))


def numerar(d, turma, emitido_em):
    """Substitui registro.numerar(): pega número e código no banco e devolve o dicionário do certificado completo."""
    cpf = d['registro'][1][1]
    r = emitir(turma, d['aluno'], cpf, emitido_em)
    return dict(d, numero=r['numero'], codigo=r['codigo'])
