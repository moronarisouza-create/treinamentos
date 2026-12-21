# Modalidade, cargas e projetos pedagógicos (NR-01, Anexo II, item 3.1) dos cursos do site.
# Gera banco/cursos_ead.json, aplicado com POST /api/admin/cursos/:codigo.
# Divisão teoria/prática e prazos: proposta para validação do responsável técnico.
import json, os

RT = 'Lucas Moronari de Souza – Técnico em Segurança do Trabalho (MTE ES/001332.3 · CREA-ES 052884/TD)'

INFRA = ('Plataforma on-line da CONSEG Treinar (treinamentos.consegtreinar.com), com acesso individual por CPF e senha, '
         'registro automático do tempo de estudo por módulo, dos acessos e das avaliações em banco de dados próprio, '
         'canal de dúvidas com o instrutor na área do aluno e atendimento por telefone e WhatsApp (27) 3600-1065, '
         'em dias úteis, das 8h às 18h.')
INFRA_PRAT = INFRA + (' A parte prática é feita presencialmente, na empresa contratante ou em local indicado pela CONSEG, '
                      'com os equipamentos fornecidos para a atividade.')

MATERIAL = ['Textos de cada módulo, organizados pelo conteúdo programático da norma',
            'Pontos-chave de revisão ao fim de cada módulo',
            'Vídeos selecionados de orientação e de análise de acidentes reais',
            'Quadro da legislação vigente, com data de conferência',
            'Todo o material fica disponível ao aluno na plataforma durante o curso (Anexo II, item 4.2)']

INSTR = ['Aulas a distância com tempo mínimo de estudo por módulo, contado com a aula aberta e o aluno ativo',
         'Revisão por pontos-chave e vídeos comentados',
         'Canal de dúvidas com o instrutor em cada módulo, resposta em até 2 dias úteis',
         'Avaliação final on-line com questões sorteadas e embaralhadas']

AVAL_EAD = ('Avaliação final on-line, com login individual, de 10 questões de múltipla escolha sorteadas do banco de questões '
            'do curso, que trazem situações reais de trabalho. Resultado satisfatório com 70% ou mais de acertos; '
            'abaixo disso, o resultado é insatisfatório, o progresso é zerado e o aluno refaz os módulos antes de nova '
            'avaliação. A avaliação só é liberada depois de todos os módulos concluídos com o tempo mínimo.')
AVAL_SEMI = AVAL_EAD + (' Na parte prática presencial, o instrutor avalia a execução de cada atividade prática e registra '
                        'resultado satisfatório ou insatisfatório. O certificado só é emitido com as duas etapas satisfatórias.')

REG = ('A plataforma registra login e saída, abertura de cada curso, tempo de estudo por módulo e por dia, conclusão de '
       'módulos, envio de dúvidas, início e envio de cada avaliação e o resultado. Os registros ficam guardados por, no '
       'mínimo, 2 anos após o vencimento do certificado (Anexo II, item 4.7.1) e podem ser emitidos por aluno para a '
       'Inspeção do Trabalho.')

PRINC_BASE = ['Hierarquia das medidas de prevenção da NR-01: eliminar o perigo, proteção coletiva, medidas administrativas e EPI',
              'Direito de recusa diante de risco grave e iminente (NR-01, item 1.4.3)',
              'Responsabilidades do empregador e do trabalhador']

PRAT_PEDAG = {
 'h2s': 'porque o uso do detector e a vedação da proteção respiratória só se aprendem com o equipamento em mãos.',
 'incendio': 'porque o uso do extintor só se aprende com fogo controlado e o equipamento real.',
 'socorros': 'porque a reanimação cardiopulmonar e as imobilizações só se aprendem praticando em manequim.',
}
# tempo mínimo por módulo definido pelo responsável técnico em 21/12/2026; a avaliação exige ainda a carga EAD total
MIN_MOD = {'nr06': 4, 'acidentes': 4, 'direcao': 6, 'nr10': 12, 'nr10tel': 11, 'nr33sup': 12, 'nr33trab': 8,
           'nr11': 8, 'nr12': 5, 'nr20': 5, 'nr34': 4, 'h2s': 4, 'incendio': 5, 'socorros': 5}
VALIDACAO = {'projeto_validado_em': '2026-12-21',
             'projeto_validado_por': 'Lucas Moronari de Souza – responsável técnico (MTE ES/001332.3 · CREA-ES 052884/TD)'}

