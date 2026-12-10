/* =====================================================================
   CONSEG Treinamentos e Consultoria — conteúdo dos treinamentos
   Elaboração: Lucas Moronari de Souza — Técnico em Segurança do Trabalho
   MTE ES/001332.3 · CREA-ES 052884/TD
   Legislação conferida em: dezembro/2026
   ===================================================================== */
const ATUALIZADO = 'dezembro de 2026';

const AUTOR = {
  nome: 'Lucas Moronari de Souza',
  cargo: 'Técnico em Segurança do Trabalho',
  registros: ['MTE ES/001332.3', 'CREA-ES 052884/TD'],
  funcao: 'Responsável Técnico, elaboração do conteúdo e instrutor',
  empresa: 'CONSEG Treinamentos e Consultoria',
  cnpj: '48.743.754/0001-68',
  endereco: 'Rua Sergipe, 56 – Sernamby · São Mateus/ES',
  fones: '(27) 3600-1065 · (27) 99801-4161'
};

/* v = vídeo: [id do YouTube, título, canal, tipo]  tipo: 'acidente' | 'orientação' */
/* Cópia de segurança gerada a partir do banco CONSEG (10/12/2026). O site lê o banco pela API e só usa este arquivo se a API não responder. */
const CURSOS = {
 "nr10": {
  "categoria": "nr",
  "sigla": "NR 10",
  "titulo": "Segurança em Instalações e Serviços em Eletricidade",
  "carga": "40 horas · curso básico",
  "cor": "#F5A524",
  "icone": "⚡",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-10 com redação da Portaria MTE nº 598/2004 e alterações (Portaria MTPS nº 508/2016)."
   ],
   [
    "Nova NR-10",
    "Portaria MTE nº 737, de 29/05/2026 (DOU 01/06/2026). Entra em vigor em 01/06/2027 e substitui integralmente o texto atual."
   ],
   [
    "Reciclagem",
    "Bienal, e também na troca de função ou de empresa, no retorno de afastamento superior a 3 meses e em mudanças significativas nas instalações ou nos métodos de trabalho."
   ]
  ],
  "aviso2027": "A nova NR-10 (Portaria MTE nº 737/2026) passa a valer em 01/06/2027. Principais mudanças: o risco elétrico passa a ser gerido dentro do GRO/PGR da NR-01; o arco elétrico vira risco específico, com estudo de energia incidente; ensaios periódicos obrigatórios também para luvas, mangas e demais isolantes usados em baixa tensão; reconhecimento formal da documentação digital; e uma matriz de treinamentos conforme o tipo de instalação e de atividade. Até lá, vale o texto atual.",
  "modulos": [
   {
    "t": "Introdução à segurança com eletricidade",
    "r": [
     "A eletricidade é invisível, silenciosa e não avisa: o primeiro contato costuma ser o acidente. Por isso a NR-10 parte de uma regra simples — <b>toda instalação deve ser considerada energizada até que se prove o contrário</b>, com teste.",
     "A norma se aplica às fases de geração, transmissão, distribuição e consumo, incluindo projeto, construção, montagem, operação e manutenção, e a quaisquer trabalhos realizados nas suas proximidades."
    ],
    "k": [
     "Objetivo: implantar medidas de controle e sistemas preventivos para a segurança de quem interage, direta ou indiretamente, com eletricidade (10.1.1).",
     "Só trabalha com eletricidade quem é <b>qualificado, habilitado ou capacitado e autorizado</b> pela empresa (10.8).",
     "Baixa tensão (BT): acima de 50 V CA ou 120 V CC até 1.000 V CA ou 1.500 V CC. Acima disso: alta tensão (AT).",
     "O trabalhador tem <b>direito de recusa</b> diante de risco grave e iminente (10.14.1)."
    ],
    "v": [
     [
      "3T9myY-kR7E",
      "Segurança no Trabalho – Choque Elétrico",
      "CBIC",
      "orientação"
     ],
     [
      "0-nphdtwN1c",
      "Série 100% Seguro – Segurança em Eletricidade",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Riscos em instalações e serviços com eletricidade",
    "r": [
     "Os riscos diretos são o <b>choque elétrico</b>, o <b>arco elétrico</b> e os <b>campos eletromagnéticos</b>. Os indiretos incluem quedas após o choque, incêndios, explosões e queimaduras.",
     "O efeito do choque depende da intensidade e do caminho da corrente pelo corpo, do tempo de exposição, da frequência e das condições da pele. Correntes de poucos miliampères já causam contração muscular; acima de algumas dezenas de mA há risco de fibrilação ventricular.",
     "O arco elétrico libera calor intenso (milhares de graus), luz, pressão e projeção de metal fundido, mesmo sem contato direto com a parte energizada."
    ],
    "k": [
     "Choque por contato direto (parte viva) e indireto (massa energizada por falha de isolação).",
     "Arco: principais causas são curto-circuito durante manobra, ferramenta esquecida, poeira/umidade e falha de equipamento.",
     "Queimaduras elétricas são profundas: a lesão interna costuma ser maior do que a visível."
    ],
    "v": [
     [
      "-BPTlu8lGe8",
      "Segurança em Instalações Elétricas",
      "Fundacentro",
      "orientação"
     ],
     [
      "93VyqikHDMQ",
      "Eletricista que sofreu descarga de 13 mil volts se recupera",
      "Record Paulista",
      "acidente"
     ],
     [
      "Xr4fr4hS_G0",
      "Trabalhador recebe descarga elétrica",
      "TV Band Paulista",
      "acidente"
     ]
    ]
   },
   {
    "t": "Técnicas de análise de risco",
    "r": [
     "Antes de qualquer serviço, os riscos devem ser identificados, avaliados e controlados. A NR-10 exige que as medidas de controle sejam definidas a partir da análise de risco de cada atividade (10.2.1), integrada ao Gerenciamento de Riscos Ocupacionais da NR-01.",
     "Ferramentas usuais: APR (Análise Preliminar de Riscos), checklists de liberação, permissão de trabalho (PT) e DDS. O mais importante é a análise ser feita <b>no local</b>, pela equipe que vai executar."
    ],
    "k": [
     "Perguntar sempre: qual a fonte de energia, quem pode ser atingido, o que pode dar errado e como controlar.",
     "Considerar riscos adicionais: altura, espaço confinado, áreas classificadas, umidade, condições atmosféricas.",
     "Mudou a condição de campo? Pare e refaça a análise."
    ],
    "v": [
     [
      "394vWGelTKU",
      "Napo – Manutenção segura (episódio completo)",
      "Napo (EU-OSHA)",
      "orientação"
     ],
     [
      "EGf1VJuS2F8",
      "Segurança do Trabalho",
      "Copel",
      "orientação"
     ]
    ]
   },
   {
    "t": "Medidas de controle do risco elétrico",
    "r": [
     "A prioridade é trabalhar <b>desenergizado</b>. Só são consideradas desenergizadas as instalações liberadas após a sequência do item 10.5.1:",
     "<ol><li>seccionamento;</li><li>impedimento de reenergização (bloqueio);</li><li>constatação da ausência de tensão;</li><li>instalação de aterramento temporário com equipotencialização dos condutores;</li><li>proteção dos elementos energizados existentes na zona controlada;</li><li>instalação da sinalização de impedimento de reenergização.</li></ol>",
     "A reenergização também segue sequência própria (10.5.2): retirar ferramentas e pessoas, remover aterramentos, sinalização e bloqueios, e só então destravar e religar."
    ],
    "k": [
     "Outras medidas: tensão de segurança, barreiras e invólucros, isolamento das partes vivas, obstáculos, seccionamento automático (DR) e bloqueio do religamento automático.",
     "Zona de risco: só profissionais autorizados, com técnicas e EPIs adequados. Zona controlada: só autorizados (anexo da NR-10).",
     "Aterramento temporário protege contra reenergização acidental e tensões induzidas."
    ],
    "v": [
     [
      "KZKBZfRgDsw",
      "Desenergização de média tensão – Rodeio de Eletricistas EDP ES",
      "Rodeio Nacional de Eletricistas",
      "orientação"
     ],
     [
      "G2ERlrWAmAE",
      "Napo – Bloqueio (lock out)",
      "Napo (EU-OSHA)",
      "orientação"
     ],
     [
      "pfDoBwcJlN4",
      "Série 100% Seguro – Proteção em Instalações Elétricas",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Normas técnicas brasileiras – NBR 5410, NBR 14039 e outras",
    "r": [
     "A NR-10 exige que as instalações sejam projetadas, executadas e mantidas conforme as normas técnicas oficiais e, na falta delas, as internacionais (10.1.2).",
     "<b>ABNT NBR 5410</b> – instalações elétricas de baixa tensão (proteção contra choques, sobrecorrentes, DR, aterramento). <b>ABNT NBR 14039</b> – instalações de média tensão (1,0 kV a 36,2 kV). <b>ABNT NBR 5419</b> – proteção contra descargas atmosféricas (SPDA)."
    ],
    "k": [
     "DR (dispositivo diferencial-residual) é obrigatório em circuitos de áreas molhadas, tomadas externas e outros casos previstos na NBR 5410.",
     "Esquemas de aterramento (TN, TT, IT) definem como as massas são protegidas.",
     "Instalação \"funcionando\" não é sinônimo de instalação segura ou conforme norma."
    ],
    "v": []
   },
   {
    "t": "Regulamentações do MTE",
    "r": [
     "As Normas Regulamentadoras são obrigatórias para empresas com empregados regidos pela CLT. Para a eletricidade, a NR-10 conversa com a NR-01 (GRO/PGR e capacitação), NR-06 (EPI), NR-12 (máquinas), NR-33 (espaço confinado) e NR-35 (trabalho em altura).",
     "Documentação exigida: esquemas unifilares atualizados e, para carga instalada acima de 75 kW, o <b>Prontuário das Instalações Elétricas (PIE)</b>, com procedimentos, certificações de EPC/EPI, relatórios de inspeção, entre outros (10.2.3 e 10.2.4)."
    ],
    "k": [
     "Qualificado: curso específico reconhecido pelo sistema oficial de ensino (10.8.1).",
     "Habilitado: qualificado e com registro no conselho de classe (10.8.2).",
     "Capacitado: treinado sob orientação de profissional habilitado e autorizado, trabalhando sob responsabilidade dele (10.8.3).",
     "Autorizado: qualificado/capacitado/habilitado com anuência formal da empresa (10.8.4)."
    ],
    "v": []
   },
   {
    "t": "Equipamentos de proteção coletiva (EPC)",
    "r": [
     "O EPC protege todos os trabalhadores ao mesmo tempo e tem <b>prioridade</b> sobre o EPI. Em serviços com eletricidade, o EPC prioritário é a própria desenergização; na impossibilidade, a tensão de segurança (10.2.8).",
     "Exemplos: conjunto de aterramento temporário, barreiras e anteparos isolantes, tapetes isolantes, cones, fitas e placas de sinalização, detectores de tensão e dispositivos de bloqueio."
    ],
    "k": [
     "EPC isolante também precisa de inspeção e ensaio periódico.",
     "Sinalização não isola — ela informa. Barreira física é que impede o acesso."
    ],
    "v": [
     [
      "kdIm1wCzplE",
      "Série 100% Seguro – Sinalização de Segurança",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Equipamentos de proteção individual (EPI)",
    "r": [
     "Quando as medidas coletivas não bastam, usa-se EPI adequado ao risco, com Certificado de Aprovação (CA) válido, conforme a NR-06 (10.2.9.1).",
     "As vestimentas devem contemplar a <b>condutibilidade, a inflamabilidade e as influências eletromagnéticas</b> (10.2.9.2). É <b>proibido o uso de adornos pessoais</b> — anéis, relógios, correntes, piercings — nos trabalhos com eletricidade (10.2.9.3)."
    ],
    "k": [
     "Luvas isolantes de borracha com luva de cobertura (proteção mecânica), classe compatível com a tensão.",
     "Capacete classe B, óculos/protetor facial e calçado sem partes metálicas.",
     "Vestimenta e protetor facial com ATPV compatível com a energia incidente do arco.",
     "Inspecionar luvas antes do uso (teste de inflagem) e respeitar o ensaio periódico."
    ],
    "v": [
     [
      "R7VpzTROE6s",
      "EPI – Equipamentos de Proteção Individual",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Rotinas de trabalho e procedimentos",
    "r": [
     "Os serviços devem ser planejados e realizados conforme <b>procedimentos de trabalho</b> específicos, padronizados, com descrição detalhada de cada tarefa, passo a passo, assinados por profissional autorizado (10.11.1 e 10.11.2).",
     "O procedimento deve conter, no mínimo: objetivo, campo de aplicação, base técnica, competências e responsabilidades, disposições gerais, medidas de controle e orientações finais."
    ],
    "k": [
     "Ordem de serviço com tipo, data, local e referência ao procedimento (10.11.3).",
     "Bloqueio e etiquetagem (LOTO): cada trabalhador coloca o seu cadeado e a sua etiqueta.",
     "Antes de iniciar: reunião da equipe para alinhar a sequência e os riscos (10.11.6).",
     "Ninguém trabalha sozinho em AT ou no SEP."
    ],
    "v": [
     [
      "4eTZepFTk_8",
      "Napo – Bloqueio antes de intervir",
      "Napo (EU-OSHA)",
      "orientação"
     ],
     [
      "UnYKkVV4AoQ",
      "Napo – Importância do bloqueio e sinalização",
      "Abracopel",
      "orientação"
     ]
    ]
   },
   {
    "t": "Documentação de instalações elétricas",
    "r": [
     "Toda empresa deve manter os <b>esquemas unifilares atualizados</b> das instalações, com as especificações do sistema de aterramento e demais equipamentos e dispositivos de proteção (10.2.3).",
     "Com carga instalada superior a 75 kW, é obrigatório o <b>Prontuário das Instalações Elétricas (PIE)</b>, que reúne procedimentos e instruções técnicas, documentação de EPC e EPI, comprovação de qualificação e autorização dos trabalhadores, resultados de testes de isolação e certificações dos equipamentos (10.2.4)."
    ],
    "k": [
     "O PIE deve ficar à disposição dos trabalhadores e da fiscalização, sob responsabilidade de profissional legalmente habilitado.",
     "Relatórios técnicos de inspeção com recomendações e cronograma de adequação (10.2.4 f).",
     "A nova NR-10 (2027) reconhece formalmente a documentação em meio digital."
    ],
    "v": []
   },
   {
    "t": "Riscos adicionais",
    "r": [
     "Além do risco elétrico, o eletricista costuma estar exposto a outros perigos que precisam entrar na análise de risco: <b>trabalho em altura</b> (NR-35), <b>espaço confinado</b> (NR-33), <b>áreas classificadas</b> (atmosferas explosivas), <b>umidade</b>, <b>condições atmosféricas</b> (descargas, chuva) e animais peçonhentos em caixas de passagem.",
     "Serviços em instalações elétricas expostas devem ser suspensos diante de condições atmosféricas desfavoráveis, como chuva forte e descargas atmosféricas, conforme os procedimentos de trabalho da empresa."
    ],
    "k": [
     "Em altura: SPIQ adequado e cuidado para que o elemento de ligação não toque partes energizadas.",
     "Em área classificada: equipamentos certificados (Ex) e controle de fontes de ignição.",
     "Escadas de metal são proibidas em serviços com eletricidade."
    ],
    "v": []
   },
   {
    "t": "Proteção e combate a incêndios",
    "r": [
     "As áreas onde houver instalações ou equipamentos elétricos devem ter proteção contra incêndio e explosão, conforme a NR-23 e as normas técnicas (10.9.1).",
     "Em princípio de incêndio em equipamento energizado, a primeira ação é <b>desligar a fonte</b> quando possível com segurança. O extintor indicado para fogo em equipamento energizado é o de <b>CO₂ ou pó químico</b> (classe C). <b>Nunca use água</b> em equipamento energizado."
    ],
    "k": [
     "Causas comuns: sobrecarga, mau contato/aquecimento de conexões, isolação deteriorada, \"gambiarras\".",
     "Manter painéis limpos, fechados e sem material combustível armazenado próximo.",
     "Termografia periódica ajuda a encontrar pontos quentes antes do incêndio."
    ],
    "v": [
     [
      "YihFXDzGfrg",
      "Napo – Aquecimento da instalação elétrica",
      "Abracopel",
      "orientação"
     ]
    ]
   },
   {
    "t": "Acidentes de origem elétrica",
    "r": [
     "Os acidentes elétricos raramente têm uma única causa. Normalmente há uma combinação: serviço sem desenergização ou sem teste de ausência de tensão, religamento por terceiros, ausência de bloqueio, trabalhador não autorizado, EPI inadequado e pressa.",
     "Analisar acidentes reais ajuda a entender que <b>pular uma etapa</b> da sequência de desenergização basta para transformar uma tarefa rotineira em uma fatalidade."
    ],
    "k": [
     "Choque em rede de distribuição, arco em painel durante manobra e contato acidental com rede aérea (por exemplo, com escada, vergalhão ou guindaste) estão entre os mais graves.",
     "Todo acidente com afastamento deve gerar CAT e investigação de causas."
    ],
    "v": [
     [
      "7PPUlTxaxik",
      "Reportagem especial: acidente de trabalho",
      "Tribunal Superior do Trabalho",
      "acidente"
     ],
     [
      "AfqYPorw4Z8",
      "Napo – Riscos da intervenção na instalação elétrica",
      "Abracopel",
      "acidente"
     ],
     [
      "2N7fOYZYx2g",
      "Napo – Situações de choque (episódio completo)",
      "Napo (EU-OSHA)",
      "acidente"
     ]
    ]
   },
   {
    "t": "Primeiros socorros",
    "r": [
     "Os trabalhadores autorizados devem estar aptos a prestar primeiros socorros a acidentados, especialmente por meio de reanimação cardiorrespiratória (10.12.2).",
     "<b>Nunca toque na vítima enquanto ela estiver em contato com a fonte.</b> Primeiro desligue a energia; se não for possível, afaste a vítima com material isolante seco. Depois: chame socorro (SAMU 192 / Bombeiros 193), avalie consciência e respiração e inicie a RCP se necessário."
    ],
    "k": [
     "Toda vítima de choque deve ser avaliada por médico, mesmo sem sintomas aparentes (risco de arritmia tardia).",
     "Queimaduras: resfriar com água corrente limpa, não aplicar pomadas, não estourar bolhas.",
     "A empresa deve manter métodos de resgate padronizados e treinados (10.12.3)."
    ],
    "v": [
     [
      "3Kvx7bo77YI",
      "Napo – Contato com acidentado por eletricidade",
      "Abracopel",
      "orientação"
     ],
     [
      "g4-hHMjkeR4",
      "Choque elétrico ou eletrocussão – primeiros socorros",
      "SIKANA",
      "orientação"
     ],
     [
      "Zqecghkdb40",
      "Série 100% Seguro – Primeiros Socorros",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Responsabilidades",
    "r": [
     "As responsabilidades pelo cumprimento da NR-10 são <b>solidárias</b> aos contratantes e contratados envolvidos (10.13.1).",
     "Cabe à empresa: manter os trabalhadores informados sobre os riscos e as medidas de controle; adotar providências imediatas em caso de acidente; e garantir que todos os serviços sigam a norma (10.13.2 e 10.13.3).",
     "Cabe aos trabalhadores: zelar pela própria segurança e a de terceiros, cumprir os procedimentos e comunicar imediatamente situações de risco (10.13.4)."
    ],
    "k": [
     "A empresa deve promover ações de controle de riscos originados por terceiros (10.13.3).",
     "Direito de recusa: o trabalhador pode interromper a tarefa diante de risco grave e iminente, comunicando o superior (10.14.1)."
    ],
    "v": []
   }
  ]
 },
 "nr10tel": {
  "categoria": "nr",
  "sigla": "NR 10 Telecom",
  "titulo": "Segurança em Eletricidade para Provedores de Internet – Fibra Óptica",
  "carga": "40 horas · curso básico · provedores",
  "cor": "#7C3AED",
  "icone": "📡",
  "vigencia": [
   [
    "NR-10 em vigor",
    "Portaria MTE nº 598/2004 com alterações (Portaria MTPS nº 508/2016). A nova redação (Portaria MTE nº 737/2026) passa a valer em 01/06/2027."
   ],
   [
    "Compartilhamento de postes",
    "Hoje vale a Resolução Conjunta ANEEL/Anatel nº 4/2014 (com a nº 1/1999) e a ABNT NBR 15214:2024. A Lei nº 15.570/2026 (DOU 07/12/2026) entra em vigor 180 dias após a publicação."
   ],
   [
    "Norma da distribuidora",
    "Em Nova Venécia e região, a dona dos postes é a EDP Espírito Santo, que segue o padrão do grupo EDP PT.DT.RPI.00001 (2025). Siga sempre o projeto aprovado pela distribuidora."
   ],
   [
    "Reciclagem",
    "Bienal, e também na troca de função ou de empresa, no retorno de afastamento superior a 3 meses e em mudanças nas instalações ou nos métodos de trabalho."
   ]
  ],
  "aviso2027": "Duas mudanças chegam em 2027. A nova NR-10 (Portaria MTE nº 737/2026, vigência em 01/06/2027) integra o risco elétrico ao GRO/PGR, trata o arco elétrico como risco específico, prevê ensaios periódicos também de isolantes de baixa tensão e cria uma matriz de treinamentos por tipo de atividade, o que deve alcançar diretamente o trabalho em postes compartilhados. A Lei nº 15.570/2026 reorganiza o compartilhamento de postes, com prazo de até cinco anos para a regularização das ocupações. Até lá, vale o texto atual.",
  "modulos": [
   {
    "t": "Introdução: por que o técnico de provedor precisa da NR-10",
    "r": [
     "O técnico de fibra óptica não trabalha \"na eletricidade\", mas trabalha <b>ao lado dela</b>: o poste que ele usa é da distribuidora de energia, e acima da faixa de telecomunicações passam a rede de baixa tensão (127/220 V) e, no topo, a média tensão (13,8 kV ou 34,5 kV). A fibra é dielétrica, mas a cordoalha, as ferragens, as ferramentas, a escada e o próprio corpo do técnico conduzem.",
     "A NR-10 se aplica não só a quem mexe em instalações elétricas, mas também a <b>quaisquer trabalhos realizados nas suas proximidades</b> (item 10.1.2). Quem só atua na zona livre, longe da zona controlada, precisa ao menos de instrução formal (item 10.8.9). Mas no poste compartilhado a zona controlada da baixa tensão (0,70 m) costuma alcançar a faixa de telecom — e as distribuidoras exigem NR-10 das equipes ocupantes. Por isso o técnico de provedor que sobe em poste energizado deve ter o curso básico de 40 horas (Anexo III) e autorização formal da empresa (item 10.8.4).",
     "Todos os anos o Brasil registra mortes de técnicos de internet por choque elétrico em postes. Quase sempre os fatores se repetem: rede fora do padrão, distância de segurança desrespeitada, cabo lançado que encosta na rede, cordoalha energizada e pressa."
    ],
    "k": [
     "Regra de ouro: <b>toda rede é considerada energizada</b> até prova em contrário — e a rede da distribuidora o técnico de telecom nunca desenergiza.",
     "Fibra não dá choque; o que está ao redor dela dá.",
     "Treinamento básico de 40 h, reciclagem a cada 2 anos e autorização formal da empresa."
    ],
    "v": [
     [
      "QGAFyVw8BXE",
      "Trabalhador leva choque de alta tensão e fica preso ao poste – reportagem",
      "Ric Record Paraná",
      "acidente"
     ],
     [
      "nlIhByf9myg",
      "Resgate após descarga elétrica em trabalhador de fibra óptica",
      "Ric Record Maringá",
      "acidente"
     ],
     [
      "Z55VauLL-TI",
      "Napo – Contato com áreas energizadas acima",
      "Abracopel",
      "orientação"
     ]
    ]
   },
   {
    "t": "O ambiente de trabalho do provedor: poste compartilhado, POP e cliente",
    "r": [
     "<b>Poste compartilhado.</b> De cima para baixo: média tensão (primária), rede de baixa tensão (secundária) e neutro, iluminação pública e, por último, a <b>faixa de ocupação</b> destinada às telecomunicações. Cada ocupante tem um ponto de fixação; o primeiro ponto é reserva técnica da distribuidora. No padrão EDP, a faixa tem 500 mm e as redes ficam do mesmo lado da rede secundária.",
     "<b>Afastamentos mínimos</b> exigidos para a rede de telecom (NBR 15214 e padrões das distribuidoras, na condição mais desfavorável de flecha): <ul><li>0,60 m da rede de baixa tensão (até 600 V);</li><li>1,50 m da média tensão até 15 kV;</li><li>1,80 m da média tensão de 15 a 36,2 kV.</li></ul>",
     "<b>POP / data center.</b> Quadros elétricos, retificadores de -48 Vcc, bancos de baterias, nobreaks, grupo gerador, SPDA e aterramento. Aqui o risco é de instalação elétrica de baixa tensão em ambiente fechado.",
     "<b>Casa do cliente.</b> Tomadas, ONU, roteador, passagem de cabo próximo ao ramal de entrada da distribuidora e ao padrão de medição — que o técnico de telecom não pode manipular."
    ],
    "k": [
     "Nunca suba acima da faixa de telecomunicações nem fixe nada fora dela.",
     "Trabalhe sempre com o projeto de compartilhamento aprovado pela distribuidora.",
     "Em postes com transformador, chave, religador ou para-raios, a regra é passar tangente: sem equipamento, sem derivação."
    ],
    "v": [
     [
      "-2P1C3N1DMk",
      "Lei sancionada promete resolver confusão de fios em postes",
      "g1",
      "orientação"
     ]
    ]
   },
   {
    "t": "Riscos em instalações e serviços com eletricidade no dia a dia do provedor",
    "r": [
     "<b>Choque elétrico</b>: contato direto com condutor da baixa ou da média tensão, ou indireto, por meio de cordoalha, estai, poste metálico, luminária ou ramal danificado que ficou energizado. Na média tensão não é preciso encostar: basta se aproximar demais para abrir um arco.",
     "<b>Arco elétrico e queimaduras</b>: curto-circuito provocado por ferramenta, escada ou cabo que toca a rede. A temperatura do arco passa de milhares de graus e incendeia roupas comuns.",
     "<b>Tensão induzida e descargas atmosféricas</b>: cabos e cordoalhas longos e paralelos à rede elétrica podem apresentar tensão induzida; raios próximos energizam toda a estrutura. Com trovoada, ninguém sobe.",
     "<b>Cabo caído</b>: condutor da distribuidora rompido sobre a rede de telecom, no chão ou em árvore. Mantenha distância, isole a área e acione a distribuidora."
    ],
    "k": [
     "Cordoalha, estai e poste metálico podem estar energizados: teste antes de tocar.",
     "Lançamento de cabo: controle a ponta e a bobina — um cabo que \"chicoteia\" pode atingir a rede.",
     "Choque elétrico, queda de altura e queimadura costumam vir juntos no poste."
    ],
    "v": [
     [
      "n7tiLUVIao4",
      "Técnico sofre choque em poste e é internado em UTI",
      "SBT News",
      "acidente"
     ],
     [
      "QLodq0VWVs8",
      "Homem é eletrocutado ao instalar internet em poste",
      "TV Cidade Verde",
      "acidente"
     ],
     [
      "nhGwG9yYOhA",
      "Funcionário de telefonia leva choque ao encostar na rede elétrica",
      "Ric Record Paraná",
      "acidente"
     ]
    ]
   },
   {
    "t": "Zona de risco, zona controlada e zona livre no poste",
    "r": [
     "O Anexo II da NR-10 define, para cada nível de tensão, um raio ao redor da parte energizada. Dentro da <b>zona de risco (Rr)</b> só entra profissional autorizado com técnicas de trabalho em linha viva; dentro da <b>zona controlada (Rc)</b> só entra profissional autorizado. Fora dela é a <b>zona livre</b>, onde o técnico de telecom deve permanecer.",
     "<table class=\"tab\"><tr><th>Tensão</th><th>Rr</th><th>Rc</th></tr><tr><td>&lt; 1 kV (rede de baixa tensão)</td><td>0,20 m</td><td>0,70 m</td></tr><tr><td>10 a 15 kV (13,8 kV)</td><td>0,38 m</td><td>1,38 m</td></tr><tr><td>30 a 36 kV (34,5 kV)</td><td>0,58 m</td><td>1,58 m</td></tr></table>",
     "Atenção ao detalhe: a rede de telecom pode estar a 0,60 m da baixa tensão, mas a zona controlada da baixa tensão vai até 0,70 m. Ou seja, <b>mesmo com a rede no padrão, a cabeça, as mãos e as ferramentas do técnico podem entrar na zona controlada</b>. Por isso a posição de trabalho deve ser planejada na APR, abaixo da faixa, e qualquer rede fora do padrão impede o serviço."
    ],
    "k": [
     "Conte o comprimento das ferramentas, do cabo e da escada como parte do seu corpo.",
     "Rede de telecom invadindo a faixa de outra rede ou próxima demais dos condutores: não trabalhe — registre e comunique.",
     "A média tensão exige distância muito maior: nunca suba até a altura da cruzeta."
    ],
    "v": [
     [
      "jdGSq6LFT9E",
      "Acidente de trabalho na fiação",
      "CPFL Energia",
      "orientação"
     ]
    ]
   },
   {
    "t": "Técnicas de análise de risco: a APR antes de subir no poste",
    "r": [
     "A Análise Preliminar de Risco (APR) é feita no local, pela equipe, antes de qualquer subida. Um roteiro mínimo para o provedor:",
     "<ul><li><b>Poste</b>: trincas, base comprometida, inclinação, madeira podre, poste metálico (testar).</li><li><b>Rede elétrica</b>: condutores baixos, emendas expostas, luminária com fio desencapado, transformador ou chave no poste, cabo caído.</li><li><b>Rede de telecom</b>: excesso de cabos, cordoalha rompida ou encostando na rede elétrica, caixas fora do lugar.</li><li><b>Ambiente</b>: chuva, vento, raios, árvores, trânsito, animais, iluminação.</li><li><b>Equipe</b>: EPIs em bom estado, ancoragem, plano de resgate, comunicação.</li></ul>",
     "Se algum item não puder ser controlado, o serviço não começa. O trabalhador tem <b>direito de recusa</b> diante de risco grave e iminente (item 10.14.1)."
    ],
    "k": [
     "Use o detector de tensão por aproximação no poste e na cordoalha antes de tocar.",
     "Fotografe a condição encontrada — é prova para você e para a empresa.",
     "APR feita no escritório não substitui a do local."
    ],
    "v": [
     [
      "TTluN-1q7TE",
      "Napo – Perigos ocultos",
      "Napo (EU-OSHA)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Medidas de controle do risco elétrico para equipes de telecom",
    "r": [
     "A rede da distribuidora <b>só pode ser desligada pela própria distribuidora</b>. Quando a obra exigir aproximação maior que a permitida, solicite desligamento programado com antecedência; nunca improvise.",
     "Medidas de controle que estão nas mãos do provedor: <ul><li>manter as distâncias de segurança e planejar a posição de trabalho;</li><li>testar ausência de tensão em cordoalha, estai e poste metálico;</li><li>usar escada de fibra de vidro e ferramentas adequadas;</li><li>aterramento da rede de telecom independente do aterramento da distribuidora (no padrão EDP, a pelo menos 25 m) e caixas metálicas sempre aterradas;</li><li>redes de diferentes ocupantes isoladas entre si e do poste;</li><li>nunca passar cabo por cima da rede elétrica nem arremessá-lo entre os condutores.</li></ul>",
     "Em instalações próprias (POP, quadros, retificadores), aplica-se a sequência de desenergização da NR-10: seccionamento, impedimento de reenergização (bloqueio e etiqueta), constatação da ausência de tensão, aterramento temporário, proteção dos elementos energizados e sinalização."
    ],
    "k": [
     "Detector de tensão: teste antes e depois em fonte conhecida para saber se está funcionando.",
     "Cordoalha dielétrica reduz, mas não elimina, o risco: as ferragens e o poste continuam lá.",
     "No POP, o bloqueio é pessoal: cada um coloca o seu cadeado."
    ],
    "v": [
     [
      "KZKBZfRgDsw",
      "Desenergização de média tensão – Rodeio de Eletricistas EDP ES",
      "Rodeio Nacional de Eletricistas",
      "orientação"
     ],
     [
      "G2ERlrWAmAE",
      "Napo – Bloqueio (lock out)",
      "Napo (EU-OSHA)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Normas técnicas aplicáveis: NBR 15214, NBR 5410, NBR 5419 e padrões das distribuidoras",
    "r": [
     "<b>ABNT NBR 15214:2024</b> — requisitos técnicos para o compartilhamento de redes de distribuição de até 36,2 kV com redes de telecomunicações: faixa de ocupação, afastamentos, alturas mínimas e identificação.",
     "<b>Padrões das distribuidoras</b> — cada detentora detalha a ocupação. Exemplos do padrão EDP: caixas de emenda e reserva técnica no vão, a pelo menos 2 m do poste; equipamentos no vão a pelo menos 0,60 m; proibido instalar equipamento em postes com transformador, religador, chave ou para-raios; no máximo 10 drops por vão.",
     "<b>Alturas mínimas dos cabos de telecom</b> (exemplo de padrão de distribuidora): 5,0 m sobre ruas e avenidas; 3,0 m em vias exclusivas de pedestres; 4,5 m em entradas de garagem; 7,0 m sobre rodovias federais.",
     "<b>NBR 5410</b> (instalações de baixa tensão — POP e cliente), <b>NBR 5419</b> (proteção contra descargas atmosféricas — torres e POP) e <b>NBR 14039</b> (média tensão, quando o POP tiver cabine própria)."
    ],
    "k": [
     "Na dúvida entre a norma geral e o padrão da distribuidora, vale o mais exigente.",
     "Ocupação sem contrato e fora do projeto é irregular e perigosa."
    ],
    "v": [
     [
      "WKlQJi8YPhE",
      "1º Workshop de Segurança – Compartilhamento de Estruturas",
      "Copel",
      "orientação"
     ]
    ]
   },
   {
    "t": "Regulamentações do MTE e do setor",
    "r": [
     "<b>NR-10</b> — segurança em eletricidade, inclusive nas proximidades. <b>NR-35</b> — trabalho em altura (poste e escada), com treinamento presencial (item 35.4.5, Portaria MTE nº 1.259/2026). <b>NR-06</b> — EPI. <b>NR-01</b> — GRO/PGR: o risco elétrico e o de queda precisam estar no inventário de riscos do provedor. <b>NR-33</b> — espaços confinados, como caixas subterrâneas e galerias. <b>NR-17</b> — ergonomia.",
     "<b>Setor de telecom e energia</b>: Resolução Conjunta ANEEL/Anatel/ANP nº 1/1999 e Resolução Conjunta ANEEL/Anatel nº 4/2014 (vigente), e a nova Lei nº 15.570/2026, que reorganiza o compartilhamento de postes e entra em vigor 180 dias após 07/12/2026.",
     "Responsabilidade técnica: serviços de engenharia em redes de telecom exigem responsável técnico habilitado e ART junto ao CREA."
    ],
    "k": [
     "NR-10 + NR-35 + NR-06 é o trio mínimo de quem sobe em poste.",
     "Terceirizar o serviço não terceiriza a responsabilidade: provedor e prestadora respondem juntos."
    ],
    "v": [
     [
      "nA01XPBInnc",
      "Audiência pública da NR-10",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Equipamentos de proteção coletiva (EPC)",
    "r": [
     "EPCs típicos do provedor: <ul><li>cones, fitas, placas e cavaletes para sinalizar a área sob o poste e o trecho da via;</li><li>escada de fibra de vidro com sapatas e amarração;</li><li>detector de tensão por aproximação;</li><li>aterramento e equipotencialização da rede de telecom;</li><li>no POP: tapetes isolantes, barreiras, proteção de bornes de baterias, iluminação de emergência e ventilação da sala de baterias.</li></ul>",
     "Coberturas isolantes e mantas sobre a rede da distribuidora <b>não</b> são EPC do técnico de telecom: só podem ser instaladas por profissionais autorizados no SEP."
    ],
    "k": [
     "Isolar a área protege o técnico e quem passa embaixo.",
     "Escada metálica não sobe em poste com rede elétrica."
    ],
    "v": [
     [
      "YprfKHcZOYc",
      "Série 100% Seguro – Escadas Portáteis",
      "SESI",
      "orientação"
     ],
     [
      "kdIm1wCzplE",
      "Série 100% Seguro – Sinalização de Segurança",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Equipamentos de proteção individual (EPI)",
    "r": [
     "<ul><li><b>Capacete</b> classe B (isolante), com jugular;</li><li><b>Óculos</b> de proteção — também contra estilhaços de fibra na clivagem;</li><li><b>Luvas</b> de vaqueta para o manuseio; luvas isolantes somente para quem foi autorizado e treinado para usá-las, com ensaio em dia;</li><li><b>Calçado</b> de segurança sem partes metálicas, com solado isolante;</li><li><b>Vestimenta</b> adequada à atividade: a NR-10 exige considerar condutibilidade, inflamabilidade e influências eletromagnéticas (item 10.2.9.2) — tecidos sintéticos derretem no arco;</li><li><b>Cinturão tipo paraquedista</b> com talabarte de posicionamento e trava-quedas.</li></ul>",
     "Adornos (anéis, relógios, correntes, piercings) são proibidos em trabalhos com eletricidade e nas suas proximidades (item 10.2.9.3)."
    ],
    "k": [
     "Todo EPI com CA válido e registrado na ficha.",
     "Inspecione o cinturão e o talabarte antes de cada uso."
    ],
    "v": [
     [
      "R7VpzTROE6s",
      "EPI – Equipamentos de Proteção Individual",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Rotinas de trabalho e procedimentos: instalação, manutenção e POP",
    "r": [
     "<b>Instalação de cliente (drop)</b>: APR, sinalização, escada amarrada, fixação somente na faixa, drop sem tocar ramal de energia, passagem respeitando a altura mínima, nada fixado no padrão de entrada do cliente.",
     "<b>Lançamento e manutenção de rede</b>: equipe mínima de duas pessoas, controle da bobina e da ponta do cabo, tracionamento com dinamômetro sem desaprumar o poste, caixas de emenda no vão, nunca no poste.",
     "<b>Emendas e fusão</b>: trabalhe no chão ou em plataforma segura sempre que possível; recolha os fragmentos de fibra em recipiente próprio.",
     "<b>POP</b>: procedimento escrito para manobras em quadros e retificadores, bloqueio e etiquetagem, cuidado com curtos nos bornes das baterias (ferramentas isoladas, sem adornos) e ventilação adequada da sala de baterias.",
     "Os serviços em instalações elétricas devem ser planejados e realizados conforme procedimentos de trabalho específicos, padronizados e com descrição detalhada de cada tarefa (item 10.11.1)."
    ],
    "k": [
     "Sozinho no poste, nunca: alguém precisa estar embaixo para o resgate.",
     "Chuva, vento forte ou raios: o serviço para."
    ],
    "v": [
     [
      "kY_fUXm6HaQ",
      "Napo – Baterias",
      "Abracopel",
      "orientação"
     ]
    ]
   },
   {
    "t": "Documentação",
    "r": [
     "<ul><li>Projeto de compartilhamento aprovado pela distribuidora e contrato de ocupação;</li><li>APR do serviço e ordem de serviço;</li><li>Autorização formal dos trabalhadores para serviços nas proximidades de instalações elétricas, com sistema de identificação que mostre a abrangência de cada autorização (itens 10.8.4 e 10.8.5);</li><li>Certificados de NR-10, NR-35 e NR-06, e ASO com aptidão para trabalho em altura e com eletricidade;</li><li>Ficha de EPI;</li><li>No POP: diagramas unifilares, inspeções de aterramento e SPDA e, quando a carga instalada passar de 75 kW, o Prontuário de Instalações Elétricas (item 10.2.4).</li></ul>"
    ],
    "k": [
     "A equipe em campo deve portar crachá, identificação do veículo e a documentação do serviço.",
     "Documento desatualizado vale tanto quanto documento inexistente."
    ],
    "v": []
   },
   {
    "t": "Riscos adicionais: altura, laser, espaço confinado, trânsito e outros",
    "r": [
     "<b>Altura (NR-35)</b>: queda é o risco que mais acompanha o choque. Ancoragem acima da cintura, posicionamento no poste, plano de resgate.",
     "<b>Radiação laser</b>: a luz das fibras (1310, 1490 e 1550 nm) é <b>invisível</b>. OLTs, transmissores e amplificadores podem ter potência suficiente para lesionar a retina. Nunca olhe para um conector, adaptador ou ponta de fibra, mesmo achando que está desligado; use power meter e microscópio de inspeção com filtro. A caneta de luz vermelha (VFL) também é laser: nunca aponte para os olhos (referência: IEC 60825-2:2021).",
     "<b>Fragmentos de fibra</b>: penetram na pele e nos olhos. Use óculos, descarte em recipiente próprio, não coma nem beba na bancada de fusão.",
     "<b>Espaço confinado (NR-33)</b>: caixas subterrâneas podem acumular gases e ter pouco oxigênio — exigem permissão de entrada e monitoramento.",
     "<b>Outros</b>: trânsito, condições atmosféricas, animais (abelhas, marimbondos, cães), umidade e esforço físico."
    ],
    "k": [
     "Laser invisível não dá aviso: trate toda fibra como ativa.",
     "Choque pequeno em altura pode causar queda fatal."
    ],
    "v": [
     [
      "UEGTItPUgdA",
      "Quedas de altura",
      "Fundacentro",
      "orientação"
     ],
     [
      "0URO2Hr3Sc8",
      "Série 100% Seguro – Espaço Confinado",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Proteção e combate a incêndios",
    "r": [
     "No POP, os maiores riscos de incêndio são baterias (sobrecarga, curto, aquecimento), nobreaks e quadros elétricos. Mantenha extintores de CO₂ ou pó químico próximos e sinalizados, ventilação da sala de baterias e manutenção preventiva.",
     "Em equipamento energizado <b>nunca use água</b>. Em fogo no poste, no transformador ou em cabos da rede elétrica: afaste-se, isole a área, acione o Corpo de Bombeiros (193) e a central de emergência da distribuidora. Não tente apagar."
    ],
    "k": [
     "Classe C = equipamento energizado: CO₂ ou pó químico.",
     "Baterias estufadas ou quentes: desligue e retire de operação."
    ],
    "v": [
     [
      "YihFXDzGfrg",
      "Napo – Aquecimento da instalação elétrica",
      "Abracopel",
      "orientação"
     ]
    ]
   },
   {
    "t": "Acidentes de origem elétrica com técnicos de telecomunicações",
    "r": [
     "Os relatos se repetem: técnico que <b>subiu acima da faixa</b> e chegou perto da média tensão; cabo ou cordoalha lançado que <b>tocou a rede</b>; <b>escada metálica</b>; poste ou cordoalha <b>energizados</b> por defeito; trabalho em <b>poste com rede embolada e fora do padrão</b>; serviço sob <b>chuva</b>.",
     "Todo acidente e quase-acidente deve ser comunicado, investigado e virar lição para a equipe. Acidente com afastamento ou morte gera CAT obrigatória."
    ],
    "k": [
     "Quase-acidente é aviso gratuito: registre.",
     "Os vídeos abaixo mostram acidentes reais — podem conter imagens fortes."
    ],
    "v": [
     [
      "1OJ4uUk5BjQ",
      "Trabalhador que instalava fiação de internet morre após choque",
      "Portal da Cidade Umuarama",
      "acidente"
     ],
     [
      "_gU4SztjJ5g",
      "Terceirizado de telefonia morre após choque elétrico em Curitiba",
      "CBN Curitiba",
      "acidente"
     ],
     [
      "Xr4fr4hS_G0",
      "Trabalhador recebe descarga elétrica",
      "TV Band Paulista",
      "acidente"
     ],
     [
      "2bJmmnI1T4U",
      "Segurança com cabos e fios rompidos",
      "EDP Brasil",
      "orientação"
     ]
    ]
   },
   {
    "t": "Primeiros socorros e resgate em poste",
    "r": [
     "<b>Não toque na vítima</b> enquanto ela estiver em contato com a rede ou com a estrutura energizada. Acione imediatamente a distribuidora para o desligamento e o SAMU (192) ou o Corpo de Bombeiros (193).",
     "Com a área segura: avalie a consciência e a respiração, inicie a RCP se necessário e resfrie queimaduras com água corrente. Choque elétrico pode causar lesões internas e arritmias mesmo sem sinais aparentes: a vítima sempre deve ser avaliada no hospital.",
     "Em altura, o resgate deve seguir o plano de resgate da NR-35, com equipamento e equipe treinados. A suspensão prolongada no cinturão também é perigosa."
    ],
    "k": [
     "Primeiro a sua segurança, depois a da vítima.",
     "Tenha o número de emergência da distribuidora no celular."
    ],
    "v": [
     [
      "3Kvx7bo77YI",
      "Napo – Contato com acidentado por eletricidade",
      "Abracopel",
      "orientação"
     ],
     [
      "Zqecghkdb40",
      "Série 100% Seguro – Primeiros Socorros",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Responsabilidades",
    "r": [
     "<b>Do provedor (e da prestadora contratada)</b>: treinar e autorizar, fornecer EPI e EPC, manter procedimentos e documentação, ocupar os postes com contrato e projeto aprovado, garantir responsável técnico e não expor ninguém a rede fora do padrão. As responsabilidades são solidárias entre contratante e contratada (item 10.13.1).",
     "<b>Do trabalhador</b>: zelar pela própria segurança e pela de terceiros, cumprir os procedimentos e comunicar situações de risco (item 10.13.4).",
     "<b>Direito de recusa</b>: interromper a tarefa diante de risco grave e iminente e comunicar ao superior (item 10.14.1).",
     "A distribuidora pode paralisar serviços de campo executados fora das regras de segurança e exigir a retirada de redes irregulares."
    ],
    "k": [
     "Ninguém é obrigado a subir num poste inseguro.",
     "Segurança faz parte do serviço, não é etapa opcional."
    ],
    "v": []
   }
  ]
 },
 "nr35": {
  "categoria": "nr",
  "sigla": "NR 35",
  "titulo": "Trabalho em Altura",
  "carga": "8 horas · inicial",
  "cor": "#3B82F6",
  "icone": "🧗",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-35 (Portaria MTP nº 4.218/2022) com as alterações da Portaria MTE nº 1.259, de 15/07/2026 (DOU 16/07/2026)."
   ],
   [
    "Modalidade",
    "Desde 16/07/2026, todos os treinamentos da NR-35 (inicial, periódico e eventual) devem ser presenciais (item 35.4.5). Quem fez a distância tem até 16/07/2027 para refazer ou complementar presencialmente."
   ],
   [
    "Periódico",
    "A cada 2 anos, com carga mínima de 8 horas."
   ]
  ],
  "aviso2027": "Este site é material de apoio. Pela NR-35 (item 35.4.5, Portaria MTE nº 1.259/2026), o treinamento de trabalho em altura deve ser realizado presencialmente — o conteúdo aqui não substitui a aula presencial nem a prática supervisionada.",
  "modulos": [
   {
    "t": "Normas e regulamentos aplicáveis ao trabalho em altura",
    "r": [
     "Considera-se trabalho em altura toda atividade executada <b>acima de 2,00 m do nível inferior, onde haja risco de queda</b> (35.1.2).",
     "A NR-35 se integra à NR-01 (GRO/PGR) e dialoga com a NR-06 (EPI), NR-18 (construção), NR-12 (máquinas e plataformas) e normas técnicas da ABNT para cinturões, talabartes, trava-quedas e ancoragens.",
     "Princípios: planejamento e organização do trabalho; medidas que previnam a queda ou seus efeitos; execução por trabalhador capacitado e autorizado."
    ],
    "k": [
     "Hierarquia: <b>evitar</b> o trabalho em altura → <b>eliminar o risco de queda</b> (EPC, restrição) → <b>minimizar as consequências</b> (SPIQ, redes).",
     "Autorização: trabalhador capacitado, com aptidão no ASO e anuência formal da empresa.",
     "Treinamentos (inicial, periódico e eventual) devem ser presenciais (35.4.5)."
    ],
    "v": [
     [
      "1ZAsp-aX064",
      "Série 100% Seguro – NR-35 Trabalho em Altura",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Análise de risco e condições impeditivas",
    "r": [
     "Todo trabalho em altura deve ser precedido de <b>análise de risco</b>. Atividades não rotineiras exigem também a <b>Permissão de Trabalho (PT)</b>, emitida e aprovada por responsável e disponível no local.",
     "A análise deve considerar: local e entorno, isolamento e sinalização, sistemas e pontos de ancoragem, condições meteorológicas, seleção e inspeção dos sistemas de proteção, risco de queda de materiais, trabalhos simultâneos, riscos adicionais e o plano de emergência e resgate.",
     "<b>Condições impeditivas</b> são situações que impedem a execução ou exigem a interrupção do trabalho: chuva, vento forte, descarga atmosférica, falta de iluminação, mal súbito, ancoragem não confiável, entre outras."
    ],
    "k": [
     "Mudou a condição? Pare e reavalie.",
     "A PT tem validade limitada à duração da atividade e restrita ao turno.",
     "Quem não está em condições de saúde não sobe — e tem o dever de comunicar."
    ],
    "v": [
     [
      "mvOpzyyS_ag",
      "Segurança no Trabalho – Quedas",
      "CBIC",
      "orientação"
     ]
    ]
   },
   {
    "t": "Riscos potenciais e medidas de prevenção e controle",
    "r": [
     "Além da queda do trabalhador, o trabalho em altura envolve queda de materiais e ferramentas, choque elétrico com redes próximas, ventos, superfícies frágeis (telhas, forros), aberturas no piso e o próprio uso incorreto de escadas.",
     "As medidas devem seguir a hierarquia: primeiro eliminar a necessidade de subir; depois proteger coletivamente (guarda-corpo, plataforma, rede); por último, proteção individual."
    ],
    "k": [
     "Telhados: nunca pisar diretamente em telha — usar passarelas e linha de vida.",
     "Escadas portáteis: inclinação correta, apoio firme, três pontos de contato e amarração (Anexo III da NR-35).",
     "Ferramentas amarradas e área abaixo isolada e sinalizada."
    ],
    "v": [
     [
      "rhbDbR9Z47g",
      "Napo – Trabalho em altura (episódio completo)",
      "Napo (EU-OSHA)",
      "orientação"
     ],
     [
      "YprfKHcZOYc",
      "Série 100% Seguro – Escadas Portáteis",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Sistemas, equipamentos e procedimentos de proteção coletiva",
    "r": [
     "O Sistema de Proteção Coletiva contra Quedas (SPCQ) tem prioridade: <b>guarda-corpo e rodapé</b>, fechamento de aberturas, plataformas de trabalho, andaimes montados conforme projeto e redes de proteção.",
     "Andaimes e plataformas elevatórias exigem montagem por pessoa capacitada, inspeção diária antes do uso e respeito à carga máxima."
    ],
    "k": [
     "Guarda-corpo: travessão superior, intermediário e rodapé, resistente à carga especificada.",
     "Plataforma elevatória: o trabalhador continua conectado ao ponto de ancoragem do cesto.",
     "Nunca remover proteção coletiva sem autorização e sem medida substituta."
    ],
    "v": [
     [
      "hVDsJFfbtvM",
      "Napo – Andaime seguro",
      "Napo (EU-OSHA)",
      "orientação"
     ],
     [
      "ooDU50FSOEM",
      "Série 100% Seguro – Andaimes e Escadas",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Equipamentos de proteção individual para trabalho em altura",
    "r": [
     "O Sistema de Proteção Individual contra Quedas (SPIQ) é formado por <b>sistema de ancoragem + elemento de ligação + equipamento de proteção individual</b> (cinturão tipo paraquedista).",
     "A seleção considera o <b>fator de queda</b> (relação entre a altura da queda e o comprimento do elemento de ligação) e a <b>zona livre de queda (ZLQ)</b> — o espaço necessário abaixo do trabalhador para que a queda seja contida sem que ele bata no nível inferior.",
     "Todos os componentes devem ter CA válido, ser compatíveis entre si e inspecionados antes de cada uso."
    ],
    "k": [
     "Prefira ancoragem acima da cabeça (fator de queda 0 a 1). Fator 2 exige absorvedor de energia adequado.",
     "Inspeção: fitas sem cortes ou desfiamento, costuras íntegras, fivelas e mosquetões sem deformação e travando.",
     "Equipamento que sofreu queda deve ser retirado de uso.",
     "Ajuste do cinturão: firme nas pernas e no tórax, argola dorsal entre as escápulas."
    ],
    "v": [
     [
      "MWWsVqE8KjY",
      "O uso do cinto de segurança",
      "Fundacentro",
      "orientação"
     ],
     [
      "fLfhgl-4w30",
      "Série 100% Seguro – Linha de Vida",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Acidentes típicos em trabalho em altura",
    "r": [
     "As quedas com diferença de nível estão entre as principais causas de acidentes graves e fatais no trabalho, especialmente na construção civil.",
     "Os cenários mais comuns: queda de telhado (telha que quebra), de escada portátil, de andaime sem guarda-corpo, por abertura no piso, de carroceria de caminhão e trabalhador conectado a ponto de ancoragem inadequado."
    ],
    "k": [
     "Em quase todos os casos houve falha de planejamento: sem análise de risco, sem proteção coletiva, sem ancoragem ou com SPIQ mal utilizado.",
     "\"É rapidinho\" e \"sempre fiz assim\" aparecem repetidamente nas investigações."
    ],
    "v": [
     [
      "UEGTItPUgdA",
      "Quedas de altura",
      "Fundacentro",
      "orientação"
     ],
     [
      "ZN8b5TMVHio",
      "Acidente: caso real",
      "Tribunal Superior do Trabalho",
      "acidente"
     ],
     [
      "6b8rBjd4_3s",
      "Trabalhador sofre descarga elétrica, cai de poste e fica ferido",
      "RedeTV Umuarama",
      "acidente"
     ]
    ]
   },
   {
    "t": "Condutas em emergência, noções de resgate e primeiros socorros",
    "r": [
     "A empresa deve ter <b>plano de emergência e resgate</b> para cada cenário de trabalho em altura, com equipe treinada e equipamentos disponíveis no local, antes de iniciar a atividade.",
     "Um trabalhador suspenso pelo cinturão após uma queda corre risco de <b>síndrome da suspensão inerte</b>: o sangue se acumula nas pernas e, em poucos minutos, pode haver perda de consciência e morte. O resgate precisa ser rápido."
    ],
    "k": [
     "Acionar o resgate imediatamente; não esperar o Corpo de Bombeiros se a equipe interna é treinada.",
     "Enquanto suspenso e consciente, a vítima deve movimentar as pernas e usar o estribo/fita de alívio.",
     "Após o resgate, posicionar a vítima conforme orientação de primeiros socorros e encaminhar para avaliação médica."
    ],
    "v": [
     [
      "XuRMyuJwY_A",
      "Homem é resgatado em poste",
      "Jornal da Manhã – Joinville",
      "acidente"
     ],
     [
      "Zqecghkdb40",
      "Série 100% Seguro – Primeiros Socorros",
      "SESI",
      "orientação"
     ]
    ]
   }
  ]
 },
 "nr06": {
  "categoria": "nr",
  "sigla": "NR 06",
  "titulo": "Equipamentos de Proteção Individual – EPI",
  "carga": "4 horas/aula",
  "cor": "#10B981",
  "icone": "🦺",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-06 com redação da Portaria MTP nº 2.175/2022, alterada pela Portaria MTE nº 57/2025 (item 6.9.4)."
   ],
   [
    "Certificado de Aprovação",
    "Procedimentos de emissão e validade do CA na Portaria MTP nº 672/2021 (alterada pela Portaria MTE nº 122/2025)."
   ],
   [
    "Periodicidade",
    "A NR-06 não fixa validade para o treinamento. Vale o prazo definido pela empresa no PGR (NR-01, item 1.7.1.2.2) e sempre que mudar o EPI ou o risco."
   ]
  ],
  "modulos": [
   {
    "t": "Introdução às Normas Regulamentadoras e ao tema de EPI",
    "r": [
     "As Normas Regulamentadoras (NRs) estabelecem requisitos mínimos de segurança e saúde no trabalho. A NR-01 traz as disposições gerais e o Gerenciamento de Riscos Ocupacionais (GRO); as demais tratam de temas específicos.",
     "A NR-06 define o que é EPI, quem fornece, quem usa, como é aprovado (CA) e as responsabilidades de cada parte."
    ],
    "k": [
     "O EPI é a <b>última barreira</b>: só entra quando medidas de eliminação, substituição, engenharia e administrativas não bastam ou estão sendo implantadas.",
     "Hierarquia de controle (NR-01): eliminar → substituir → proteção coletiva → medidas administrativas → EPI."
    ],
    "v": [
     [
      "R7VpzTROE6s",
      "EPI – Equipamentos de Proteção Individual",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Conceito de EPI, EPI conjugado e suas aplicações",
    "r": [
     "<b>EPI</b> é o dispositivo ou produto de uso individual utilizado pelo trabalhador, concebido e fabricado para oferecer proteção contra os riscos ocupacionais existentes no ambiente de trabalho (6.3.1).",
     "<b>EPI conjugado</b> é o que reúne mais de um tipo de proteção, fabricado para uso simultâneo — por exemplo, capacete com protetor auditivo e protetor facial acoplados."
    ],
    "k": [
     "Só pode ser comercializado e utilizado EPI com <b>Certificado de Aprovação (CA)</b> emitido pelo órgão nacional competente.",
     "Uniforme comum não é EPI. Vestimenta só é EPI quando projetada para um risco específico e possui CA."
    ],
    "v": [
     [
      "bLi57TQ573w",
      "Série 100% Seguro – Equipamentos de Proteção Individual",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Riscos ocupacionais que exigem a utilização de EPI",
    "r": [
     "A necessidade do EPI vem do inventário de riscos do PGR. Para cada risco identificado (ruído, poeira, produto químico, impacto, corte, queda, calor, eletricidade, agentes biológicos), avalia-se se as medidas coletivas são suficientes; se não forem, o EPI é definido para aquela função e atividade."
    ],
    "k": [
     "Riscos físicos: ruído, calor, frio, radiações, vibração.",
     "Riscos químicos: poeiras, fumos, névoas, gases, vapores, contato com a pele.",
     "Riscos biológicos: vírus, bactérias, fungos.",
     "Riscos de acidentes: impacto, corte, perfuração, projeção de partículas, queda, choque elétrico."
    ],
    "v": [
     [
      "_UlhgLBurPI",
      "Série 100% Seguro – EPI (parte 1)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Responsabilidades da organização (empregador) – item 6.5",
    "r": [
     "Cabe à organização, entre outras obrigações (6.5.1):<ul><li>selecionar o EPI adequado ao risco, ouvidos os trabalhadores e a CIPA/nomeado;</li><li>fornecer <b>gratuitamente</b> o EPI adequado e em perfeito estado;</li><li>exigir o uso;</li><li>orientar e treinar sobre uso, guarda e conservação;</li><li>substituir imediatamente quando danificado ou extraviado;</li><li>responsabilizar-se pela higienização e manutenção periódica, quando aplicável;</li><li>registrar o fornecimento (ficha, livro ou sistema eletrônico);</li><li>comunicar ao órgão competente qualquer irregularidade observada.</li></ul>"
    ],
    "k": [
     "A ficha de EPI assinada é a prova do fornecimento e do treinamento.",
     "EPI descartável e creme de proteção podem ter registro simplificado, conforme a norma."
    ],
    "v": [
     [
      "Z87kcvTF3iU",
      "EPI na indústria da construção",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Responsabilidades do trabalhador – item 6.6",
    "r": [
     "Cabe ao trabalhador, quanto ao EPI (6.6.1):<ul><li>usar o EPI apenas para a finalidade a que se destina;</li><li>responsabilizar-se pela limpeza, guarda e conservação;</li><li>comunicar à organização quando o EPI ficar impróprio para uso;</li><li>cumprir as determinações da organização sobre o uso adequado.</li></ul>",
     "A recusa injustificada ao uso do EPI fornecido constitui <b>ato faltoso</b> (CLT, art. 158, parágrafo único)."
    ],
    "k": [
     "EPI guardado no armário não protege ninguém.",
     "Percebeu dano, desgaste ou desconforto que impeça o uso? Comunique e peça a troca."
    ],
    "v": [
     [
      "VXS09WHfKCI",
      "Série 100% Seguro – EPI (parte 2)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Processo de seleção de EPI: critérios, adequação e compatibilidade",
    "r": [
     "A seleção deve considerar (6.5.2): a atividade exercida; as medidas de prevenção existentes; a eficácia do EPI para o risco; as normas técnicas; as exigências de outras NRs; a adequação ao trabalhador (tamanho, conforto) e a <b>compatibilidade</b> quando vários EPIs são usados juntos.",
     "O trabalhador deve participar: EPI desconfortável tende a ser abandonado."
    ],
    "k": [
     "Pessoas com deficiência devem ter EPI adaptado às suas condições.",
     "Óculos + respirador + protetor auricular: testar juntos para garantir vedação e conforto.",
     "Consultar o CA e o manual do fabricante antes de comprar."
    ],
    "v": []
   },
   {
    "t": "Uso, ajuste, conservação, guarda, higienização, manutenção e substituição",
    "r": [
     "O EPI só protege se for <b>usado corretamente durante todo o tempo de exposição</b>. Protetor auricular mal inserido ou respirador com barba sob a vedação perdem grande parte da eficácia.",
     "Guarda em local limpo e seco, longe de produtos químicos e do sol; higienização conforme o fabricante; substituição quando danificado, vencido ou ao fim da vida útil."
    ],
    "k": [
     "Protetor auditivo tipo plug: puxar a orelha para cima e para trás, inserir e segurar alguns segundos.",
     "Respirador PFF: fazer o teste de vedação a cada colocação; barba impede a vedação.",
     "Não emprestar EPI de uso pessoal."
    ],
    "v": [
     [
      "rFXKpezKo_4",
      "EPI – Proteção auricular",
      "Fundacentro",
      "orientação"
     ],
     [
      "W4_7Y-3ty5c",
      "EPI – Proteção respiratória",
      "Fundacentro",
      "orientação"
     ],
     [
      "j-pNsWlPa2E",
      "Orientações sobre o uso da máscara PFF2/N95",
      "SESI MS",
      "orientação"
     ],
     [
      "rgyFh9vqsoc",
      "Teste de vedação da máscara PFF2",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Limitações de proteção e importância do CA",
    "r": [
     "Todo EPI tem limites: um protetor auricular tem atenuação definida, uma luva protege contra determinados agentes e não outros, um respirador tem fator de proteção e tipo de filtro específicos.",
     "O <b>Certificado de Aprovação (CA)</b> comprova que o modelo foi avaliado. O número do CA deve estar gravado no EPI e pode ser consultado no sistema oficial do MTE. A validade do CA não se confunde com a validade (vida útil) do produto."
    ],
    "k": [
     "Consultar o CA: tipo de proteção aprovada, restrições e laudo.",
     "Luva \"multiuso\" pode não proteger contra o produto químico usado.",
     "O manual do fabricante traz as limitações e a vida útil."
    ],
    "v": []
   },
   {
    "t": "Principais tipos de EPI (Anexo I da NR-06)",
    "r": [
     "O Anexo I da NR-06 lista os EPIs por parte do corpo protegida:<ul><li><b>Cabeça</b>: capacete, capuz;</li><li><b>Olhos e face</b>: óculos, protetor facial, máscara de solda;</li><li><b>Auditiva</b>: protetor circum-auricular (concha) e de inserção (plug);</li><li><b>Respiratória</b>: peças semifaciais e faciais filtrantes, respiradores com filtro, de adução de ar;</li><li><b>Tronco</b>: vestimentas e aventais;</li><li><b>Membros superiores</b>: luvas, mangas, cremes de proteção;</li><li><b>Membros inferiores</b>: calçados, perneiras, meias;</li><li><b>Corpo inteiro</b>: macacões e vestimentas de corpo inteiro;</li><li><b>Contra quedas com diferença de nível</b>: cinturão tipo paraquedista, talabarte, trava-quedas.</li></ul>"
    ],
    "k": [
     "Cada EPI deve ser escolhido para o risco específico da atividade.",
     "Os vídeos abaixo mostram casos reais em que o EPI evitou lesões graves."
    ],
    "v": [
     [
      "2eSjz-lhjqA",
      "Eletricista é salvo de acidente por uso de EPI",
      "Itatiaia",
      "acidente"
     ],
     [
      "5rTonmJYPmw",
      "Óculos de proteção salva mecânico de ficar cego",
      "SBT News",
      "acidente"
     ],
     [
      "WbpXAFxVfJg",
      "EPI – Proteção para a cabeça",
      "Fundacentro",
      "orientação"
     ],
     [
      "qb1smbi1lVM",
      "EPI – Proteção para as mãos",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Registros e controle do fornecimento, uso e conservação",
    "r": [
     "A organização deve registrar o fornecimento de EPI ao trabalhador, podendo usar livros, fichas ou sistema eletrônico, inclusive com biometria (6.5.1 h e 6.5.3).",
     "O controle deve permitir saber <b>qual EPI, com qual CA, foi entregue a quem e quando</b>, além das trocas e do treinamento realizado."
    ],
    "k": [
     "Ficha de EPI: nome, função, EPI, nº do CA, quantidade, data de entrega e assinatura.",
     "Guardar os registros: são prova em fiscalização e em ações trabalhistas.",
     "Inspeções periódicas de uso ajudam a corrigir desvios antes do acidente."
    ],
    "v": []
   }
  ]
 },
 "nr33sup": {
  "categoria": "nr",
  "sigla": "NR 33 Supervisor",
  "titulo": "Espaços Confinados – Supervisor de Entrada",
  "carga": "40 horas · supervisor",
  "cor": "#0E7490",
  "icone": "🕳️",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-33 com redação da Portaria MTP nº 1.690/2022 (em vigor desde 2023)."
   ],
   [
    "Capacitação",
    "Supervisor de entrada: 40 h. Trabalhador autorizado e vigia: 16 h. Capacitação periódica anual de 8 h para todos."
   ],
   [
    "Antes de entrar",
    "Nenhuma entrada sem Permissão de Entrada e Trabalho (PET) emitida pelo supervisor, avaliação da atmosfera e vigia posicionado."
   ]
  ],
  "aviso2027": "Os módulos 7 a 10 completam o conteúdo exigido pela NR-33 para o supervisor de entrada, além dos itens comuns ao trabalhador autorizado e vigia.",
  "modulos": [
   {
    "t": "Definições",
    "r": [
     "<b>Espaço confinado</b> é qualquer área ou ambiente não projetado para ocupação humana contínua, com meios limitados de entrada e saída, em que existe ou pode existir atmosfera perigosa (deficiência ou enriquecimento de oxigênio, gases tóxicos ou inflamáveis).",
     "Pessoas envolvidas: <b>trabalhador autorizado</b> (entra no espaço), <b>vigia</b> (fica do lado de fora, acompanha e aciona o resgate), <b>supervisor de entrada</b> (avalia, emite e encerra a PET) e <b>equipe de emergência e salvamento</b>.",
     "<b>Atmosfera perigosa</b>: oxigênio abaixo de 19,5% ou acima de 23% em volume, gases ou vapores acima do limite de exposição, ou inflamáveis acima de 10% do limite inferior de explosividade (LIE)."
    ],
    "k": [
     "Espaço confinado não é só \"lugar apertado\": o perigo é a atmosfera e a dificuldade de sair.",
     "Na dúvida se o local é espaço confinado, trate como se fosse.",
     "Todo espaço confinado deve ter sinalização na entrada e ser mantido fechado ou bloqueado."
    ],
    "v": [
     [
      "0URO2Hr3Sc8",
      "Série 100% Seguro – Espaço Confinado",
      "SESI",
      "orientação"
     ],
     [
      "cxUgdEZSEC8",
      "Espaços confinados",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Reconhecimento, avaliação e controle dos riscos",
    "r": [
     "<b>Riscos atmosféricos</b>: falta de oxigênio (consumido por ferrugem, fermentação, combustão ou deslocado por gases inertes), gases tóxicos (H₂S, CO, amônia) e gases e vapores inflamáveis (metano, vapores de combustível).",
     "<b>Outros riscos</b>: engolfamento (grãos, areia, líquidos), energias não bloqueadas (agitadores, válvulas, bombas), temperatura, ruído, iluminação deficiente, quedas e agentes biológicos.",
     "O controle segue a ordem do PGR: eliminar a entrada quando possível; isolar e bloquear energias e linhas (raquetes, bloqueio e etiquetagem); ventilar; monitorar continuamente; usar EPI e proteção respiratória adequada."
    ],
    "k": [
     "A maioria das mortes acontece com quem entra para socorrer um colega sem equipamento.",
     "O ar pode parecer normal e ser fatal: só o detector diz o que tem lá dentro.",
     "Atmosfera muda durante o trabalho: o monitoramento é contínuo, não só na liberação."
    ],
    "v": [
     [
      "sozrwEq1ekM",
      "Dois trabalhadores morrem soterrados em silo",
      "TV Sorriso Record",
      "acidente"
     ],
     [
      "pgij_tqmwHc",
      "Trabalhadores morrem após contaminação por gás tóxico",
      "Record Brasília",
      "acidente"
     ]
    ]
   },
   {
    "t": "Funcionamento de equipamentos utilizados",
    "r": [
     "<b>Detector multigás</b>: mede O₂, LIE, H₂S e CO. Antes do uso: teste de resposta (bump test) e calibração em dia. Medir antes de entrar, de fora para dentro, em vários níveis (gases mais pesados embaixo, mais leves em cima).",
     "<b>Ventilação</b>: insuflamento ou exaustão mecânica com mangote, posicionada para não recircular o ar contaminado. Nunca ventilar com oxigênio puro.",
     "<b>Equipamentos de acesso e resgate</b>: tripé com guincho, cinturão paraquedista com ponto dorsal ou peitoral, iluminação e rádio intrinsecamente seguros quando houver risco de inflamáveis, e proteção respiratória adequada (ar mandado ou autônomo em atmosfera IPVS)."
    ],
    "k": [
     "Detector sem teste de resposta pode estar \"cego\".",
     "Alarme tocou: todos saem imediatamente, sem discussão.",
     "Máscara com filtro não fornece oxigênio."
    ],
    "v": [
     [
      "w1PlFv9Ee5M",
      "Série 100% Seguro – Espaços confinados (parte 1)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Procedimentos e utilização da Permissão de Entrada e Trabalho (PET)",
    "r": [
     "A <b>PET</b> é emitida pelo supervisor de entrada, para cada entrada e para cada espaço, e registra: espaço, objetivo, trabalhadores autorizados, vigia, perigos, medidas de isolamento e bloqueio, resultados das medições, equipamentos, procedimentos de resgate e validade (até o fim da jornada).",
     "Fluxo: avaliação prévia → isolamento e bloqueios → ventilação → medição → PET assinada → entrada com vigia → monitoramento → encerramento da PET e retirada de todos. A PET deve ficar disponível no local, e as cópias arquivadas.",
     "Qualquer mudança nas condições (alarme, alteração do serviço, saída do vigia) <b>suspende</b> a PET."
    ],
    "k": [
     "Sem PET, ninguém entra.",
     "O vigia não pode se afastar nem entrar no espaço.",
     "PET encerrada = espaço fechado e sinalizado."
    ],
    "v": [
     [
      "ButZj2q5qmw",
      "Série 100% Seguro – Espaços confinados (parte 2)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Noções de resgate e primeiros socorros",
    "r": [
     "O resgate deve estar <b>planejado antes da entrada</b>: equipe definida, equipamento montado (tripé, guincho, maca) e meio de comunicação com o SAMU (192) e o Corpo de Bombeiros (193).",
     "Prefira o <b>resgate sem entrada</b>, puxando o trabalhador pelo cabo preso ao cinturão. A entrada para salvamento só pode ser feita por equipe treinada e com proteção respiratória adequada.",
     "Primeiros socorros: levar a vítima para o ar livre, avaliar consciência e respiração, iniciar RCP se necessário e aguardar o socorro especializado."
    ],
    "k": [
     "Socorrista sem proteção respiratória vira a próxima vítima.",
     "Treine o resgate antes que ele seja necessário."
    ],
    "v": [
     [
      "Ziwvq-FSLzA",
      "Simulado de resgate em espaço confinado – salvamento em poço",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ],
     [
      "zuShSdXL2A0",
      "Salvamento terrestre – operações em espaço confinado",
      "Academia de Bombeiros – CBMMG",
      "orientação"
     ]
    ]
   },
   {
    "t": "Espaços confinados presentes: tanques, galerias, caixas de passagem, trocadores de calor, filtros, caldeiras, tubulações e caixas d'água",
    "r": [
     "<b>Tanques de água e de óleo</b>: resíduos e vapores, falta de oxigênio após limpeza ou pintura. <b>Galerias e caixas de passagem</b>: acúmulo de H₂S, metano e CO₂, risco de alagamento. <b>Trocadores de calor, filtros coletores e caldeiras</b>: calor residual, vapor, produtos químicos e energias não bloqueadas. <b>Tubulações</b>: entrada de produto por válvulas mal bloqueadas — exige raquete. <b>Caixas d'água</b>: falta de oxigênio e queda na abertura.",
     "Cada espaço da empresa deve estar no <b>cadastro de espaços confinados</b>, com seus perigos, pontos de acesso, forma de bloqueio e plano de resgate."
    ],
    "k": [
     "Conheça os espaços confinados do seu local de trabalho pelo nome.",
     "Caixa d'água e bueiro também matam."
    ],
    "v": [
     [
      "U0nUCDcUbnM",
      "Trabalhadores morrem após inalação de gás metano em tubulação de esgoto",
      "Sanca TV Jornalismo",
      "acidente"
     ]
    ]
   },
   {
    "t": "Identificação dos espaços confinados e cadastro",
    "r": [
     "O supervisor deve saber reconhecer um espaço confinado pelos critérios da NR-33 e manter o cadastro atualizado: localização, tipo, perigos, acessos, sinalização e procedimentos.",
     "Mudanças no processo (novo produto armazenado, nova abertura, obra) exigem nova avaliação."
    ],
    "k": [
     "Cadastro desatualizado é causa comum de entrada sem controle.",
     "Sinalização permanente em todos os acessos."
    ],
    "v": []
   },
   {
    "t": "Critérios de indicação e uso de equipamentos para controle de riscos",
    "r": [
     "Escolha do detector (sensores, faixa, alarmes), do sistema de ventilação (vazão, renovações de ar por hora), da proteção respiratória (purificador de ar só com oxigênio adequado e contaminante conhecido; ar mandado ou autônomo nas demais situações) e dos equipamentos de resgate.",
     "Em atmosfera potencialmente explosiva, todos os equipamentos elétricos devem ser certificados para a área classificada."
    ],
    "k": [
     "Equipamento escolhido pelo risco, não pelo que está disponível.",
     "Registre calibração e inspeção."
    ],
    "v": [
     [
      "qP-nae1cn5w",
      "Indicação de uso dos tipos de protetores respiratórios",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Práticas seguras, legislação e gestão",
    "r": [
     "Responsabilidades do supervisor: emitir e encerrar a PET, conferir medições, isolamentos e bloqueios, garantir o vigia e a equipe de resgate, e <b>cancelar a entrada</b> se as condições mudarem.",
     "Legislação: NR-33, NR-01 (GRO/PGR), NR-06 (EPI), NR-10 e NR-12 (bloqueio de energias), NR-35 (acesso vertical) e normas técnicas de detecção e ventilação."
    ],
    "k": [
     "O supervisor responde pela entrada que autorizou.",
     "Capacitação periódica anual de 8 h."
    ],
    "v": []
   },
   {
    "t": "Área classificada, proteção respiratória e plano de emergência",
    "r": [
     "<b>Área classificada</b>: local onde pode haver atmosfera explosiva; exige equipamentos com certificação Ex e controle de fontes de ignição.",
     "<b>Programa de Proteção Respiratória</b>: seleção, ensaio de vedação, treinamento e manutenção dos respiradores.",
     "<b>Plano de emergência e salvamento</b>: cenários, equipe, equipamentos, comunicação e simulados periódicos."
    ],
    "k": [
     "Simulado de resgate é obrigatório para quem planeja entradas.",
     "Fonte de ignição + atmosfera inflamável = explosão."
    ],
    "v": []
   }
  ]
 },
 "nr33trab": {
  "categoria": "nr",
  "sigla": "NR 33 Trabalhador",
  "titulo": "Espaços Confinados – Trabalhador Autorizado e Vigia",
  "carga": "16 horas · trabalhador e vigia",
  "cor": "#0891B2",
  "icone": "🕳️",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-33 com redação da Portaria MTP nº 1.690/2022 (em vigor desde 2023)."
   ],
   [
    "Capacitação",
    "Supervisor de entrada: 40 h. Trabalhador autorizado e vigia: 16 h. Capacitação periódica anual de 8 h para todos."
   ],
   [
    "Antes de entrar",
    "Nenhuma entrada sem Permissão de Entrada e Trabalho (PET) emitida pelo supervisor, avaliação da atmosfera e vigia posicionado."
   ]
  ],
  "modulos": [
   {
    "t": "Definições",
    "r": [
     "<b>Espaço confinado</b> é qualquer área ou ambiente não projetado para ocupação humana contínua, com meios limitados de entrada e saída, em que existe ou pode existir atmosfera perigosa (deficiência ou enriquecimento de oxigênio, gases tóxicos ou inflamáveis).",
     "Pessoas envolvidas: <b>trabalhador autorizado</b> (entra no espaço), <b>vigia</b> (fica do lado de fora, acompanha e aciona o resgate), <b>supervisor de entrada</b> (avalia, emite e encerra a PET) e <b>equipe de emergência e salvamento</b>.",
     "<b>Atmosfera perigosa</b>: oxigênio abaixo de 19,5% ou acima de 23% em volume, gases ou vapores acima do limite de exposição, ou inflamáveis acima de 10% do limite inferior de explosividade (LIE)."
    ],
    "k": [
     "Espaço confinado não é só \"lugar apertado\": o perigo é a atmosfera e a dificuldade de sair.",
     "Na dúvida se o local é espaço confinado, trate como se fosse.",
     "Todo espaço confinado deve ter sinalização na entrada e ser mantido fechado ou bloqueado."
    ],
    "v": [
     [
      "0URO2Hr3Sc8",
      "Série 100% Seguro – Espaço Confinado",
      "SESI",
      "orientação"
     ],
     [
      "cxUgdEZSEC8",
      "Espaços confinados",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Reconhecimento, avaliação e controle dos riscos",
    "r": [
     "<b>Riscos atmosféricos</b>: falta de oxigênio (consumido por ferrugem, fermentação, combustão ou deslocado por gases inertes), gases tóxicos (H₂S, CO, amônia) e gases e vapores inflamáveis (metano, vapores de combustível).",
     "<b>Outros riscos</b>: engolfamento (grãos, areia, líquidos), energias não bloqueadas (agitadores, válvulas, bombas), temperatura, ruído, iluminação deficiente, quedas e agentes biológicos.",
     "O controle segue a ordem do PGR: eliminar a entrada quando possível; isolar e bloquear energias e linhas (raquetes, bloqueio e etiquetagem); ventilar; monitorar continuamente; usar EPI e proteção respiratória adequada."
    ],
    "k": [
     "A maioria das mortes acontece com quem entra para socorrer um colega sem equipamento.",
     "O ar pode parecer normal e ser fatal: só o detector diz o que tem lá dentro.",
     "Atmosfera muda durante o trabalho: o monitoramento é contínuo, não só na liberação."
    ],
    "v": [
     [
      "sozrwEq1ekM",
      "Dois trabalhadores morrem soterrados em silo",
      "TV Sorriso Record",
      "acidente"
     ],
     [
      "pgij_tqmwHc",
      "Trabalhadores morrem após contaminação por gás tóxico",
      "Record Brasília",
      "acidente"
     ]
    ]
   },
   {
    "t": "Funcionamento de equipamentos utilizados",
    "r": [
     "<b>Detector multigás</b>: mede O₂, LIE, H₂S e CO. Antes do uso: teste de resposta (bump test) e calibração em dia. Medir antes de entrar, de fora para dentro, em vários níveis (gases mais pesados embaixo, mais leves em cima).",
     "<b>Ventilação</b>: insuflamento ou exaustão mecânica com mangote, posicionada para não recircular o ar contaminado. Nunca ventilar com oxigênio puro.",
     "<b>Equipamentos de acesso e resgate</b>: tripé com guincho, cinturão paraquedista com ponto dorsal ou peitoral, iluminação e rádio intrinsecamente seguros quando houver risco de inflamáveis, e proteção respiratória adequada (ar mandado ou autônomo em atmosfera IPVS)."
    ],
    "k": [
     "Detector sem teste de resposta pode estar \"cego\".",
     "Alarme tocou: todos saem imediatamente, sem discussão.",
     "Máscara com filtro não fornece oxigênio."
    ],
    "v": [
     [
      "w1PlFv9Ee5M",
      "Série 100% Seguro – Espaços confinados (parte 1)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Procedimentos e utilização da Permissão de Entrada e Trabalho (PET)",
    "r": [
     "A <b>PET</b> é emitida pelo supervisor de entrada, para cada entrada e para cada espaço, e registra: espaço, objetivo, trabalhadores autorizados, vigia, perigos, medidas de isolamento e bloqueio, resultados das medições, equipamentos, procedimentos de resgate e validade (até o fim da jornada).",
     "Fluxo: avaliação prévia → isolamento e bloqueios → ventilação → medição → PET assinada → entrada com vigia → monitoramento → encerramento da PET e retirada de todos. A PET deve ficar disponível no local, e as cópias arquivadas.",
     "Qualquer mudança nas condições (alarme, alteração do serviço, saída do vigia) <b>suspende</b> a PET."
    ],
    "k": [
     "Sem PET, ninguém entra.",
     "O vigia não pode se afastar nem entrar no espaço.",
     "PET encerrada = espaço fechado e sinalizado."
    ],
    "v": [
     [
      "ButZj2q5qmw",
      "Série 100% Seguro – Espaços confinados (parte 2)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Noções de resgate e primeiros socorros",
    "r": [
     "O resgate deve estar <b>planejado antes da entrada</b>: equipe definida, equipamento montado (tripé, guincho, maca) e meio de comunicação com o SAMU (192) e o Corpo de Bombeiros (193).",
     "Prefira o <b>resgate sem entrada</b>, puxando o trabalhador pelo cabo preso ao cinturão. A entrada para salvamento só pode ser feita por equipe treinada e com proteção respiratória adequada.",
     "Primeiros socorros: levar a vítima para o ar livre, avaliar consciência e respiração, iniciar RCP se necessário e aguardar o socorro especializado."
    ],
    "k": [
     "Socorrista sem proteção respiratória vira a próxima vítima.",
     "Treine o resgate antes que ele seja necessário."
    ],
    "v": [
     [
      "Ziwvq-FSLzA",
      "Simulado de resgate em espaço confinado – salvamento em poço",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ],
     [
      "zuShSdXL2A0",
      "Salvamento terrestre – operações em espaço confinado",
      "Academia de Bombeiros – CBMMG",
      "orientação"
     ]
    ]
   },
   {
    "t": "Espaços confinados presentes: tanques, galerias, caixas de passagem, trocadores de calor, filtros, caldeiras, tubulações e caixas d'água",
    "r": [
     "<b>Tanques de água e de óleo</b>: resíduos e vapores, falta de oxigênio após limpeza ou pintura. <b>Galerias e caixas de passagem</b>: acúmulo de H₂S, metano e CO₂, risco de alagamento. <b>Trocadores de calor, filtros coletores e caldeiras</b>: calor residual, vapor, produtos químicos e energias não bloqueadas. <b>Tubulações</b>: entrada de produto por válvulas mal bloqueadas — exige raquete. <b>Caixas d'água</b>: falta de oxigênio e queda na abertura.",
     "Cada espaço da empresa deve estar no <b>cadastro de espaços confinados</b>, com seus perigos, pontos de acesso, forma de bloqueio e plano de resgate."
    ],
    "k": [
     "Conheça os espaços confinados do seu local de trabalho pelo nome.",
     "Caixa d'água e bueiro também matam."
    ],
    "v": [
     [
      "U0nUCDcUbnM",
      "Trabalhadores morrem após inalação de gás metano em tubulação de esgoto",
      "Sanca TV Jornalismo",
      "acidente"
     ]
    ]
   }
  ]
 },
 "nr11": {
  "categoria": "nr",
  "sigla": "NR 11",
  "titulo": "Transporte, Movimentação e Armazenagem de Materiais – Módulo 02 Máquinas Pesadas",
  "carga": "8 horas/aula · máquinas pesadas",
  "cor": "#B45309",
  "icone": "🚜",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-11 (Portaria MTb nº 3.214/1978, com alterações, a última pela Portaria MTPS nº 505/2016). A norma está em revisão pela Comissão Tripartite; o texto atual continua valendo."
   ],
   [
    "Operador",
    "Equipamento motorizado só pode ser operado por trabalhador habilitado, treinado e identificado com cartão de identificação, com validade de um ano e revalidação condicionada a exame de saúde."
   ],
   [
    "Normas relacionadas",
    "NR-12 (máquinas autopropelidas e escavadeiras), NR-17 (levantamento manual de cargas), NR-18 (canteiros) e NR-01 (PGR)."
   ]
  ],
  "modulos": [
   {
    "t": "Introdução à Norma Regulamentadora NR-11",
    "r": [
     "A NR-11 trata da segurança na operação de elevadores, guindastes, transportadores industriais e máquinas transportadoras, no transporte manual de sacos e na armazenagem de materiais.",
     "Na prática ela convive com a NR-12 (máquinas) e com a NR-17 (ergonomia), e os riscos de cada operação devem estar no PGR da empresa."
    ],
    "k": [
     "Movimentar carga é uma das atividades que mais causa acidentes graves."
    ],
    "v": [
     [
      "kyCCS-OJiZ4",
      "Série 100% Seguro – Movimentação de cargas e pessoas",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Campo de aplicação da NR-11",
    "r": [
     "Aplica-se a todas as atividades com transporte, movimentação, armazenagem e manuseio de materiais, por meios mecânicos ou manuais, em qualquer ramo: indústria, comércio, logística, construção e agronegócio."
    ],
    "k": [
     "Vale tanto para a empilhadeira quanto para o carregamento manual de sacos."
    ],
    "v": []
   },
   {
    "t": "Manutenção dos cabos de aço",
    "r": [
     "Cabos de aço de equipamentos de içamento devem ser inspecionados antes do uso e periodicamente: arames rompidos, amassamentos, corrosão, dobras (\"gaiola de passarinho\"), desgaste e terminais danificados levam ao descarte.",
     "Respeitar a carga de trabalho, usar acessórios compatíveis (laços, manilhas, ganchos com trava) e lubrificar conforme o fabricante."
    ],
    "k": [
     "Cabo com defeito vai para o descarte, não para \"uso leve\".",
     "Nunca improvise emendas."
    ],
    "v": [
     [
      "pQ7oVUeKXIA",
      "Série 100% Seguro – Gruas (parte 1)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Manutenção de elevadores",
    "r": [
     "Elevadores de carga e de pessoas exigem manutenção periódica por empresa habilitada, registro em livro ou sistema, dispositivos de segurança testados (freio de emergência, limitadores, intertravamento das portas) e indicação da carga máxima.",
     "Nunca transportar pessoas em elevador exclusivo de carga."
    ],
    "k": [
     "Porta do elevador deve abrir só com a cabine no andar."
    ],
    "v": []
   },
   {
    "t": "Segurança com paleteiras elétricas",
    "r": [
     "Operador treinado; inspeção antes do uso (freio, botão de emergência, timão, bateria); velocidade reduzida; carga estável e dentro da capacidade; atenção a pedestres, rampas e pisos irregulares; recarga de bateria em local ventilado."
    ],
    "k": [
     "Pés fora da linha das rodas.",
     "Em rampas, carga voltada para cima."
    ],
    "v": []
   },
   {
    "t": "Segurança com empilhadeiras",
    "r": [
     "Operar somente com treinamento e cartão de identificação; checklist diário; cinto de segurança; garfos baixos ao circular; nunca elevar pessoas sem plataforma própria; respeitar a capacidade conforme o centro de carga; visibilidade ou sinaleiro em manobras; buzina em cruzamentos."
    ],
    "k": [
     "Empilhadeira tombou: fique dentro, segure firme e incline-se para o lado oposto.",
     "Ninguém debaixo de carga suspensa."
    ],
    "v": [
     [
      "Z5MKy8iYlic",
      "Jovem morre em acidente com empilhadeira em supermercado",
      "SBT News",
      "acidente"
     ],
     [
      "oKpXOBBghtM",
      "Caixas despencam de prateleira sobre cliente em mercado",
      "SBT News",
      "acidente"
     ]
    ]
   },
   {
    "t": "Segurança com máquinas pesadas",
    "r": [
     "Pá carregadeira, retroescavadeira, escavadeira, trator e caminhões fora de estrada: operador qualificado e autorizado, inspeção diária, cinto de segurança, estrutura de proteção contra capotamento (ROPS) e queda de objetos (FOPS), alarme de ré, área de giro isolada e comunicação com sinaleiro."
    ],
    "k": [
     "Ponto cego mata: contato visual com o operador antes de se aproximar.",
     "Subir e descer com três pontos de apoio."
    ],
    "v": [
     [
      "eZkHDQ3Y8LQ",
      "Série 100% Seguro – Segurança na operação de pá carregadeira",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Identificação dos operadores",
    "r": [
     "O operador de equipamento motorizado deve portar cartão de identificação com nome e fotografia, em local visível, com validade de um ano. A revalidação depende de exame de saúde completo, por conta do empregador."
    ],
    "k": [
     "Sem cartão válido, sem operação."
    ],
    "v": []
   },
   {
    "t": "Transporte de cargas manuais",
    "r": [
     "O peso máximo deve ser compatível com a capacidade do trabalhador e avaliado na análise ergonômica (NR-17). Distâncias, frequência, postura e pega influenciam o risco.",
     "Sempre que possível, usar meios mecânicos (carrinhos, talhas, paleteiras)."
    ],
    "k": [
     "Carga pesada demais divide-se ou leva-se com ajuda."
    ],
    "v": [
     [
      "ELAZlDuPnyY",
      "Série 100% Seguro – Transporte e levantamento de carga",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Cuidados básicos na movimentação de cargas manuais",
    "r": [
     "Avaliar o peso antes; aproximar a carga do corpo; dobrar os joelhos e manter a coluna reta; não girar o tronco com a carga; usar luvas e calçado de segurança; caminho livre e visibilidade."
    ],
    "k": [
     "Gire com os pés, não com a coluna."
    ],
    "v": [
     [
      "KLkAC_eN2Hw",
      "Napo – Alivie a carga",
      "Napo (EU-OSHA)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Princípios sobre amarração de cargas",
    "r": [
     "Carga transportada deve estar amarrada contra deslocamento frontal, lateral e traseiro: cintas com catraca de capacidade adequada, protetores de canto, calços e redes. Verificar centro de gravidade, distribuição do peso e altura máxima.",
     "No içamento: escolher laços e ângulos corretos (quanto mais aberto o ângulo, maior o esforço em cada perna), usar cabo-guia e afastar pessoas."
    ],
    "k": [
     "Reaperte as cintas após os primeiros quilômetros.",
     "Ângulo maior que 60° entre as pernas da linga multiplica o esforço."
    ],
    "v": []
   },
   {
    "t": "Segurança na operação de escavadeira hidráulica",
    "r": [
     "Verificar terreno e estabilidade; manter distância de redes elétricas aéreas e localizar interferências subterrâneas antes de escavar; isolar o raio de giro; não transportar pessoas na caçamba; escavações com taludes ou escoramento (NR-18); desembarque só com a caçamba apoiada no solo e máquina desligada."
    ],
    "k": [
     "Raio de giro isolado com cones e fita.",
     "Nunca usar a caçamba para içar carga sem dispositivo projetado para isso."
    ],
    "v": [
     [
      "1-c7NBw-vII",
      "Série 100% Seguro – Segurança na operação de escavadeiras",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Segurança na operação de retroescavadeira",
    "r": [
     "Patolas (estabilizadores) apoiadas antes de usar a retro; trocar de posição de operação com segurança; braço travado no deslocamento; atenção a valas e redes; velocidade compatível em vias públicas com sinalização e luzes."
    ],
    "k": [
     "Ninguém perto da caçamba ou dentro da vala durante a escavação."
    ],
    "v": [
     [
      "Ma-pWn2ekGQ",
      "Série 100% Seguro – Segurança na operação de retroescavadeira",
      "SESI",
      "orientação"
     ],
     [
      "mC2jcsQEL6o",
      "Homem é atingido por pá de retroescavadeira e cai em buraco",
      "Jornal da Record",
      "acidente"
     ]
    ]
   }
  ]
 },
 "nr12": {
  "categoria": "nr",
  "sigla": "NR 12",
  "titulo": "Segurança no Trabalho em Máquinas e Equipamentos",
  "carga": "16 horas/aula",
  "cor": "#475569",
  "icone": "⚙️",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-12 com redação da Portaria SEPRT nº 916/2019 e alterações posteriores, consolidada pelo MTE em 2025."
   ],
   [
    "Capacitação",
    "A operação, manutenção, inspeção e demais intervenções só podem ser feitas por trabalhador habilitado, qualificado, capacitado ou autorizado (item 12.16), com conteúdo mínimo do Anexo II e reciclagem quando houver mudança na máquina, no método ou após afastamento."
   ],
   [
    "Bloqueio de energias",
    "Toda intervenção exige máquina parada e energias bloqueadas e sinalizadas (NR-12 e NR-10)."
   ]
  ],
  "modulos": [
   {
    "t": "Módulo 1 – Introdução à NR-12",
    "r": [
     "A NR-12 define princípios e medidas de proteção para o trabalho em máquinas e equipamentos em todas as fases: projeto, fabricação, importação, uso, manutenção, transporte e descarte.",
     "Responsabilidades: o empregador adota as medidas de proteção e capacita; o trabalhador cumpre os procedimentos, não altera proteções e comunica falhas."
    ],
    "k": [
     "Máquina sem proteção não pode operar.",
     "A NR-12 vale para máquinas novas e usadas."
    ],
    "v": [
     [
      "OHobt6vi9_c",
      "Série 100% Seguro – Introdução à operação de máquinas",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Módulo 2 – Identificação de riscos e proteção",
    "r": [
     "Zonas de perigo: pontos de prensagem, esmagamento, corte, arraste, enrolamento e projeção de partes. Riscos elétricos, térmicos, ruído, vibração, poeira e ergonômicos.",
     "Hierarquia de proteção: medidas de projeto, proteções coletivas (fixas, móveis com intertravamento, dispositivos de segurança), medidas administrativas e, por fim, EPI."
    ],
    "k": [
     "Onde há movimento há zona de perigo.",
     "EPI não substitui proteção da máquina."
    ],
    "v": []
   },
   {
    "t": "Módulo 3 – Funcionamento e uso de proteções",
    "r": [
     "<b>Proteção fixa</b>: só removida com ferramenta. <b>Proteção móvel intertravada</b>: ao abrir, a máquina para. <b>Dispositivos de segurança</b>: cortinas de luz, scanners, comandos bimanuais, tapetes de segurança, relés de segurança e botões de parada de emergência.",
     "Todo dispositivo deve ser testado no início do turno conforme o procedimento."
    ],
    "k": [
     "Teste a parada de emergência no começo do dia.",
     "Proteção que atrapalha deve ser corrigida, não removida."
    ],
    "v": [
     [
      "HzkWg4vfSbA",
      "Dispositivos alternativos de proteção de máquinas",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Módulo 4 – Manutenção e remoção de proteções",
    "r": [
     "Proteções só são removidas para manutenção, por pessoa autorizada, com a máquina parada e energias bloqueadas. Antes de religar: recolocar todas as proteções, testar os dispositivos e liberar a área."
    ],
    "k": [
     "Nunca \"jumpear\" um intertravamento.",
     "Proteção reinstalada e testada antes do religamento."
    ],
    "v": []
   },
   {
    "t": "Módulo 5 – Medidas a serem tomadas em caso de falha nas proteções",
    "r": [
     "Falha de proteção ou dispositivo: parar a máquina, sinalizar como fora de uso, comunicar o responsável e só voltar a operar após o conserto e teste. Registrar a ocorrência."
    ],
    "k": [
     "Máquina com proteção defeituosa fica parada.",
     "Comunicar é obrigação de quem percebe."
    ],
    "v": []
   },
   {
    "t": "Módulo 6 – Princípios de segurança na operação de máquinas e equipamentos",
    "r": [
     "Inspeção pré-operacional, roupa justa, cabelo preso, sem adornos, luvas apenas quando não houver risco de enrolamento, posto organizado, iluminação adequada, comandos identificados e ao alcance, atenção total na operação."
    ],
    "k": [
     "Anel, relógio e manga solta podem puxar a mão para dentro.",
     "Distração é a fonte de grande parte dos acidentes."
    ],
    "v": [
     [
      "w8jcVbU_IUU",
      "Série 100% Seguro – Operação de máquinas (frigorífico)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Módulo 7 – Segurança em riscos mecânicos, elétricos e outros",
    "r": [
     "Mecânicos: transmissões, correias, engrenagens e eixos enclausurados. Elétricos: painéis fechados, aterramento, cabos protegidos, intervenção apenas por trabalhador autorizado (NR-10). Outros: superfícies quentes, fluidos sob pressão, ruído, vibração e produtos químicos."
    ],
    "k": [
     "Painel elétrico aberto é risco para todos ao redor."
    ],
    "v": [
     [
      "GKu9jhbNO70",
      "Série 100% Seguro – Ferramentas manuais elétricas",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Módulo 8 – Métodos de trabalho seguro",
    "r": [
     "Procedimentos escritos de operação, limpeza, ajuste, setup e manutenção; uso de ferramentas auxiliares (empurradores) para não colocar a mão na zona de perigo; ordem e limpeza; sinalização de segurança."
    ],
    "k": [
     "Limpeza e desobstrução também exigem máquina parada.",
     "Siga o procedimento, não o atalho."
    ],
    "v": [
     [
      "394vWGelTKU",
      "Napo – Manutenção segura (episódio completo)",
      "Napo (EU-OSHA)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Módulo 9 – Permissão de trabalho e sistema de bloqueio",
    "r": [
     "Bloqueio e etiquetagem: desligar, isolar todas as fontes (elétrica, pneumática, hidráulica, mecânica, térmica, gravidade), bloquear com cadeado pessoal, etiquetar, dissipar energias armazenadas e <b>testar a ausência de energia</b>. Cada trabalhador coloca o seu cadeado.",
     "Atividades não rotineiras exigem permissão de trabalho com análise de risco.",
     "<b>Conclusão e avaliação</b> do curso: revisão dos principais pontos e avaliação de aprendizagem."
    ],
    "k": [
     "Um cadeado por pessoa, uma chave por cadeado.",
     "Tentativa de partida antes de começar: confirme o bloqueio."
    ],
    "v": [
     [
      "G2ERlrWAmAE",
      "Napo – Bloqueio (lock out)",
      "Napo (EU-OSHA)",
      "orientação"
     ],
     [
      "UnYKkVV4AoQ",
      "Napo – Importância do bloqueio e sinalização",
      "Abracopel",
      "orientação"
     ]
    ]
   }
  ]
 },
 "nr18": {
  "categoria": "nr",
  "sigla": "NR 18",
  "titulo": "Básico em Segurança na Indústria da Construção",
  "carga": "4 horas/aula · básico",
  "cor": "#CA8A04",
  "icone": "🏗️",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-18 com redação da Portaria SEPRT nº 3.733/2020, alterada até a Portaria MTE nº 836/2026 (em vigor desde 29/06/2026: proteção contra queda de materiais e andaime multidirecional)."
   ],
   [
    "Capacitação",
    "Treinamento inicial básico de 4 h, presencial, antes do início das atividades, e periódico a cada 2 anos (Anexo I da NR-18)."
   ],
   [
    "Normas relacionadas",
    "NR-01 (PGR), NR-06, NR-10, NR-12, NR-35 e NR-33."
   ]
  ],
  "modulos": [
   {
    "t": "Condições e meio ambiente de trabalho",
    "r": [
     "O canteiro deve ter áreas de vivência (sanitários, vestiários, refeitório, água potável), organização e limpeza, circulação segura, iluminação, sinalização e instalações elétricas protegidas.",
     "Antes do início da obra, a empresa faz a comunicação prévia da obra ao MTE e mantém a documentação de SST no canteiro."
    ],
    "k": [
     "Canteiro limpo e organizado previne quedas e cortes."
    ],
    "v": [
     [
      "ATGBGiPYbh0",
      "NR-18",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Riscos inerentes às atividades desenvolvidas",
    "r": [
     "Queda de altura e de materiais, soterramento em escavações, choque elétrico, máquinas e ferramentas, movimentação de cargas, ruído, poeira (sílica), calor e esforço físico. As maiores causas de morte na construção são queda, choque elétrico e soterramento."
    ],
    "k": [
     "Escavação acima de 1,25 m exige talude ou escoramento."
    ],
    "v": [
     [
      "uELkvuGwayk",
      "Série especial acidente de trabalho – construção civil",
      "Tribunal Superior do Trabalho",
      "acidente"
     ],
     [
      "qydQxhYaJeA",
      "Morte de operário levanta alerta para segurança na construção",
      "SBT News",
      "acidente"
     ]
    ]
   },
   {
    "t": "Equipamentos de proteção coletiva (EPC) existentes no canteiro de obras",
    "r": [
     "Guarda-corpo com rodapé, telas, sistema de proteção contra queda de materiais, plataformas e bandejas, fechamento de aberturas no piso, linhas de vida, escoramento de valas, sinalização e isolamento, proteções de máquinas e quadros elétricos fechados."
    ],
    "k": [
     "Abertura no piso: fechada e sinalizada, sempre.",
     "Não retire guarda-corpo para \"facilitar\" o serviço."
    ],
    "v": [
     [
      "mvOpzyyS_ag",
      "Segurança no Trabalho – Quedas",
      "CBIC",
      "orientação"
     ],
     [
      "ooDU50FSOEM",
      "Série 100% Seguro – Andaimes e Escadas",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Uso adequado de Equipamentos de Proteção Individual (EPI)",
    "r": [
     "Capacete com jugular, óculos, protetor auditivo, luvas adequadas à tarefa, calçado de segurança, cinturão tipo paraquedista para trabalho em altura e proteção respiratória contra poeira. Todo EPI com CA válido, registrado na ficha e em bom estado."
    ],
    "k": [
     "EPI guardado não protege."
    ],
    "v": [
     [
      "WbpXAFxVfJg",
      "EPI – Proteção para a cabeça",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "O Programa de Gerenciamento de Riscos (PGR) do canteiro de obras",
    "r": [
     "O PGR da obra identifica os perigos de cada etapa, avalia os riscos e define as medidas de prevenção e o cronograma; deve ser elaborado por profissional legalmente habilitado e atualizado conforme a obra avança.",
     "O trabalhador deve conhecer os riscos da sua frente de trabalho e participar, comunicando situações perigosas e exercendo o direito de recusa diante de risco grave e iminente."
    ],
    "k": [
     "Pergunte quais riscos da sua tarefa estão no PGR."
    ],
    "v": [
     [
      "gHFXRZRZY1M",
      "Construindo segurança e saúde",
      "CBIC",
      "orientação"
     ]
    ]
   }
  ]
 },
 "nr20": {
  "categoria": "nr",
  "sigla": "NR 20",
  "titulo": "Inflamáveis e Combustíveis – Intermediário Classe II",
  "carga": "16 horas · intermediário classe II",
  "cor": "#EA580C",
  "icone": "⛽",
  "vigencia": [
   [
    "Texto em vigor",
    "NR-20 com redação da Portaria SEPRT nº 1.360/2019 e alterações posteriores (inclusive a Portaria MTE nº 60/2025, que alterou o Anexo III)."
   ],
   [
    "Capacitação",
    "Curso intermediário para trabalhadores de instalações classe II que atuam em manutenção e inspeção ou operação: carga horária mínima de 14 h na norma (este curso tem 16 h), com atualização a cada 2 anos."
   ],
   [
    "Normas relacionadas",
    "NR-01 (PGR), NR-10 (áreas classificadas), NR-23 (incêndio), NR-26 (sinalização e FDS) e NR-33/NR-34."
   ]
  ],
  "modulos": [
   {
    "t": "Introdução",
    "r": [
     "A NR-20 estabelece requisitos para a gestão da segurança no trabalho com inflamáveis e combustíveis em todas as etapas: extração, produção, armazenamento, transferência, manuseio e manipulação."
    ],
    "k": [
     "Inflamável mal controlado causa incêndios, explosões e mortes em segundos."
    ],
    "v": [
     [
      "eh7mMigiVEo",
      "Fundacentro entrevista: segurança com inflamáveis",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Abrangência",
    "r": [
     "Aplica-se às instalações que extraem, produzem, armazenam, transferem, manuseiam e manipulam inflamáveis e líquidos combustíveis, além de postos de serviço e atividades com gases inflamáveis. Pequenas quantidades e usos domésticos têm regras próprias na norma."
    ],
    "k": [
     "Vale para quase toda empresa que armazena ou manuseia inflamáveis, não só para refinarias."
    ],
    "v": []
   },
   {
    "t": "Definições",
    "r": [
     "<b>Líquido inflamável</b>: ponto de fulgor ≤ 60 °C. <b>Líquido combustível</b>: ponto de fulgor > 60 °C e ≤ 93 °C. <b>Gás inflamável</b>: inflamável com o ar a 20 °C e pressão normal.",
     "<b>Ponto de fulgor</b>: menor temperatura em que o líquido libera vapor suficiente para inflamar com uma fonte de ignição. <b>Limites de inflamabilidade</b> (LII/LSI): faixa de concentração em que a mistura com ar queima."
    ],
    "k": [
     "Quem pega fogo é o vapor, não o líquido."
    ],
    "v": []
   },
   {
    "t": "Classificação das instalações",
    "r": [
     "A NR-20 classifica as instalações em <b>classe I, II e III</b> conforme a atividade e a quantidade armazenada; a classe define o tipo de curso exigido e os requisitos de projeto, prontuário e análise de riscos.",
     "Classe II inclui, por exemplo, engarrafadoras de gases inflamáveis, transporte dutoviário e armazenamentos de maior porte definidos na tabela da norma."
    ],
    "k": [
     "A classe da instalação define o curso exigido de cada trabalhador."
    ],
    "v": []
   },
   {
    "t": "Inflamáveis: características, propriedades, perigos e riscos",
    "r": [
     "Vapores geralmente mais pesados que o ar (acumulam em valas e porões), eletricidade estática em transferências, BLEVE em recipientes de gás aquecidos, toxicidade (benzeno, solventes) e riscos ambientais."
    ],
    "k": [
     "Vapor escorre pelo chão até encontrar uma fonte de ignição."
    ],
    "v": [
     [
      "3-uCLlJgzzo",
      "Explosão em posto deixa um morto e 21 feridos",
      "Band Jornalismo",
      "acidente"
     ]
    ]
   },
   {
    "t": "Controles coletivo e individual para trabalhos com inflamáveis",
    "r": [
     "Coletivos: ventilação, contenção (bacias), detecção de gases, aterramento e equipotencialização, equipamentos certificados para área classificada, sinalização. Individuais: roupas antichama, luvas e óculos adequados ao produto, proteção respiratória quando indicada."
    ],
    "k": [
     "Aterre antes de transferir."
    ],
    "v": []
   },
   {
    "t": "Fontes de ignição e seu controle",
    "r": [
     "Chamas, faíscas de solda e esmerilhamento, superfícies quentes, equipamentos elétricos comuns, eletricidade estática, celulares, veículos, cigarro e atrito. Controle: proibição de fumar, PT para trabalho a quente, equipamentos Ex, aterramento, ferramentas antifaiscantes quando indicado."
    ],
    "k": [
     "Celular é fonte de ignição em área classificada."
    ],
    "v": [
     [
      "V6VPSmAB36c",
      "Cigarro provoca incêndio em posto de gasolina",
      "Band Jornalismo",
      "acidente"
     ]
    ]
   },
   {
    "t": "Conhecimento e utilização dos sistemas de segurança contra incêndio com inflamáveis",
    "r": [
     "Extintores de pó e espuma, sistemas de espuma, resfriamento de tanques com água, hidrantes, detectores e alarmes. Incêndio em líquido inflamável não se apaga com jato d'água direto."
    ],
    "k": [
     "Água em jato sobre líquido em chamas espalha o fogo."
    ],
    "v": []
   },
   {
    "t": "Procedimentos básicos em situações de emergência com inflamáveis",
    "r": [
     "Vazamento: eliminar fontes de ignição, isolar a área, conter com material absorvente, ventilar, acionar a brigada. Incêndio: alarme, abandono conforme o plano, combate só por pessoas treinadas."
    ],
    "k": [
     "Primeiro isole e avise; depois combata, se for seguro."
    ],
    "v": [
     [
      "MHxdhdnEjAg",
      "Bombeiros apagam incêndio em depósito de combustíveis em Santos",
      "TV Brasil",
      "acidente"
     ]
    ]
   },
   {
    "t": "Estudo da Norma Regulamentadora nº 20",
    "r": [
     "Estrutura da norma: projeto da instalação, segurança na construção e montagem, operação, manutenção e inspeção, análise de riscos, capacitação, prevenção e controle de vazamentos, plano de resposta a emergências, prontuário da instalação e comunicação de ocorrências."
    ],
    "k": [
     "Conheça o prontuário e o plano de emergência da sua instalação."
    ],
    "v": []
   },
   {
    "t": "Metodologia e análise de riscos: conceitos e exercícios práticos",
    "r": [
     "Ferramentas: APR (análise preliminar de riscos), HAZOP, What-if e checklists. Exercício: identificar perigos de uma descarga de caminhão-tanque, suas causas, consequências e salvaguardas."
    ],
    "k": [
     "Pergunte \"e se…?\" em cada etapa da tarefa."
    ],
    "v": []
   },
   {
    "t": "Permissão para trabalho com inflamáveis",
    "r": [
     "Atividades não rotineiras de manutenção e inspeção em áreas com inflamáveis exigem permissão de trabalho com análise de riscos, medições, bloqueios, responsáveis e validade, conforme procedimento da instalação."
    ],
    "k": [
     "Atividade não rotineira em área com inflamáveis só com permissão de trabalho."
    ],
    "v": []
   },
   {
    "t": "Acidentes com inflamáveis e combustíveis",
    "r": [
     "Casos reais mostram a mesma sequência: vazamento ou vapor não detectado, fonte de ignição não controlada e falta de procedimento. Investigar e divulgar lições aprendidas é exigência da norma."
    ],
    "k": [
     "Pequeno vazamento ignorado vira grande incêndio."
    ],
    "v": [
     [
      "pOYsuZL40Us",
      "Fantástico: imagens mostram fábrica pouco antes de explosão no Paraná",
      "g1",
      "acidente"
     ],
     [
      "2J1DJQw2BbE",
      "Incêndio atinge indústria de solventes em Itaquaquecetuba",
      "SBT News",
      "acidente"
     ]
    ]
   },
   {
    "t": "Números de emergência",
    "r": [
     "Corpo de Bombeiros <b>193</b> · SAMU <b>192</b> · Polícia Militar <b>190</b> · Defesa Civil <b>199</b> · Polícia Rodoviária Federal <b>191</b>. No Espírito Santo, emergências ambientais também podem ser comunicadas ao órgão ambiental estadual.",
     "Tenha no plano de emergência os telefones internos da brigada e da distribuidora de energia e gás."
    ],
    "k": [
     "Telefones de emergência afixados em local visível."
    ],
    "v": []
   }
  ]
 },
 "nr34": {
  "categoria": "nr",
  "sigla": "NR 34",
  "titulo": "Trabalho a Quente",
  "carga": "8 horas",
  "cor": "#DC2626",
  "icone": "🔥",
  "vigencia": [
   [
    "Base legal",
    "NR-34 (Portaria SIT nº 200/2011, com alterações até a Portaria MTP nº 4.219/2022), item 34.5 e Anexo I – capacitação para trabalho a quente. Fora da indústria naval, aplicam-se também a NR-18 (construção), a NR-20 (inflamáveis) e a NR-01 (PGR)."
   ],
   [
    "Definição",
    "Trabalho a quente: soldagem, goivagem, esmerilhamento, corte ou outras atividades que possam gerar fontes de ignição, como aquecimento, centelha ou chama (item 34.5.1)."
   ],
   [
    "Antes de começar",
    "Permissão de trabalho, inspeção do local, medição de inflamáveis quando houver risco, isolamento da área e observador com extintor."
   ]
  ],
  "modulos": [
   {
    "t": "Conceitos e definições de trabalho a quente",
    "r": [
     "Trabalho a quente é toda atividade que gera calor, chama ou faísca capaz de iniciar um incêndio ou explosão: solda elétrica e oxiacetilênica, corte com maçarico ou plasma, esmerilhamento, goivagem e aquecimento.",
     "O <b>observador (vigia de fogo)</b> acompanha o serviço, mantém o extintor à mão e permanece no local após o término para detectar focos."
    ],
    "k": [
     "Faísca de esmerilhadeira viaja vários metros.",
     "Se pode gerar ignição, é trabalho a quente."
    ],
    "v": [
     [
      "y6S70MHRG6g",
      "Série 100% Seguro – Corte a quente e solda (parte 1)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Riscos envolvidos: incêndio, explosão, queimaduras e fumos",
    "r": [
     "Incêndio de materiais próximos; explosão em tanques, tambores e tubulações que contiveram inflamáveis; queimaduras por respingos e peças quentes; radiação ultravioleta (olhos e pele); fumos metálicos e gases tóxicos (manganês, zinco, cromo, ozônio, CO); choque elétrico."
    ],
    "k": [
     "Tanque \"vazio\" pode estar cheio de vapor inflamável.",
     "Galvanizado e inox liberam fumos mais tóxicos."
    ],
    "v": [
     [
      "WT9qtEv9uF8",
      "Soldador morre em explosão ao trabalhar em caminhão-tanque",
      "Grupo RIC",
      "acidente"
     ],
     [
      "vuKJLHt0FLs",
      "Dois operários morrem na explosão de tanque de combustível",
      "TV Brasil",
      "acidente"
     ]
    ]
   },
   {
    "t": "Medidas de prevenção e controle",
    "r": [
     "Remover ou proteger materiais combustíveis num raio seguro (mantas antichama); limpar, desgaseificar e inertizar recipientes; ventilação e exaustão local de fumos; equipamentos em bom estado; aterramento da máquina de solda; cilindros presos e com válvulas antirretrocesso."
    ],
    "k": [
     "Antes de soldar em recipiente: limpo, desgaseificado e medido."
    ],
    "v": []
   },
   {
    "t": "Permissão de Trabalho (PT)",
    "r": [
     "A PT registra o local, o serviço, os riscos, as medidas de controle, as medições, os responsáveis, o observador e a validade. É emitida antes do início e encerrada ao final, com inspeção do local."
    ],
    "k": [
     "Sem PT, sem trabalho a quente.",
     "Mudou a condição, suspende a PT."
    ],
    "v": []
   },
   {
    "t": "Inspeção prévia do local",
    "r": [
     "Verificar materiais combustíveis, aberturas no piso e paredes por onde faíscas podem passar, presença de inflamáveis, sistemas de detecção e combate, rotas de fuga e condições dos equipamentos.",
     "Quando houver possibilidade de atmosfera inflamável, medir com explosímetro: liberação só abaixo de 10% do limite inferior de explosividade."
    ],
    "k": [
     "Olhe também o andar de baixo e o outro lado da parede."
    ],
    "v": []
   },
   {
    "t": "Isolamento e sinalização da área",
    "r": [
     "Isolar com barreiras e biombos de solda (proteção de terceiros contra radiação e respingos), sinalizar com placas, controlar o acesso de pessoas e veículos."
    ],
    "k": [
     "Quem passa perto também precisa de proteção contra o arco."
    ],
    "v": []
   },
   {
    "t": "Equipamentos utilizados: solda, corte e outros",
    "r": [
     "Máquinas de solda com cabos íntegros e garras bem fixadas; conjuntos oxicorte com reguladores, mangueiras sem emendas improvisadas e válvulas contra retrocesso de chama; cilindros em pé, acorrentados, com capacete, longe de calor; esmerilhadeiras com coifa e disco adequado à rotação."
    ],
    "k": [
     "Nunca use óleo ou graxa em conexões de oxigênio.",
     "Teste de vazamento com água e sabão, nunca com chama."
    ],
    "v": [
     [
      "rv-b7VsQr4k",
      "Série 100% Seguro – Corte a quente e solda (parte 2)",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Sistemas de combate a incêndio",
    "r": [
     "Extintores adequados próximos (pó ABC ou CO₂ conforme o risco), hidrantes e mangueiras disponíveis, alarmes e detectores em funcionamento, observador treinado. Após o término, vigilância do local por tempo definido no procedimento."
    ],
    "k": [
     "Extintor ao lado, não no almoxarifado."
    ],
    "v": [
     [
      "3_XuSJveznY",
      "Uso do extintor",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Procedimentos em caso de emergência",
    "r": [
     "Princípio de incêndio: interromper o serviço, fechar gases, combater com extintor se for seguro, acionar o alarme e a brigada. Queimaduras: resfriar com água corrente. Acionar 193 e 192."
    ],
    "k": [
     "Feche a válvula do cilindro antes de qualquer coisa."
    ],
    "v": []
   },
   {
    "t": "Uso correto de EPIs e EPCs",
    "r": [
     "EPI: máscara de solda com filtro de tonalidade adequada, óculos sob a máscara, avental, mangas, perneiras e luvas de raspa, botina sem partes metálicas expostas, roupa de algodão ou antichama, proteção respiratória para fumos.",
     "EPC: biombos, exaustão local, mantas antichama, sinalização, extintores."
    ],
    "k": [
     "Roupa sintética derrete e gruda na pele.",
     "Filtro errado queima a retina mesmo sem dor imediata."
    ],
    "v": []
   }
  ]
 },
 "h2s": {
  "categoria": "complementar",
  "sigla": "H2S",
  "titulo": "Gás Sulfídrico (H₂S)",
  "carga": "8 horas/aula",
  "cor": "#A16207",
  "icone": "☠️",
  "vigencia": [
   [
    "Limites de exposição",
    "NR-15, Anexo 11: 8 ppm para jornada de até 48 h semanais. Referência internacional mais restritiva (ACGIH): 1 ppm média de 8 h e 5 ppm curta duração."
   ],
   [
    "Concentração IPVS",
    "100 ppm: imediatamente perigosa à vida ou à saúde (NIOSH). Acima disso só com equipamento autônomo de respiração."
   ],
   [
    "Normas relacionadas",
    "NR-01 (PGR), NR-09, NR-15, NR-33 (espaços confinados), NR-20 e NR-10 (áreas classificadas)."
   ]
  ],
  "modulos": [
   {
    "t": "Conceitos e definições do H₂S",
    "r": [
     "O sulfeto de hidrogênio (H₂S), ou gás sulfídrico, é um gás incolor, tóxico e inflamável, formado pela decomposição de matéria orgânica sem oxigênio e presente em processos industriais.",
     "Em baixas concentrações tem cheiro de ovo podre; em concentrações mais altas <b>paralisa o olfato</b> e o trabalhador deixa de sentir o cheiro justamente quando o risco aumenta."
    ],
    "k": [
     "Não confie no nariz: confie no detector.",
     "H₂S é tóxico e também inflamável."
    ],
    "v": []
   },
   {
    "t": "Onde é encontrado",
    "r": [
     "Redes de esgoto, estações de tratamento, poços de visita, galerias, fossas e lagoas de efluentes; petróleo e gás (poços, refino, tanques); curtumes, papel e celulose, indústria de alimentos e fertilizantes; silos e tanques com matéria orgânica; caminhões de limpeza de fossa."
    ],
    "k": [
     "Esgoto e matéria orgânica parada são as fontes mais comuns no dia a dia.",
     "Agitar o lodo libera H₂S de uma vez."
    ],
    "v": [
     [
      "U0nUCDcUbnM",
      "Trabalhadores morrem após inalação de gás metano em tubulação de esgoto",
      "Sanca TV Jornalismo",
      "acidente"
     ]
    ]
   },
   {
    "t": "Propriedades",
    "r": [
     "Mais pesado que o ar (densidade relativa ≈ 1,19): acumula em partes baixas, valas e fundos de tanques. Solúvel em água e liberado com agitação ou aquecimento. Inflamável entre cerca de 4% e 46% em volume no ar; a queima gera dióxido de enxofre (SO₂), também tóxico. Corrosivo para metais."
    ],
    "k": [
     "Meça sempre no ponto mais baixo.",
     "Vento e ventilação mudam a nuvem de gás a cada minuto."
    ],
    "v": []
   },
   {
    "t": "Perigos do H₂S",
    "r": [
     "Toxicidade aguda: bloqueia a respiração celular. Em altas concentrações causa perda de consciência em poucas respirações (\"knockdown\") e morte.",
     "Inflamabilidade e explosão em ambientes fechados; corrosão de equipamentos; formação de SO₂ na queima."
    ],
    "k": [
     "Um único respiro em alta concentração pode derrubar o trabalhador.",
     "Resgate sem proteção respiratória multiplica as vítimas."
    ],
    "v": [
     [
      "xjQxrglYegE",
      "Morre trabalhador que inalou gás tóxico em obra de saneamento",
      "TV Tambaú (SBT)",
      "acidente"
     ]
    ]
   },
   {
    "t": "Limites de exposição",
    "r": [
     "NR-15 (Anexo 11): 8 ppm. ACGIH: 1 ppm (média de 8 h) e 5 ppm (curta duração). Concentração IPVS: 100 ppm.",
     "Faixas usuais de alarme dos detectores: alarme baixo em 5 ppm a 10 ppm e alarme alto em 10 ppm a 15 ppm, conforme o procedimento da empresa."
    ],
    "k": [
     "Alarme tocou: saia contra o vento, para local alto.",
     "O limite legal não é zona segura para trabalhar sem controle."
    ],
    "v": []
   },
   {
    "t": "Efeitos na saúde causados pelo H₂S",
    "r": [
     "Baixas concentrações: irritação dos olhos e da garganta, dor de cabeça, náusea, tontura. Médias: perda do olfato, tosse, edema pulmonar. Altas: inconsciência súbita, parada respiratória e morte.",
     "Exposições repetidas podem causar conjuntivite, fadiga e problemas respiratórios."
    ],
    "k": [
     "Olhos irritados e dor de cabeça no trabalho são sinais de alerta."
    ],
    "v": []
   },
   {
    "t": "Ações para se proteger do H₂S",
    "r": [
     "Antes: identificar as fontes no PGR, monitorar continuamente, ventilar, bloquear e drenar linhas, planejar fuga e resgate.",
     "Durante: detector pessoal ligado na zona respiratória, sistema de parceiros (nunca sozinho), observar a direção do vento (biruta).",
     "Em vazamento: sair contra o vento e para local alto, avisar, não voltar para socorrer sem equipamento autônomo, acionar 193 e 192."
    ],
    "k": [
     "Rota de fuga definida antes de começar.",
     "Socorro só com respiração autônoma."
    ],
    "v": [
     [
      "EP5PKndtGmg",
      "Mortes por vazamento de gás alertam para cuidados",
      "SBT News",
      "acidente"
     ]
    ]
   },
   {
    "t": "EPIs e equipamentos de detecção do H₂S",
    "r": [
     "Detectores fixos e portáteis com sensor de H₂S (teste de resposta diário e calibração periódica), detectores multigás em espaços confinados.",
     "Proteção respiratória: respirador com filtro para gases ácidos apenas para baixas concentrações conhecidas e oxigênio normal; em concentração desconhecida, acima de IPVS ou em resgate, equipamento autônomo (SCBA) ou ar mandado com cilindro de fuga."
    ],
    "k": [
     "Filtro não protege em atmosfera sem oxigênio ou acima de IPVS.",
     "Detector descarregado é detector inexistente."
    ],
    "v": [
     [
      "qP-nae1cn5w",
      "Indicação de uso dos tipos de protetores respiratórios",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Áreas classificadas e atmosferas explosivas",
    "r": [
     "Onde há H₂S e outros gases inflamáveis, a área pode ser classificada (zonas 0, 1 e 2). Equipamentos elétricos e ferramentas devem ser certificados Ex; trabalho a quente exige PT, medição de explosividade e vigilância."
    ],
    "k": [
     "Celular, lanterna comum e ferramenta elétrica comum são fontes de ignição.",
     "Abaixo de 10% do LIE para liberar trabalho a quente."
    ],
    "v": [
     [
      "amMVOwFZX68",
      "Trabalhador morre após explosão em estação de tratamento de esgoto",
      "TV Sul",
      "acidente"
     ]
    ]
   }
  ]
 },
 "incendio": {
  "categoria": "emergencia",
  "sigla": "Combate a Incêndio",
  "titulo": "Combate a Princípio de Incêndio",
  "carga": "4 horas/aula · básico",
  "cor": "#B91C1C",
  "icone": "🧯",
  "vigencia": [
   [
    "Base legal",
    "NR-23 (Portaria MTP nº 2.769/2022): toda organização deve adotar medidas de prevenção contra incêndios conforme a legislação estadual e informar os trabalhadores sobre equipamentos, saídas e procedimentos."
   ],
   [
    "Espírito Santo",
    "Projetos, brigadas e vistorias seguem as normas técnicas do Corpo de Bombeiros Militar do ES (CBMES) e as normas da ABNT."
   ],
   [
    "Brigada",
    "A formação completa de brigadista segue a norma técnica estadual; este curso é o básico de princípio de incêndio."
   ]
  ],
  "modulos": [
   {
    "t": "Conceitos e definições do fogo e incêndio",
    "r": [
     "<b>Fogo</b> é uma reação química de combustão que libera calor e luz. <b>Incêndio</b> é o fogo fora de controle, que causa danos. <b>Princípio de incêndio</b> é a fase inicial, quando ainda pode ser combatido com extintores."
    ],
    "k": [
     "Os primeiros minutos decidem se é princípio de incêndio ou tragédia."
    ],
    "v": [
     [
      "TOAsK2Yf-Ow",
      "Teoria do fogo",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Tetraedro do fogo",
    "r": [
     "Para haver fogo são necessários: <b>combustível</b>, <b>comburente</b> (oxigênio), <b>calor</b> e <b>reação em cadeia</b>. Retirar qualquer um deles apaga o fogo."
    ],
    "k": [
     "Tirou um dos quatro elementos, o fogo apaga."
    ],
    "v": []
   },
   {
    "t": "Métodos de propagação do fogo",
    "r": [
     "<b>Condução</b>: pelo contato com materiais (vigas metálicas, paredes). <b>Convecção</b>: pela movimentação dos gases quentes e fumaça. <b>Irradiação</b>: por ondas de calor que atingem materiais à distância."
    ],
    "k": [
     "A fumaça mata mais que o fogo."
    ],
    "v": [
     [
      "OFxD-bGTDZs",
      "Propagação do fogo",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Pontos e temperaturas do fogo",
    "r": [
     "<b>Ponto de fulgor</b>: o combustível libera vapores que inflamam com chama externa, mas o fogo não se mantém. <b>Ponto de combustão</b>: a chama se mantém sozinha após a ignição. <b>Ponto de ignição</b> (autoignição): os vapores inflamam sem chama, só pelo calor."
    ],
    "k": [
     "Gasolina tem ponto de fulgor abaixo de zero: o vapor está sempre presente."
    ],
    "v": []
   },
   {
    "t": "Classes de incêndio",
    "r": [
     "<b>Classe A</b>: sólidos que queimam em superfície e profundidade (madeira, papel, tecido). <b>Classe B</b>: líquidos e gases inflamáveis. <b>Classe C</b>: equipamentos elétricos energizados. <b>Classe D</b>: metais pirofóricos (magnésio, titânio). <b>Classe K</b>: óleos e gorduras de cozinha."
    ],
    "k": [
     "Desenergizado, o equipamento elétrico vira classe A."
    ],
    "v": [
     [
      "yMkkqgmn0Fc",
      "Classes de incêndio",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Métodos de extinção do fogo",
    "r": [
     "<b>Resfriamento</b>: retira calor (água). <b>Abafamento</b>: retira oxigênio (espuma, CO₂, cobertor). <b>Isolamento</b>: retira o combustível (fechar a válvula de gás). <b>Quebra da reação em cadeia</b>: pó químico."
    ],
    "k": [
     "Feche o gás antes de combater."
    ],
    "v": [
     [
      "srrUbVAVOvU",
      "Métodos de extinção",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Tipos de extintores",
    "r": [
     "<b>Água</b> (classe A), <b>espuma mecânica</b> (A e B), <b>CO₂</b> (B e C), <b>pó químico BC</b>, <b>pó ABC</b> (A, B e C) e <b>classe K</b> (cozinhas). Uso: retirar o pino, testar, aproximar a favor do vento, dirigir o jato para a base das chamas em movimentos de varredura.",
     "Verificar sempre: lacre, manômetro na faixa verde, validade da recarga e acesso desobstruído."
    ],
    "k": [
     "Nunca água em equipamento energizado ou em óleo quente.",
     "Mantenha uma rota de fuga às suas costas."
    ],
    "v": [
     [
      "3_XuSJveznY",
      "Uso do extintor",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ],
     [
      "dUF3q7xcmCM",
      "Extintores de incêndio",
      "Corpo de Bombeiros do ES (CBMES)",
      "orientação"
     ]
    ]
   },
   {
    "t": "Telefones de emergência",
    "r": [
     "Corpo de Bombeiros <b>193</b> · SAMU <b>192</b> · Polícia Militar <b>190</b> · Defesa Civil <b>199</b>. Ao ligar: informe endereço completo, ponto de referência, o que está queimando, se há vítimas e um telefone de contato."
    ],
    "k": [
     "Primeiro acione o alarme e os bombeiros; depois combata, se for seguro."
    ],
    "v": [
     [
      "H2lxRSPO5p8",
      "Trabalhador ferido em incêndio de fábrica morre no hospital",
      "CNN Brasil",
      "acidente"
     ]
    ]
   }
  ]
 },
 "socorros": {
  "categoria": "emergencia",
  "sigla": "Primeiros Socorros",
  "titulo": "Primeiros Socorros – Básico",
  "carga": "4 horas/aula · básico",
  "cor": "#059669",
  "icone": "⛑️",
  "vigencia": [
   [
    "No trabalho",
    "A NR-07 exige que o estabelecimento tenha material de primeiros socorros guardado em local adequado e aos cuidados de pessoa treinada."
   ],
   [
    "Dever legal",
    "Deixar de prestar ou de pedir socorro, quando possível fazê-lo sem risco pessoal, é omissão de socorro (Código Penal, art. 135)."
   ],
   [
    "Referência técnica",
    "Procedimentos alinhados às orientações do SAMU 192 e do Ministério da Saúde."
   ]
  ],
  "modulos": [
   {
    "t": "Conceitos e definições",
    "r": [
     "<b>Primeiros socorros</b> são os cuidados imediatos prestados a uma vítima até a chegada do atendimento especializado, para manter a vida, evitar o agravamento e aliviar o sofrimento.",
     "O socorrista leigo não diagnostica nem medica: avalia, pede ajuda e realiza as manobras básicas."
    ],
    "k": [
     "Ligar 192 já é prestar socorro."
    ],
    "v": [
     [
      "Zqecghkdb40",
      "Série 100% Seguro – Primeiros Socorros",
      "SESI",
      "orientação"
     ]
    ]
   },
   {
    "t": "Sinais, sintomas e sinais vitais",
    "r": [
     "<b>Sinal</b> é o que se observa (sangramento, palidez); <b>sintoma</b> é o que a vítima relata (dor, tontura). Sinais vitais: respiração (12 a 20 por minuto no adulto), pulso (60 a 100 batimentos por minuto), temperatura e pressão arterial."
    ],
    "k": [
     "Respiração e pulso dizem se a vida está em risco imediato."
    ],
    "v": []
   },
   {
    "t": "Passos de segurança",
    "r": [
     "1. Avaliar a cena: o local é seguro para mim? 2. Proteger-se (luvas, sinalizar o trânsito, desligar a energia). 3. Pedir ajuda: SAMU 192 ou Bombeiros 193. 4. Só então abordar a vítima."
    ],
    "k": [
     "Socorrista ferido não socorre ninguém."
    ],
    "v": []
   },
   {
    "t": "Avaliação da vítima",
    "r": [
     "Verificar consciência (chamar e tocar os ombros) e respiração (ver, ouvir e sentir por até 10 segundos). Depois, procurar sangramentos graves, fraturas e queimaduras, e manter a vítima aquecida e calma."
    ],
    "k": [
     "Não respira ou respira de forma anormal: RCP imediata."
    ],
    "v": []
   },
   {
    "t": "Classificação de acidentes",
    "r": [
     "Quanto à gravidade: leve, moderado e grave. Tipos comuns no trabalho: traumas (quedas, cortes, fraturas), queimaduras, choque elétrico, intoxicações, mal súbito e acidentes com animais peçonhentos."
    ],
    "k": [
     "Queda de altura: suspeite de lesão na coluna e não movimente a vítima sem necessidade."
    ],
    "v": [
     [
      "8tK5N8CyOXw",
      "Trauma – atendimento inicial",
      "SAMU 192 – Distrito Federal",
      "orientação"
     ]
    ]
   },
   {
    "t": "Atendimento à vítima",
    "r": [
     "<b>Parada cardíaca</b>: compressões no centro do peito, 100 a 120 por minuto, 5 a 6 cm de profundidade, deixando o tórax voltar; usar o DEA assim que chegar. <b>Sangramento</b>: compressão direta com pano limpo. <b>Queimadura</b>: água corrente em temperatura ambiente por 10 a 20 minutos, sem pasta, manteiga ou gelo. <b>Fratura</b>: imobilizar como encontrou. <b>Vítima inconsciente que respira</b>: posição lateral de segurança."
    ],
    "k": [
     "Empurre forte e rápido no centro do peito.",
     "Nada de pasta de dente em queimadura."
    ],
    "v": [
     [
      "_astzJ-IAiw",
      "SAMU 192: o que fazer em caso de parada cardíaca",
      "Ministério da Saúde",
      "orientação"
     ],
     [
      "e-7MIWyNOqQ",
      "SAMU 192: o que fazer em caso de sangramento",
      "Ministério da Saúde",
      "orientação"
     ],
     [
      "-GGixgMTju4",
      "Posição lateral de segurança",
      "Cruz Vermelha Portuguesa",
      "orientação"
     ]
    ]
   },
   {
    "t": "Como agir em casos especiais",
    "r": [
     "<b>Engasgo</b>: manobra de Heimlich. <b>Convulsão</b>: proteger a cabeça, afastar objetos, não colocar nada na boca, virar de lado ao final. <b>Choque elétrico</b>: desligar a energia antes de tocar. <b>Intoxicação</b>: não provocar vômito; levar a embalagem do produto. <b>AVC</b>: rosto torto, fraqueza de um lado, fala enrolada — ligar 192 imediatamente."
    ],
    "k": [
     "Convulsão: nunca puxe a língua.",
     "Em suspeita de AVC, anote o horário dos primeiros sinais."
    ],
    "v": [
     [
      "PyMq2iDMEkI",
      "SAMU 192: adulto engasgado – manobra de Heimlich",
      "Ministério da Saúde",
      "orientação"
     ],
     [
      "DC7w3DFfPW8",
      "SAMU 192: o que fazer em caso de convulsão",
      "Ministério da Saúde",
      "orientação"
     ]
    ]
   },
   {
    "t": "Telefones de emergência",
    "r": [
     "SAMU <b>192</b> · Corpo de Bombeiros <b>193</b> · Polícia Militar <b>190</b> · Centro de Informação e Assistência Toxicológica: <b>0800 722 6001</b> (Disque-Intoxicação da Anvisa).",
     "Ao ligar: diga o que aconteceu, quantas vítimas, se estão conscientes e respirando, e o endereço com ponto de referência. Não desligue antes de o atendente encerrar."
    ],
    "k": [
     "Deixe o telefone no viva-voz e siga as orientações do atendente."
    ],
    "v": []
   }
  ]
 },
 "direcao": {
  "categoria": "complementar",
  "sigla": "Direção Defensiva",
  "titulo": "Direção Defensiva",
  "carga": "8 horas/aula",
  "cor": "#1D4ED8",
  "icone": "🚗",
  "vigencia": [
   [
    "Base legal",
    "Código de Trânsito Brasileiro (Lei nº 9.503/1997) e alterações; tolerância zero para álcool na direção (Lei nº 11.705/2008 e Lei nº 12.760/2012)."
   ],
   [
    "No trabalho",
    "Acidente de trânsito em serviço ou no trajeto a serviço é acidente de trabalho: entra no PGR e na investigação da empresa."
   ],
   [
    "Ano de referência",
    "Conteúdo conferido em dezembro de 2026."
   ]
  ],
  "modulos": [
   {
    "t": "Definições",
    "r": [
     "<b>Direção defensiva</b> é dirigir de modo a evitar acidentes apesar das ações incorretas dos outros e das condições adversas. Elementos: conhecimento, atenção, previsão, decisão e habilidade."
    ],
    "k": [
     "Defensivo é quem prevê o erro do outro."
    ],
    "v": [
     [
      "Bk6g1VCMl0w",
      "Maio Amarelo",
      "Ministério dos Transportes",
      "orientação"
     ]
    ]
   },
   {
    "t": "Perigo e risco",
    "r": [
     "Perigo é a situação que pode causar dano (curva, chuva, pedestre); risco é a chance de o dano acontecer, que aumenta com velocidade, distração e cansaço. Distância de seguimento: no mínimo 2 segundos do veículo da frente em pista seca, o dobro na chuva."
    ],
    "k": [
     "Velocidade aumenta o risco e a gravidade ao mesmo tempo."
    ],
    "v": [
     [
      "oipMU2frATI",
      "Quando você obedece ao limite da via, você escolhe a vida",
      "Detran|ES",
      "orientação"
     ]
    ]
   },
   {
    "t": "Acidentes e suas causas",
    "r": [
     "Causas mais comuns: excesso de velocidade, ultrapassagem proibida, distração com celular, álcool, sono e cansaço, desrespeito à sinalização e falta de manutenção do veículo. Tipos: colisão traseira, frontal, lateral, atropelamento, capotamento e choque com objeto fixo."
    ],
    "k": [
     "Celular na mão multiplica o risco de colisão."
    ],
    "v": [
     [
      "zMkMYPINQZ0",
      "PRF faz operação contra ultrapassagens proibidas",
      "Jornal da Record",
      "acidente"
     ],
     [
      "brIpisx39Ig",
      "Vídeos mostram motorista dormindo antes de acidente fatal",
      "SBT News",
      "acidente"
     ]
    ]
   },
   {
    "t": "Condições adversas",
    "r": [
     "Luz (ofuscamento, noite), tempo (chuva, neblina, vento), via (buracos, curvas, obras), trânsito (congestionamento, veículos pesados), veículo (pneus, freios, luzes) e condutor (sono, emoções, medicamentos). Na chuva: reduzir a velocidade, aumentar a distância, faróis baixos acesos; em aquaplanagem, não frear bruscamente."
    ],
    "k": [
     "Pneu careca na chuva perde aderência muito antes."
    ],
    "v": [
     [
      "a1XQRZL777k",
      "Dirigir na chuva: cuidados para evitar acidentes",
      "Band Jornalismo",
      "orientação"
     ]
    ]
   },
   {
    "t": "Álcool e direção",
    "r": [
     "O álcool reduz reflexos, visão e noção de distância mesmo em pequenas doses. A lei prevê tolerância zero: dirigir sob influência de álcool é infração gravíssima, com multa e suspensão do direito de dirigir, e pode ser crime. Recusar o teste do etilômetro também gera penalidade."
    ],
    "k": [
     "Se beber, não dirija. Não existe dose segura ao volante."
    ],
    "v": [
     [
      "DcMbnqgl76M",
      "Consumo de álcool e acidentes no trânsito",
      "Record Litoral e Vale",
      "acidente"
     ]
    ]
   },
   {
    "t": "Práticas de direção defensiva",
    "r": [
     "Inspeção do veículo antes de sair; cinto para todos; ajuste de bancos e espelhos; mãos no volante; sinalizar com antecedência; manter distância; não disputar espaço; parar a cada 2 h em viagens; ultrapassar só com visibilidade e espaço; atenção redobrada com motociclistas, ciclistas e pedestres."
    ],
    "k": [
     "Descanse antes de sentir sono.",
     "Cinto também no banco de trás."
    ],
    "v": [
     [
      "lN_6Q04pA28",
      "Semana Nacional de Trânsito – motorista",
      "Detran|ES",
      "orientação"
     ]
    ]
   },
   {
    "t": "Tipos de vias",
    "r": [
     "Urbanas: vias de trânsito rápido (80 km/h), arteriais (60 km/h), coletoras (40 km/h) e locais (30 km/h), quando não houver sinalização diferente. Rurais: rodovias (pista dupla e simples, com limites conforme o tipo de veículo) e estradas (60 km/h)."
    ],
    "k": [
     "O limite sinalizado na placa vale sobre o limite geral."
    ],
    "v": []
   },
   {
    "t": "Sinalizações de trânsito",
    "r": [
     "Sinalização vertical (placas de regulamentação, advertência e indicação), horizontal (faixas e marcas no pavimento), semafórica, sonora, gestos do agente e dispositivos auxiliares. Ordem de prevalência: agente de trânsito, sinais sonoros e gestos, semáforo, placas, marcas no chão."
    ],
    "k": [
     "Linha contínua amarela: proibido ultrapassar."
    ],
    "v": []
   }
  ]
 },
 "acidentes": {
  "categoria": "complementar",
  "sigla": "Análise de Acidentes",
  "titulo": "Análise e Investigação de Acidentes",
  "carga": "4 horas/aula",
  "cor": "#7C2D12",
  "icone": "🔎",
  "vigencia": [
   [
    "Base legal",
    "NR-01: a organização deve analisar os acidentes e doenças relacionados ao trabalho e usar os resultados para revisar o PGR e as medidas de prevenção."
   ],
   [
    "Comunicação",
    "Lei nº 8.213/1991, art. 22: a CAT deve ser emitida até o primeiro dia útil após o acidente e, em caso de morte, de imediato; no eSocial, evento S-2210."
   ],
   [
    "Método de referência",
    "Árvore de causas (ADC) e o modelo MAPA, difundido pela Fundacentro e pelo MPT."
   ]
  ],
  "modulos": [
   {
    "t": "Definições",
    "r": [
     "<b>Acidente do trabalho</b>: ocorre pelo exercício do trabalho a serviço da empresa e provoca lesão, perturbação funcional ou doença, inclusive no trajeto e as doenças ocupacionais (Lei nº 8.213/1991). <b>Incidente</b> ou <b>quase-acidente</b>: evento sem lesão que poderia ter causado. <b>Causa</b>: fator que, se eliminado, evitaria o acidente."
    ],
    "k": [
     "Quase-acidente é aviso gratuito."
    ],
    "v": [
     [
      "7PPUlTxaxik",
      "Reportagem especial: acidente de trabalho",
      "Tribunal Superior do Trabalho",
      "acidente"
     ]
    ]
   },
   {
    "t": "Introdução – investigação de acidente",
    "r": [
     "O objetivo é <b>prevenir a repetição</b>, não achar culpados. Acidentes têm múltiplas causas, ligadas à organização do trabalho, aos equipamentos, ao ambiente e às pessoas. Explicações como \"ato inseguro\" ou \"falta de atenção\" encerram a análise cedo demais."
    ],
    "k": [
     "Pergunte \"por quê?\" até chegar à organização do trabalho."
    ],
    "v": [
     [
      "rv-JozLcYFE",
      "Acidentes – série Mão Dupla",
      "Fundacentro",
      "orientação"
     ]
    ]
   },
   {
    "t": "Coleta de dados",
    "r": [
     "Preservar o local; fotografar e medir; ouvir a vítima, testemunhas e chefias separadamente; reunir documentos (procedimentos, PT, treinamentos, manutenção, PGR); reconstruir a sequência dos fatos; identificar as <b>variações</b> em relação ao trabalho habitual."
    ],
    "k": [
     "Entrevista para entender, não para acusar."
    ],
    "v": []
   },
   {
    "t": "Análise de informações e identificação das causas",
    "r": [
     "Organizar os fatos em ordem, separar fatos de opiniões e identificar causas imediatas (o que aconteceu) e causas de base (por que as barreiras falharam: projeto, manutenção, procedimentos, gestão, pressão de produção)."
    ],
    "k": [
     "Separe o que aconteceu do que alguém acha que aconteceu."
    ],
    "v": []
   },
   {
    "t": "Árvore de causas – introdução",
    "r": [
     "A árvore de causas (ADC) é um método que parte da lesão e volta no tempo, perguntando, para cada fato: <b>o que foi necessário para que ele acontecesse?</b> O resultado mostra a rede de fatores que levou ao acidente."
    ],
    "k": [
     "A árvore começa pela lesão e volta no tempo."
    ],
    "v": []
   },
   {
    "t": "Árvore de causas – representação gráfica",
    "r": [
     "Cada fato em uma caixa; setas ligam antecedentes aos consequentes. Encadeamento: um fato com um antecedente. Conjunção: um fato com dois ou mais antecedentes necessários. Disjunção: um fato que gera dois ou mais consequentes."
    ],
    "k": [
     "Cada caixa é um fato; cada seta é uma relação necessária."
    ],
    "v": []
   },
   {
    "t": "Árvore de causas – etapas da elaboração",
    "r": [
     "1. Listar os fatos (sem juízo de valor). 2. Partir da lesão. 3. Para cada fato, buscar os antecedentes necessários e suficientes. 4. Parar quando os fatos não forem mais úteis para a prevenção. 5. Revisar com quem participou da coleta."
    ],
    "k": [
     "Liste fatos, não opiniões nem culpados."
    ],
    "v": []
   },
   {
    "t": "Árvore de causas – interpretação e construção",
    "r": [
     "Na árvore pronta, identificar os fatos sobre os quais é possível agir e os fatores potenciais de acidente que existem em outras tarefas. Exercício prático: construir a árvore de um caso real da empresa."
    ],
    "k": [
     "Uma boa árvore mostra várias oportunidades de prevenção, não um culpado."
    ],
    "v": []
   },
   {
    "t": "Medidas de controle",
    "r": [
     "Propor medidas para cada fator, priorizando a hierarquia de controle: eliminar o perigo, substituir, medidas de engenharia, medidas administrativas e, por último, EPI. Avaliar se a medida pode criar novos riscos."
    ],
    "k": [
     "Treinamento sozinho raramente é a melhor medida."
    ],
    "v": []
   },
   {
    "t": "Plano de ação",
    "r": [
     "Para cada medida: o que fazer, responsável, prazo, recursos e como verificar a eficácia. Atualizar o PGR, divulgar as lições aprendidas e acompanhar até a conclusão. Emitir a CAT no prazo legal."
    ],
    "k": [
     "Plano sem responsável e prazo não sai do papel."
    ],
    "v": [
     [
      "ztRVMH8wtYE",
      "Documentário \"Batalhadores\" – acidentes de trabalho",
      "MPT Campinas",
      "acidente"
     ]
    ]
   }
  ]
 }
};
