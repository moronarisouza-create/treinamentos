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
  fones: '(27) 3600-1065 (ligação e WhatsApp)'
};

/* v = vídeo: [id do YouTube, título, canal, tipo]  tipo: 'acidente' | 'orientação' */
/* Cópia de segurança da VITRINE (catálogo e conteúdo programático), usada se a API não responder.
   O conteúdo das aulas não fica neste arquivo: só a API entrega, e apenas para alunos matriculados. */
const CURSOS = {
 "nr10": {
  "categoria": "nr",
  "sigla": "NR 10",
  "titulo": "Segurança em Instalações e Serviços em Eletricidade",
  "carga": "40 horas · curso básico",
  "cor": "#F5A524",
  "icone": "⚡",
  "validade": 24,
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
  "modulos": [
   {
    "t": "Introdução à segurança com eletricidade"
   },
   {
    "t": "Riscos em instalações e serviços com eletricidade"
   },
   {
    "t": "Técnicas de análise de risco"
   },
   {
    "t": "Medidas de controle do risco elétrico"
   },
   {
    "t": "Normas técnicas brasileiras – NBR 5410, NBR 14039 e outras"
   },
   {
    "t": "Regulamentações do MTE"
   },
   {
    "t": "Equipamentos de proteção coletiva (EPC)"
   },
   {
    "t": "Equipamentos de proteção individual (EPI)"
   },
   {
    "t": "Rotinas de trabalho e procedimentos"
   },
   {
    "t": "Documentação de instalações elétricas"
   },
   {
    "t": "Riscos adicionais"
   },
   {
    "t": "Proteção e combate a incêndios"
   },
   {
    "t": "Acidentes de origem elétrica"
   },
   {
    "t": "Primeiros socorros"
   },
   {
    "t": "Responsabilidades"
   }
  ],
  "aviso2027": "A nova NR-10 (Portaria MTE nº 737/2026) passa a valer em 01/06/2027. Principais mudanças: o risco elétrico passa a ser gerido dentro do GRO/PGR da NR-01; o arco elétrico vira risco específico, com estudo de energia incidente; ensaios periódicos obrigatórios também para luvas, mangas e demais isolantes usados em baixa tensão; reconhecimento formal da documentação digital; e uma matriz de treinamentos conforme o tipo de instalação e de atividade. Até lá, vale o texto atual."
 },
 "nr10tel": {
  "categoria": "nr",
  "sigla": "NR 10 Telecom",
  "titulo": "Segurança em Eletricidade para Provedores de Internet – Fibra Óptica",
  "carga": "40 horas · curso básico · provedores",
  "cor": "#7C3AED",
  "icone": "📡",
  "validade": 24,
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
  "modulos": [
   {
    "t": "Introdução: por que o técnico de provedor precisa da NR-10"
   },
   {
    "t": "O ambiente de trabalho do provedor: poste compartilhado, POP e cliente"
   },
   {
    "t": "Riscos em instalações e serviços com eletricidade no dia a dia do provedor"
   },
   {
    "t": "Zona de risco, zona controlada e zona livre no poste"
   },
   {
    "t": "Técnicas de análise de risco: a APR antes de subir no poste"
   },
   {
    "t": "Medidas de controle do risco elétrico para equipes de telecom"
   },
   {
    "t": "Normas técnicas aplicáveis: NBR 15214, NBR 5410, NBR 5419 e padrões das distribuidoras"
   },
   {
    "t": "Regulamentações do MTE e do setor"
   },
   {
    "t": "Equipamentos de proteção coletiva (EPC)"
   },
   {
    "t": "Equipamentos de proteção individual (EPI)"
   },
   {
    "t": "Rotinas de trabalho e procedimentos: instalação, manutenção e POP"
   },
   {
    "t": "Documentação"
   },
   {
    "t": "Riscos adicionais: altura, laser, espaço confinado, trânsito e outros"
   },
   {
    "t": "Proteção e combate a incêndios"
   },
   {
    "t": "Acidentes de origem elétrica com técnicos de telecomunicações"
   },
   {
    "t": "Primeiros socorros e resgate em poste"
   },
   {
    "t": "Responsabilidades"
   }
  ],
  "aviso2027": "Duas mudanças chegam em 2027. A nova NR-10 (Portaria MTE nº 737/2026, vigência em 01/06/2027) integra o risco elétrico ao GRO/PGR, trata o arco elétrico como risco específico, prevê ensaios periódicos também de isolantes de baixa tensão e cria uma matriz de treinamentos por tipo de atividade, o que deve alcançar diretamente o trabalho em postes compartilhados. A Lei nº 15.570/2026 reorganiza o compartilhamento de postes, com prazo de até cinco anos para a regularização das ocupações. Até lá, vale o texto atual."
 },
 "nr35": {
  "categoria": "nr",
  "sigla": "NR 35",
  "titulo": "Trabalho em Altura",
  "carga": "8 horas · inicial",
  "cor": "#3B82F6",
  "icone": "🧗",
  "validade": 24,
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
  "modulos": [
   {
    "t": "Normas e regulamentos aplicáveis ao trabalho em altura"
   },
   {
    "t": "Análise de risco e condições impeditivas"
   },
   {
    "t": "Riscos potenciais e medidas de prevenção e controle"
   },
   {
    "t": "Sistemas, equipamentos e procedimentos de proteção coletiva"
   },
   {
    "t": "Equipamentos de proteção individual para trabalho em altura"
   },
   {
    "t": "Acidentes típicos em trabalho em altura"
   },
   {
    "t": "Condutas em emergência, noções de resgate e primeiros socorros"
   }
  ],
  "aviso2027": "Este site é material de apoio. Pela NR-35 (item 35.4.5, Portaria MTE nº 1.259/2026), o treinamento de trabalho em altura deve ser realizado presencialmente — o conteúdo aqui não substitui a aula presencial nem a prática supervisionada."
 },
 "nr06": {
  "categoria": "nr",
  "sigla": "NR 06",
  "titulo": "Equipamentos de Proteção Individual – EPI",
  "carga": "4 horas/aula",
  "cor": "#10B981",
  "icone": "🦺",
  "validade": 24,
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
    "t": "Introdução às Normas Regulamentadoras e ao tema de EPI"
   },
   {
    "t": "Conceito de EPI, EPI conjugado e suas aplicações"
   },
   {
    "t": "Riscos ocupacionais que exigem a utilização de EPI"
   },
   {
    "t": "Responsabilidades da organização (empregador) – item 6.5"
   },
   {
    "t": "Responsabilidades do trabalhador – item 6.6"
   },
   {
    "t": "Processo de seleção de EPI: critérios, adequação e compatibilidade"
   },
   {
    "t": "Uso, ajuste, conservação, guarda, higienização, manutenção e substituição"
   },
   {
    "t": "Limitações de proteção e importância do CA"
   },
   {
    "t": "Principais tipos de EPI (Anexo I da NR-06)"
   },
   {
    "t": "Registros e controle do fornecimento, uso e conservação"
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
  "validade": 12,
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
    "t": "Definições"
   },
   {
    "t": "Reconhecimento, avaliação e controle dos riscos"
   },
   {
    "t": "Funcionamento de equipamentos utilizados"
   },
   {
    "t": "Procedimentos e utilização da Permissão de Entrada e Trabalho (PET)"
   },
   {
    "t": "Noções de resgate e primeiros socorros"
   },
   {
    "t": "Espaços confinados presentes: tanques, galerias, caixas de passagem, trocadores de calor, filtros, caldeiras, tubulações e caixas d'água"
   },
   {
    "t": "Identificação dos espaços confinados e cadastro"
   },
   {
    "t": "Critérios de indicação e uso de equipamentos para controle de riscos"
   },
   {
    "t": "Práticas seguras, legislação e gestão"
   },
   {
    "t": "Área classificada, proteção respiratória e plano de emergência"
   }
  ],
  "aviso2027": "Os módulos 7 a 10 completam o conteúdo exigido pela NR-33 para o supervisor de entrada, além dos itens comuns ao trabalhador autorizado e vigia."
 },
 "nr33trab": {
  "categoria": "nr",
  "sigla": "NR 33 Trabalhador",
  "titulo": "Espaços Confinados – Trabalhador Autorizado e Vigia",
  "carga": "16 horas · trabalhador e vigia",
  "cor": "#0891B2",
  "icone": "🕳️",
  "validade": 12,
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
    "t": "Definições"
   },
   {
    "t": "Reconhecimento, avaliação e controle dos riscos"
   },
   {
    "t": "Funcionamento de equipamentos utilizados"
   },
   {
    "t": "Procedimentos e utilização da Permissão de Entrada e Trabalho (PET)"
   },
   {
    "t": "Noções de resgate e primeiros socorros"
   },
   {
    "t": "Espaços confinados presentes: tanques, galerias, caixas de passagem, trocadores de calor, filtros, caldeiras, tubulações e caixas d'água"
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
  "validade": 24,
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
    "t": "Introdução à Norma Regulamentadora NR-11"
   },
   {
    "t": "Campo de aplicação da NR-11"
   },
   {
    "t": "Manutenção dos cabos de aço"
   },
   {
    "t": "Manutenção de elevadores"
   },
   {
    "t": "Segurança com paleteiras elétricas"
   },
   {
    "t": "Segurança com empilhadeiras"
   },
   {
    "t": "Segurança com máquinas pesadas"
   },
   {
    "t": "Identificação dos operadores"
   },
   {
    "t": "Transporte de cargas manuais"
   },
   {
    "t": "Cuidados básicos na movimentação de cargas manuais"
   },
   {
    "t": "Princípios sobre amarração de cargas"
   },
   {
    "t": "Segurança na operação de escavadeira hidráulica"
   },
   {
    "t": "Segurança na operação de retroescavadeira"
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
  "validade": 24,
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
    "t": "Módulo 1 – Introdução à NR-12"
   },
   {
    "t": "Módulo 2 – Identificação de riscos e proteção"
   },
   {
    "t": "Módulo 3 – Funcionamento e uso de proteções"
   },
   {
    "t": "Módulo 4 – Manutenção e remoção de proteções"
   },
   {
    "t": "Módulo 5 – Medidas a serem tomadas em caso de falha nas proteções"
   },
   {
    "t": "Módulo 6 – Princípios de segurança na operação de máquinas e equipamentos"
   },
   {
    "t": "Módulo 7 – Segurança em riscos mecânicos, elétricos e outros"
   },
   {
    "t": "Módulo 8 – Métodos de trabalho seguro"
   },
   {
    "t": "Módulo 9 – Permissão de trabalho e sistema de bloqueio"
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
  "validade": 24,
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
    "t": "Condições e meio ambiente de trabalho"
   },
   {
    "t": "Riscos inerentes às atividades desenvolvidas"
   },
   {
    "t": "Equipamentos de proteção coletiva (EPC) existentes no canteiro de obras"
   },
   {
    "t": "Uso adequado de Equipamentos de Proteção Individual (EPI)"
   },
   {
    "t": "O Programa de Gerenciamento de Riscos (PGR) do canteiro de obras"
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
  "validade": 24,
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
    "t": "Introdução"
   },
   {
    "t": "Abrangência"
   },
   {
    "t": "Definições"
   },
   {
    "t": "Classificação das instalações"
   },
   {
    "t": "Inflamáveis: características, propriedades, perigos e riscos"
   },
   {
    "t": "Controles coletivo e individual para trabalhos com inflamáveis"
   },
   {
    "t": "Fontes de ignição e seu controle"
   },
   {
    "t": "Conhecimento e utilização dos sistemas de segurança contra incêndio com inflamáveis"
   },
   {
    "t": "Procedimentos básicos em situações de emergência com inflamáveis"
   },
   {
    "t": "Estudo da Norma Regulamentadora nº 20"
   },
   {
    "t": "Metodologia e análise de riscos: conceitos e exercícios práticos"
   },
   {
    "t": "Permissão para trabalho com inflamáveis"
   },
   {
    "t": "Acidentes com inflamáveis e combustíveis"
   },
   {
    "t": "Números de emergência"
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
  "validade": 24,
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
    "t": "Conceitos e definições de trabalho a quente"
   },
   {
    "t": "Riscos envolvidos: incêndio, explosão, queimaduras e fumos"
   },
   {
    "t": "Medidas de prevenção e controle"
   },
   {
    "t": "Permissão de Trabalho (PT)"
   },
   {
    "t": "Inspeção prévia do local"
   },
   {
    "t": "Isolamento e sinalização da área"
   },
   {
    "t": "Equipamentos utilizados: solda, corte e outros"
   },
   {
    "t": "Sistemas de combate a incêndio"
   },
   {
    "t": "Procedimentos em caso de emergência"
   },
   {
    "t": "Uso correto de EPIs e EPCs"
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
  "validade": 36,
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
    "t": "Conceitos e definições do H₂S"
   },
   {
    "t": "Onde é encontrado"
   },
   {
    "t": "Propriedades"
   },
   {
    "t": "Perigos do H₂S"
   },
   {
    "t": "Limites de exposição"
   },
   {
    "t": "Efeitos na saúde causados pelo H₂S"
   },
   {
    "t": "Ações para se proteger do H₂S"
   },
   {
    "t": "EPIs e equipamentos de detecção do H₂S"
   },
   {
    "t": "Áreas classificadas e atmosferas explosivas"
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
  "validade": 24,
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
    "t": "Conceitos e definições do fogo e incêndio"
   },
   {
    "t": "Tetraedro do fogo"
   },
   {
    "t": "Métodos de propagação do fogo"
   },
   {
    "t": "Pontos e temperaturas do fogo"
   },
   {
    "t": "Classes de incêndio"
   },
   {
    "t": "Métodos de extinção do fogo"
   },
   {
    "t": "Tipos de extintores"
   },
   {
    "t": "Telefones de emergência"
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
  "validade": 24,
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
    "t": "Conceitos e definições"
   },
   {
    "t": "Sinais, sintomas e sinais vitais"
   },
   {
    "t": "Passos de segurança"
   },
   {
    "t": "Avaliação da vítima"
   },
   {
    "t": "Classificação de acidentes"
   },
   {
    "t": "Atendimento à vítima"
   },
   {
    "t": "Como agir em casos especiais"
   },
   {
    "t": "Telefones de emergência"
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
  "validade": null,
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
    "t": "Definições"
   },
   {
    "t": "Perigo e risco"
   },
   {
    "t": "Acidentes e suas causas"
   },
   {
    "t": "Condições adversas"
   },
   {
    "t": "Álcool e direção"
   },
   {
    "t": "Práticas de direção defensiva"
   },
   {
    "t": "Tipos de vias"
   },
   {
    "t": "Sinalizações de trânsito"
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
  "validade": null,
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
    "t": "Definições"
   },
   {
    "t": "Introdução – investigação de acidente"
   },
   {
    "t": "Coleta de dados"
   },
   {
    "t": "Análise de informações e identificação das causas"
   },
   {
    "t": "Árvore de causas – introdução"
   },
   {
    "t": "Árvore de causas – representação gráfica"
   },
   {
    "t": "Árvore de causas – etapas da elaboração"
   },
   {
    "t": "Árvore de causas – interpretação e construção"
   },
   {
    "t": "Medidas de controle"
   },
   {
    "t": "Plano de ação"
   }
  ]
 }
};