def est(mod, extra='', k=None):
    if k in PRAT_PEDAG:
        return ('Curso semipresencial. A parte teórica é feita a distância, na plataforma, com tempo mínimo de estudo por módulo '
                'e avaliação on-line. A parte prática é presencial, com instrutor, ' + PRAT_PEDAG[k])
    if mod == 'ead':
        return ('Curso 100% a distância. O aluno estuda os módulos na ordem do conteúdo programático, com tempo mínimo de '
                'estudo em cada um, e tira dúvidas com o instrutor pelo canal da plataforma. ' + extra).strip()
    return ('Curso semipresencial. A parte teórica é feita a distância, na plataforma, com tempo mínimo de estudo por módulo '
            'e avaliação on-line. A parte prática é presencial, com instrutor, porque o item 1.7.9.1 da NR-01 só admite '
            'prática a distância quando a norma específica permite. ' + extra).strip()

C = {
 'nr06': dict(mod='ead', ead=4, prat=0, prazo=30,
   obj='Capacitar o trabalhador a selecionar, usar, guardar, higienizar e conservar corretamente os Equipamentos de Proteção Individual, e a conhecer as obrigações do empregador e do trabalhador previstas na NR-06.',
   pub='Trabalhadores que usam EPI em suas atividades, encarregados e responsáveis pela entrega e controle de EPI.',
   princ=PRINC_BASE + ['O EPI como medida complementar ou de emergência, depois das proteções coletivas', 'Certificado de Aprovação (CA) e validade do EPI'],
   prat_txt=[], extra='Se a empresa usa proteção respiratória, recomenda-se completar com ajuste presencial do respirador.'),
 'acidentes': dict(mod='ead', ead=4, prat=0, prazo=30,
   obj='Capacitar os participantes a analisar e investigar acidentes e incidentes de trabalho, identificar suas causas e propor medidas de prevenção, em atendimento à NR-01 e à comunicação de acidentes prevista na Lei nº 8.213/1991.',
   pub='Membros da CIPA, encarregados, supervisores, técnicos e profissionais que participam da investigação de acidentes.',
   princ=PRINC_BASE + ['Acidentes têm múltiplas causas: a análise busca as falhas do sistema, não culpados', 'Uso dos resultados da análise para revisar o PGR'],
   prat_txt=[]),
 'direcao': dict(mod='ead', ead=8, prat=0, prazo=30,
   obj='Desenvolver no condutor comportamentos de direção defensiva que reduzam o risco de acidentes de trânsito no trabalho e no trajeto, conforme o Código de Trânsito Brasileiro.',
   pub='Trabalhadores que conduzem veículos a serviço da empresa.', pre='Carteira Nacional de Habilitação, quando o aluno conduz veículo.',
   princ=['Acidente de trânsito a serviço é acidente de trabalho', 'Elementos da direção defensiva: conhecimento, atenção, previsão, decisão e habilidade', 'Tolerância zero para álcool na direção'],
   prat_txt=[]),
 'nr10': dict(mod='semipresencial', ead=32, prat=8, prazo=60,
   obj='Capacitar os trabalhadores que interagem com instalações elétricas e serviços com eletricidade a reconhecer os riscos elétricos e adotar as medidas de controle, conforme o curso básico do Anexo III da NR-10.',
   pub='Trabalhadores autorizados a intervir em instalações elétricas energizadas ou desenergizadas, em baixa tensão.', pre='Qualificação, habilitação ou capacitação para a atividade, conforme os itens 10.8.1 a 10.8.3 da NR-10.',
   princ=PRINC_BASE + ['Desenergização como prioridade e o trabalho energizado como exceção', 'Bloqueio, etiquetagem e teste de ausência de tensão', 'Prontuário e procedimentos de trabalho'],
   prat_txt=['Seleção, inspeção e uso de EPI e EPC para eletricidade', 'Desenergização: seccionamento, bloqueio, etiquetagem e teste de ausência de tensão', 'Aterramento temporário', 'Primeiros socorros: resgate de vítima de choque elétrico e RCP', 'Princípio de incêndio em instalações elétricas'],
   extra='A partir de 01/06/2027, a nova NR-10 (Portaria MTE nº 737/2026, item 10.9.13) passa a exigir expressamente a prática presencial; este curso já segue esse formato.'),
 'nr10tel': dict(mod='semipresencial', ead=32, prat=8, prazo=60,
   obj='Capacitar os trabalhadores de provedores de internet que atuam em postes compartilhados com a rede de energia a reconhecer os riscos elétricos e adotar as medidas de controle, conforme o curso básico da NR-10 e as regras de compartilhamento de infraestrutura.',
   pub='Instaladores, técnicos e encarregados de redes de fibra óptica em postes da distribuidora de energia.', pre='Qualificação ou capacitação para a atividade, conforme a NR-10.',
   princ=PRINC_BASE + ['Distâncias de segurança da rede de energia', 'Seguir o projeto aprovado pela distribuidora', 'Trabalho em altura associado ao risco elétrico'],
   prat_txt=['Inspeção e uso de EPI e EPC para eletricidade', 'Verificação de ausência de tensão e distâncias de segurança no poste', 'Procedimento de acesso e posicionamento no poste', 'Resgate de vítima e primeiros socorros'],
   extra='A partir de 01/06/2027, a nova NR-10 (Portaria MTE nº 737/2026, item 10.9.13) passa a exigir expressamente a prática presencial; este curso já segue esse formato. O trabalho em altura exige também o treinamento presencial da NR-35.'),
 'nr33sup': dict(mod='semipresencial', ead=32, prat=8, prazo=60,
   obj='Capacitar o supervisor de entrada a planejar, autorizar e acompanhar trabalhos em espaços confinados, emitir a Permissão de Entrada e Trabalho e coordenar o resgate, conforme a NR-33.',
   pub='Trabalhadores designados como supervisores de entrada em espaços confinados.',
   princ=PRINC_BASE + ['Identificação e sinalização de espaços confinados', 'Avaliação atmosférica antes e durante a entrada', 'Nenhuma entrada sem PET e sem plano de resgate'],
   prat_txt=['Calibração e uso do detector multigás', 'Emissão e encerramento da PET', 'Ventilação do espaço confinado', 'Uso de equipamentos de resgate e simulado de resgate']),
 'nr33trab': dict(mod='semipresencial', ead=8, prat=8, prazo=30,
   obj='Capacitar trabalhadores autorizados e vigias a entrar e acompanhar trabalhos em espaços confinados com segurança, conforme a NR-33.',
   pub='Trabalhadores autorizados a entrar em espaços confinados e vigias.',
   princ=PRINC_BASE + ['Identificação de espaços confinados', 'Funções do vigia e do trabalhador autorizado', 'Nenhuma entrada sem PET'],
   prat_txt=['Uso do detector de gases', 'Uso de EPI e de proteção respiratória', 'Comunicação entre vigia e trabalhador', 'Simulado de emergência e resgate']),
 'nr11': dict(mod='semipresencial', ead=4, prat=4, prazo=30,
   obj='Capacitar os operadores de máquinas pesadas de transporte e movimentação de materiais a operar com segurança, conforme a NR-11 e a NR-12.',
   pub='Operadores de máquinas pesadas de movimentação de materiais.', pre='Habilitação exigida pela legislação de trânsito quando a máquina circula em via pública.',
   princ=PRINC_BASE + ['Inspeção antes do uso', 'Capacidade de carga e estabilidade', 'Circulação de pessoas na área de operação'],
   prat_txt=['Inspeção pré-uso da máquina', 'Operação supervisionada na própria máquina', 'Manobras e movimentação de carga', 'Estacionamento e desligamento seguros']),
 'nr12': dict(mod='semipresencial', ead=8, prat=8, prazo=30,
   obj='Capacitar os trabalhadores que operam, inspecionam ou fazem manutenção de máquinas e equipamentos a reconhecer os perigos e usar as proteções, conforme a NR-12 e seu Anexo II.',
   pub='Operadores e mantenedores de máquinas e equipamentos.',
   princ=PRINC_BASE + ['Proteções fixas e móveis e dispositivos de segurança', 'Bloqueio de energias antes de qualquer intervenção', 'Proibição de burlar dispositivos de segurança'],
   prat_txt=['Etapa prática supervisionada e documentada na máquina que será operada (NR-12, Anexo II, item 1.1.1)', 'Teste dos dispositivos de parada de emergência e das proteções', 'Bloqueio e etiquetagem de energias']),
 'nr20': dict(mod='semipresencial', ead=12, prat=4, prazo=60,
   obj='Capacitar os trabalhadores de instalações classe II a operar com segurança e agir em emergências com inflamáveis e combustíveis, conforme o curso intermediário da NR-20.',
   pub='Trabalhadores que fazem atividades de operação ou manutenção em instalações classe II.',
   princ=PRINC_BASE + ['Prevenção de vazamentos, incêndios e explosões', 'Controle de fontes de ignição', 'Plano de resposta a emergências'],
   prat_txt=['Uso de extintores e combate a princípio de incêndio com inflamáveis', 'Contenção de vazamento', 'Simulado de resposta a emergência da instalação']),
 'nr34': dict(mod='semipresencial', ead=4, prat=4, prazo=30,
   obj='Capacitar os trabalhadores a executar trabalhos a quente com segurança, controlando as fontes de ignição e o risco de incêndio, conforme a NR-34.',
   pub='Soldadores, maçariqueiros, observadores e demais trabalhadores envolvidos em trabalhos a quente.',
   princ=PRINC_BASE + ['Permissão de trabalho a quente', 'Inspeção da área e afastamento de materiais combustíveis', 'Vigilância durante e depois do serviço'],
   prat_txt=['Inspeção do local e liberação da permissão de trabalho', 'Uso de extintor', 'Inspeção de mangueiras, válvulas e cilindros']),
 'h2s': dict(mod='semipresencial', ead=6, prat=2, prazo=30,
   obj='Capacitar os trabalhadores expostos ao gás sulfídrico (H₂S) a reconhecer o risco, usar a detecção e a proteção respiratória e agir em emergência.',
   pub='Trabalhadores de áreas com possível presença de H₂S, como saneamento, petróleo e gás e indústria.',
   princ=PRINC_BASE + ['O H₂S anestesia o olfato: não confiar no cheiro', 'Limites de exposição e alarmes do detector', 'Fuga contra o vento e resgate só com proteção respiratória'],
   prat_txt=['Uso e teste do detector de H₂S', 'Colocação e teste de vedação da proteção respiratória', 'Simulado de fuga e de resgate']),
 'incendio': dict(mod='semipresencial', ead=2, prat=2, prazo=30,
   obj='Capacitar os trabalhadores a prevenir incêndios e a combater princípios de incêndio com os equipamentos disponíveis, conforme a NR-23 e as normas do Corpo de Bombeiros Militar do Espírito Santo.',
   pub='Todos os trabalhadores. Não substitui a formação de brigadista prevista na norma técnica estadual.',
   princ=['Prevenção de incêndios e plano de abandono', 'Classes de incêndio e agente extintor correto', 'Acionamento do Corpo de Bombeiros (193)'],
   prat_txt=['Inspeção de extintores', 'Combate a princípio de incêndio com extintor', 'Rota de fuga e abandono']),
 'socorros': dict(mod='semipresencial', ead=2, prat=2, prazo=30,
   obj='Capacitar os trabalhadores a prestar os primeiros socorros até a chegada do atendimento especializado, conforme as orientações do SAMU 192 e do Ministério da Saúde.',
   pub='Todos os trabalhadores, em especial os responsáveis pelo material de primeiros socorros (NR-07).',
   princ=['Segurança da cena antes de tudo', 'Acionar o SAMU 192 cedo', 'Não agravar a vítima'],
   prat_txt=['Reanimação cardiopulmonar (RCP) em manequim', 'Desobstrução de vias aéreas', 'Controle de hemorragias e imobilizações']),
}

def projeto(k, d):
    mod = d['mod']
    p = {
      'objetivo_geral': d['obj'],
      'principios': d['princ'],
      'estrategia': est(mod, d.get('extra', ''), k),
      'atividades_praticas': d['prat_txt'],
      'responsavel_tecnico': RT,
      'infraestrutura': INFRA_PRAT if mod == 'semipresencial' else INFRA,
      'publico_alvo': d['pub'],
      'pre_requisitos': d.get('pre', 'Ensino fundamental e noções básicas de uso de computador ou celular com internet.'),
      'material_didatico': MATERIAL,
      'instrumentos': INSTR,
      'avaliacao': AVAL_SEMI if mod == 'semipresencial' else AVAL_EAD,
      'registros': REG,
    }
    return p

saida = {}
for k, d in C.items():
    saida[k] = {'modalidade': d['mod'], 'carga_ead_horas': d['ead'], 'carga_pratica_horas': d['prat'], 'prazo_dias': d['prazo'],
                'dedicacao_diaria_min': 60, 'max_horas_dia': 8, 'projeto': projeto(k, d), 'projeto_versao': '1 – dez/2026',
                'minutos_por_modulo': MIN_MOD[k], **VALIDACAO}
for k in ('nr35', 'nr18'):
    saida[k] = {'modalidade': 'presencial', 'carga_ead_horas': 0, 'carga_pratica_horas': None, 'prazo_dias': None, 'dedicacao_diaria_min': None}
saida['nr35']['aviso'] = ('Treinamento 100% presencial, como exige o item 35.4.5 da NR-35 (Portaria MTE nº 1.259/2026). O conteúdo desta '
                          'página é material de estudo e não substitui a aula presencial nem a prática supervisionada. Quem fez o curso a '
                          'distância tem até 16/07/2027 para refazer ou completar presencialmente.')
saida['nr18']['aviso'] = ('O treinamento básico da NR-18 é presencial (item 18.14.3). O conteúdo desta página é material de estudo e não '
                          'substitui a aula.')
json.dump(saida, open(os.path.join(os.path.dirname(__file__), 'cursos_ead.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(saida), 'cursos')
