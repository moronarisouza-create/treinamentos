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
const CURSOS = {

/* ============================== NR-10 ============================== */
nr10: {
  sigla: 'NR 10', titulo: 'Segurança em Instalações e Serviços em Eletricidade',
  carga: '40 horas · curso básico', cor: '#F5A524', icone: '⚡',
  vigencia: [
    ['Texto em vigor', 'NR-10 com redação da Portaria MTE nº 598/2004 e alterações (Portaria MTPS nº 508/2016).'],
    ['Nova NR-10', 'Portaria MTE nº 737, de 29/05/2026 (DOU 01/06/2026). Entra em vigor em 01/06/2027 e substitui integralmente o texto atual.'],
    ['Reciclagem', 'Bienal, e também na troca de função ou de empresa, no retorno de afastamento superior a 3 meses e em mudanças significativas nas instalações ou nos métodos de trabalho.']
  ],
  aviso2027: 'A nova NR-10 (Portaria MTE nº 737/2026) passa a valer em 01/06/2027. Principais mudanças: o risco elétrico passa a ser gerido dentro do GRO/PGR da NR-01; o arco elétrico vira risco específico, com estudo de energia incidente; ensaios periódicos obrigatórios também para luvas, mangas e demais isolantes usados em baixa tensão; reconhecimento formal da documentação digital; e uma matriz de treinamentos conforme o tipo de instalação e de atividade. Até lá, vale o texto atual.',
  modulos: [
    { t: 'Introdução à segurança com eletricidade',
      r: ['A eletricidade é invisível, silenciosa e não avisa: o primeiro contato costuma ser o acidente. Por isso a NR-10 parte de uma regra simples — <b>toda instalação deve ser considerada energizada até que se prove o contrário</b>, com teste.',
          'A norma se aplica às fases de geração, transmissão, distribuição e consumo, incluindo projeto, construção, montagem, operação e manutenção, e a quaisquer trabalhos realizados nas suas proximidades.'],
      k: ['Objetivo: implantar medidas de controle e sistemas preventivos para a segurança de quem interage, direta ou indiretamente, com eletricidade (10.1.1).',
          'Só trabalha com eletricidade quem é <b>qualificado, habilitado ou capacitado e autorizado</b> pela empresa (10.8).',
          'Baixa tensão (BT): acima de 50 V CA ou 120 V CC até 1.000 V CA ou 1.500 V CC. Acima disso: alta tensão (AT).',
          'O trabalhador tem <b>direito de recusa</b> diante de risco grave e iminente (10.14.1).'],
      v: [['3T9myY-kR7E','Segurança no Trabalho – Choque Elétrico','CBIC','orientação']] },

    { t: 'Riscos em instalações e serviços com eletricidade',
      r: ['Os riscos diretos são o <b>choque elétrico</b>, o <b>arco elétrico</b> e os <b>campos eletromagnéticos</b>. Os indiretos incluem quedas após o choque, incêndios, explosões e queimaduras.',
          'O efeito do choque depende da intensidade e do caminho da corrente pelo corpo, do tempo de exposição, da frequência e das condições da pele. Correntes de poucos miliampères já causam contração muscular; acima de algumas dezenas de mA há risco de fibrilação ventricular.',
          'O arco elétrico libera calor intenso (milhares de graus), luz, pressão e projeção de metal fundido, mesmo sem contato direto com a parte energizada.'],
      k: ['Choque por contato direto (parte viva) e indireto (massa energizada por falha de isolação).',
          'Arco: principais causas são curto-circuito durante manobra, ferramenta esquecida, poeira/umidade e falha de equipamento.',
          'Queimaduras elétricas são profundas: a lesão interna costuma ser maior do que a visível.'],
      v: [['5n9NATBWq-4','Choque elétrico: o que acontece no seu corpo','Engehall Segurança do Trabalho','orientação'],
          ['r9A1gq5YpmI','Explosão durante a manutenção de um transformador de subestação','Exraven Áreas Classificadas','acidente'],
          ['dTMH8JF-18o','Arco elétrico durante manobra de disjuntor de alta tensão','Hydro Power O&M','acidente']] },

    { t: 'Técnicas de análise de risco',
      r: ['Antes de qualquer serviço, os riscos devem ser identificados, avaliados e controlados. A NR-10 exige que as medidas de controle sejam definidas a partir da análise de risco de cada atividade (10.2.1), integrada ao Gerenciamento de Riscos Ocupacionais da NR-01.',
          'Ferramentas usuais: APR (Análise Preliminar de Riscos), checklists de liberação, permissão de trabalho (PT) e DDS. O mais importante é a análise ser feita <b>no local</b>, pela equipe que vai executar.'],
      k: ['Perguntar sempre: qual a fonte de energia, quem pode ser atingido, o que pode dar errado e como controlar.',
          'Considerar riscos adicionais: altura, espaço confinado, áreas classificadas, umidade, condições atmosféricas.',
          'Mudou a condição de campo? Pare e refaça a análise.'],
      v: [['CKr6ZjJ5XB4','Análise preliminar de risco e NR-10','Mundo da Elétrica','orientação']] },

    { t: 'Medidas de controle do risco elétrico',
      r: ['A prioridade é trabalhar <b>desenergizado</b>. Só são consideradas desenergizadas as instalações liberadas após a sequência do item 10.5.1:',
          '<ol><li>seccionamento;</li><li>impedimento de reenergização (bloqueio);</li><li>constatação da ausência de tensão;</li><li>instalação de aterramento temporário com equipotencialização dos condutores;</li><li>proteção dos elementos energizados existentes na zona controlada;</li><li>instalação da sinalização de impedimento de reenergização.</li></ol>',
          'A reenergização também segue sequência própria (10.5.2): retirar ferramentas e pessoas, remover aterramentos, sinalização e bloqueios, e só então destravar e religar.'],
      k: ['Outras medidas: tensão de segurança, barreiras e invólucros, isolamento das partes vivas, obstáculos, seccionamento automático (DR) e bloqueio do religamento automático.',
          'Zona de risco: só profissionais autorizados, com técnicas e EPIs adequados. Zona controlada: só autorizados (anexo da NR-10).',
          'Aterramento temporário protege contra reenergização acidental e tensões induzidas.'],
      v: [['cbOoUdznYSE','Desenergização segundo a NR-10','Engehall Segurança do Trabalho','orientação'],
          ['mH7vb_dBa1I','Para que serve o aterramento temporário?','Elétrica em 5 Minutos','orientação'],
          ['B96gAttuYKg','Zonas de risco, controlada e livre','Cadeia de Falhas','orientação']] },

    { t: 'Normas técnicas brasileiras – NBR 5410, NBR 14039 e outras',
      r: ['A NR-10 exige que as instalações sejam projetadas, executadas e mantidas conforme as normas técnicas oficiais e, na falta delas, as internacionais (10.1.2).',
          '<b>ABNT NBR 5410</b> – instalações elétricas de baixa tensão (proteção contra choques, sobrecorrentes, DR, aterramento). <b>ABNT NBR 14039</b> – instalações de média tensão (1,0 kV a 36,2 kV). <b>ABNT NBR 5419</b> – proteção contra descargas atmosféricas (SPDA).'],
      k: ['DR (dispositivo diferencial-residual) é obrigatório em circuitos de áreas molhadas, tomadas externas e outros casos previstos na NBR 5410.',
          'Esquemas de aterramento (TN, TT, IT) definem como as massas são protegidas.',
          'Instalação "funcionando" não é sinônimo de instalação segura ou conforme norma.'],
      v: [] },

    { t: 'Regulamentações do MTE',
      r: ['As Normas Regulamentadoras são obrigatórias para empresas com empregados regidos pela CLT. Para a eletricidade, a NR-10 conversa com a NR-01 (GRO/PGR e capacitação), NR-06 (EPI), NR-12 (máquinas), NR-33 (espaço confinado) e NR-35 (trabalho em altura).',
          'Documentação exigida: esquemas unifilares atualizados e, para carga instalada acima de 75 kW, o <b>Prontuário das Instalações Elétricas (PIE)</b>, com procedimentos, certificações de EPC/EPI, relatórios de inspeção, entre outros (10.2.3 e 10.2.4).'],
      k: ['Qualificado: curso específico reconhecido pelo sistema oficial de ensino (10.8.1).',
          'Habilitado: qualificado e com registro no conselho de classe (10.8.2).',
          'Capacitado: treinado sob orientação de profissional habilitado e autorizado, trabalhando sob responsabilidade dele (10.8.3).',
          'Autorizado: qualificado/capacitado/habilitado com anuência formal da empresa (10.8.4).'],
      v: [] },

    { t: 'Equipamentos de proteção coletiva (EPC)',
      r: ['O EPC protege todos os trabalhadores ao mesmo tempo e tem <b>prioridade</b> sobre o EPI. Em serviços com eletricidade, o EPC prioritário é a própria desenergização; na impossibilidade, a tensão de segurança (10.2.8).',
          'Exemplos: conjunto de aterramento temporário, barreiras e anteparos isolantes, tapetes isolantes, cones, fitas e placas de sinalização, detectores de tensão e dispositivos de bloqueio.'],
      k: ['EPC isolante também precisa de inspeção e ensaio periódico.',
          'Sinalização não isola — ela informa. Barreira física é que impede o acesso.'],
      v: [['jJTcaXntl18','NR-10 – Equipamentos de Proteção Coletiva','W Nunes Treinamentos e Segurança do Trabalho','orientação']] },

    { t: 'Equipamentos de proteção individual (EPI)',
      r: ['Quando as medidas coletivas não bastam, usa-se EPI adequado ao risco, com Certificado de Aprovação (CA) válido, conforme a NR-06 (10.2.9.1).',
          'As vestimentas devem contemplar a <b>condutibilidade, a inflamabilidade e as influências eletromagnéticas</b> (10.2.9.2). É <b>proibido o uso de adornos pessoais</b> — anéis, relógios, correntes, piercings — nos trabalhos com eletricidade (10.2.9.3).'],
      k: ['Luvas isolantes de borracha com luva de cobertura (proteção mecânica), classe compatível com a tensão.',
          'Capacete classe B, óculos/protetor facial e calçado sem partes metálicas.',
          'Vestimenta e protetor facial com ATPV compatível com a energia incidente do arco.',
          'Inspecionar luvas antes do uso (teste de inflagem) e respeitar o ensaio periódico.'],
      v: [['7MsY8LtZtiQ','Proteção contra arco elétrico','Elétrica sem Limites','orientação']] },

    { t: 'Rotinas de trabalho e procedimentos',
      r: ['Os serviços devem ser planejados e realizados conforme <b>procedimentos de trabalho</b> específicos, padronizados, com descrição detalhada de cada tarefa, passo a passo, assinados por profissional autorizado (10.11.1 e 10.11.2).',
          'O procedimento deve conter, no mínimo: objetivo, campo de aplicação, base técnica, competências e responsabilidades, disposições gerais, medidas de controle e orientações finais.'],
      k: ['Ordem de serviço com tipo, data, local e referência ao procedimento (10.11.3).',
          'Bloqueio e etiquetagem (LOTO): cada trabalhador coloca o seu cadeado e a sua etiqueta.',
          'Antes de iniciar: reunião da equipe para alinhar a sequência e os riscos (10.11.6).',
          'Ninguém trabalha sozinho em AT ou no SEP.'],
      v: [['rseBi8K1hEk','Lockout Tagout – bloqueio e etiquetagem','Conecktt Soluções','orientação'],
          ['UnYKkVV4AoQ','Napo – importância do bloqueio e sinalização','Abracopel','orientação']] },

    { t: 'Documentação de instalações elétricas',
      r: ['Toda empresa deve manter os <b>esquemas unifilares atualizados</b> das instalações, com as especificações do sistema de aterramento e demais equipamentos e dispositivos de proteção (10.2.3).',
          'Com carga instalada superior a 75 kW, é obrigatório o <b>Prontuário das Instalações Elétricas (PIE)</b>, que reúne procedimentos e instruções técnicas, documentação de EPC e EPI, comprovação de qualificação e autorização dos trabalhadores, resultados de testes de isolação e certificações dos equipamentos (10.2.4).'],
      k: ['O PIE deve ficar à disposição dos trabalhadores e da fiscalização, sob responsabilidade de profissional legalmente habilitado.',
          'Relatórios técnicos de inspeção com recomendações e cronograma de adequação (10.2.4 f).',
          'A nova NR-10 (2027) reconhece formalmente a documentação em meio digital.'],
      v: [] },

    { t: 'Riscos adicionais',
      r: ['Além do risco elétrico, o eletricista costuma estar exposto a outros perigos que precisam entrar na análise de risco: <b>trabalho em altura</b> (NR-35), <b>espaço confinado</b> (NR-33), <b>áreas classificadas</b> (atmosferas explosivas), <b>umidade</b>, <b>condições atmosféricas</b> (descargas, chuva) e animais peçonhentos em caixas de passagem.',
          'Serviços em instalações elétricas expostas devem ser suspensos diante de condições atmosféricas desfavoráveis, como chuva forte e descargas atmosféricas, conforme os procedimentos de trabalho da empresa.'],
      k: ['Em altura: SPIQ adequado e cuidado para que o elemento de ligação não toque partes energizadas.',
          'Em área classificada: equipamentos certificados (Ex) e controle de fontes de ignição.',
          'Escadas de metal são proibidas em serviços com eletricidade.'],
      v: [] },

    { t: 'Proteção e combate a incêndios',
      r: ['As áreas onde houver instalações ou equipamentos elétricos devem ter proteção contra incêndio e explosão, conforme a NR-23 e as normas técnicas (10.9.1).',
          'Em princípio de incêndio em equipamento energizado, a primeira ação é <b>desligar a fonte</b> quando possível com segurança. O extintor indicado para fogo em equipamento energizado é o de <b>CO₂ ou pó químico</b> (classe C). <b>Nunca use água</b> em equipamento energizado.'],
      k: ['Causas comuns: sobrecarga, mau contato/aquecimento de conexões, isolação deteriorada, "gambiarras".',
          'Manter painéis limpos, fechados e sem material combustível armazenado próximo.',
          'Termografia periódica ajuda a encontrar pontos quentes antes do incêndio.'],
      v: [['GzyqkQwerGY','Proteção contra incêndios de origem elétrica começa com prevenção','Schneider Electric Brasil','orientação']] },

    { t: 'Acidentes de origem elétrica',
      r: ['Os acidentes elétricos raramente têm uma única causa. Normalmente há uma combinação: serviço sem desenergização ou sem teste de ausência de tensão, religamento por terceiros, ausência de bloqueio, trabalhador não autorizado, EPI inadequado e pressa.',
          'Analisar acidentes reais ajuda a entender que <b>pular uma etapa</b> da sequência de desenergização basta para transformar uma tarefa rotineira em uma fatalidade.'],
      k: ['Choque em rede de distribuição, arco em painel durante manobra e contato acidental com rede aérea (por exemplo, com escada, vergalhão ou guindaste) estão entre os mais graves.',
          'Todo acidente com afastamento deve gerar CAT e investigação de causas.'],
      v: [['CsxZLl6NqTg','Ex-eletricista emociona em palestra sobre acidente elétrico','Engehall Elétrica','acidente'],
          ['MmBAWHndRW8','Napo – acidentes com a corrente elétrica','Pedro Rosa (animação Napo)','acidente']] },

    { t: 'Primeiros socorros',
      r: ['Os trabalhadores autorizados devem estar aptos a prestar primeiros socorros a acidentados, especialmente por meio de reanimação cardiorrespiratória (10.12.2).',
          '<b>Nunca toque na vítima enquanto ela estiver em contato com a fonte.</b> Primeiro desligue a energia; se não for possível, afaste a vítima com material isolante seco. Depois: chame socorro (SAMU 192 / Bombeiros 193), avalie consciência e respiração e inicie a RCP se necessário.'],
      k: ['Toda vítima de choque deve ser avaliada por médico, mesmo sem sintomas aparentes (risco de arritmia tardia).',
          'Queimaduras: resfriar com água corrente limpa, não aplicar pomadas, não estourar bolhas.',
          'A empresa deve manter métodos de resgate padronizados e treinados (10.12.3).'],
      v: [['g4-hHMjkeR4','Choque elétrico ou eletrocussão – primeiros socorros','SIKANA Brasil','orientação'],
          ['1cdYy0qcX0k','Primeiros socorros – choque elétrico','Engehall Segurança do Trabalho','orientação']] },

    { t: 'Responsabilidades',
      r: ['As responsabilidades pelo cumprimento da NR-10 são <b>solidárias</b> aos contratantes e contratados envolvidos (10.13.1).',
          'Cabe à empresa: manter os trabalhadores informados sobre os riscos e as medidas de controle; adotar providências imediatas em caso de acidente; e garantir que todos os serviços sigam a norma (10.13.2 e 10.13.3).',
          'Cabe aos trabalhadores: zelar pela própria segurança e a de terceiros, cumprir os procedimentos e comunicar imediatamente situações de risco (10.13.4).'],
      k: ['A empresa deve promover ações de controle de riscos originados por terceiros (10.13.3).',
          'Direito de recusa: o trabalhador pode interromper a tarefa diante de risco grave e iminente, comunicando o superior (10.14.1).'],
      v: [] }
  ]
},

/* ============================== NR-35 ============================== */
nr35: {
  sigla: 'NR 35', titulo: 'Trabalho em Altura',
  carga: '8 horas · inicial', cor: '#3B82F6', icone: '🧗',
  vigencia: [
    ['Texto em vigor', 'NR-35 (Portaria MTP nº 4.218/2022) com as alterações da Portaria MTE nº 1.259, de 15/07/2026 (DOU 16/07/2026).'],
    ['Modalidade', 'Desde 16/07/2026, todos os treinamentos da NR-35 (inicial, periódico e eventual) devem ser presenciais (item 35.4.5). Quem fez a distância tem até 16/07/2027 para refazer ou complementar presencialmente.'],
    ['Periódico', 'A cada 2 anos, com carga mínima de 8 horas.']
  ],
  aviso2027: 'Este site é material de apoio. Pela NR-35 (item 35.4.5, Portaria MTE nº 1.259/2026), o treinamento de trabalho em altura deve ser realizado presencialmente — o conteúdo aqui não substitui a aula presencial nem a prática supervisionada.',
  modulos: [
    { t: 'Normas e regulamentos aplicáveis ao trabalho em altura',
      r: ['Considera-se trabalho em altura toda atividade executada <b>acima de 2,00 m do nível inferior, onde haja risco de queda</b> (35.1.2).',
          'A NR-35 se integra à NR-01 (GRO/PGR) e dialoga com a NR-06 (EPI), NR-18 (construção), NR-12 (máquinas e plataformas) e normas técnicas da ABNT para cinturões, talabartes, trava-quedas e ancoragens.',
          'Princípios: planejamento e organização do trabalho; medidas que previnam a queda ou seus efeitos; execução por trabalhador capacitado e autorizado.'],
      k: ['Hierarquia: <b>evitar</b> o trabalho em altura → <b>eliminar o risco de queda</b> (EPC, restrição) → <b>minimizar as consequências</b> (SPIQ, redes).',
          'Autorização: trabalhador capacitado, com aptidão no ASO e anuência formal da empresa.',
          'Treinamentos (inicial, periódico e eventual) devem ser presenciais (35.4.5).'],
      v: [['rvn3_HTieOM','NR-35: como liberar um trabalho em altura?','Espaço do SESMT','orientação']] },

    { t: 'Análise de risco e condições impeditivas',
      r: ['Todo trabalho em altura deve ser precedido de <b>análise de risco</b>. Atividades não rotineiras exigem também a <b>Permissão de Trabalho (PT)</b>, emitida e aprovada por responsável e disponível no local.',
          'A análise deve considerar: local e entorno, isolamento e sinalização, sistemas e pontos de ancoragem, condições meteorológicas, seleção e inspeção dos sistemas de proteção, risco de queda de materiais, trabalhos simultâneos, riscos adicionais e o plano de emergência e resgate.',
          '<b>Condições impeditivas</b> são situações que impedem a execução ou exigem a interrupção do trabalho: chuva, vento forte, descarga atmosférica, falta de iluminação, mal súbito, ancoragem não confiável, entre outras.'],
      k: ['Mudou a condição? Pare e reavalie.',
          'A PT tem validade limitada à duração da atividade e restrita ao turno.',
          'Quem não está em condições de saúde não sobe — e tem o dever de comunicar.'],
      v: [['61fehJ_hh5Y','Diferença entre análise de risco e permissão de trabalho','Thiago Santos Machado','orientação']] },

    { t: 'Riscos potenciais e medidas de prevenção e controle',
      r: ['Além da queda do trabalhador, o trabalho em altura envolve queda de materiais e ferramentas, choque elétrico com redes próximas, ventos, superfícies frágeis (telhas, forros), aberturas no piso e o próprio uso incorreto de escadas.',
          'As medidas devem seguir a hierarquia: primeiro eliminar a necessidade de subir; depois proteger coletivamente (guarda-corpo, plataforma, rede); por último, proteção individual.'],
      k: ['Telhados: nunca pisar diretamente em telha — usar passarelas e linha de vida.',
          'Escadas portáteis: inclinação correta, apoio firme, três pontos de contato e amarração (Anexo III da NR-35).',
          'Ferramentas amarradas e área abaixo isolada e sinalizada.'],
      v: [['VR4il4BhWWE','Trabalho em altura – Napo (vídeo completo)','Grupo Convergente','orientação'],
          ['89FO4p1ly8k','Escada portátil de encosto – guia prático pela NR-35','Portal SMS','orientação']] },

    { t: 'Sistemas, equipamentos e procedimentos de proteção coletiva',
      r: ['O Sistema de Proteção Coletiva contra Quedas (SPCQ) tem prioridade: <b>guarda-corpo e rodapé</b>, fechamento de aberturas, plataformas de trabalho, andaimes montados conforme projeto e redes de proteção.',
          'Andaimes e plataformas elevatórias exigem montagem por pessoa capacitada, inspeção diária antes do uso e respeito à carga máxima.'],
      k: ['Guarda-corpo: travessão superior, intermediário e rodapé, resistente à carga especificada.',
          'Plataforma elevatória: o trabalhador continua conectado ao ponto de ancoragem do cesto.',
          'Nunca remover proteção coletiva sem autorização e sem medida substituta.'],
      v: [['35imOBD98Rg','Andaimes – Napo (trabalho em altura)','Grupo Convergente','orientação']] },

    { t: 'Equipamentos de proteção individual para trabalho em altura',
      r: ['O Sistema de Proteção Individual contra Quedas (SPIQ) é formado por <b>sistema de ancoragem + elemento de ligação + equipamento de proteção individual</b> (cinturão tipo paraquedista).',
          'A seleção considera o <b>fator de queda</b> (relação entre a altura da queda e o comprimento do elemento de ligação) e a <b>zona livre de queda (ZLQ)</b> — o espaço necessário abaixo do trabalhador para que a queda seja contida sem que ele bata no nível inferior.',
          'Todos os componentes devem ter CA válido, ser compatíveis entre si e inspecionados antes de cada uso.'],
      k: ['Prefira ancoragem acima da cabeça (fator de queda 0 a 1). Fator 2 exige absorvedor de energia adequado.',
          'Inspeção: fitas sem cortes ou desfiamento, costuras íntegras, fivelas e mosquetões sem deformação e travando.',
          'Equipamento que sofreu queda deve ser retirado de uso.',
          'Ajuste do cinturão: firme nas pernas e no tórax, argola dorsal entre as escápulas.'],
      v: [['37-2sQfBpEY','Cinto tipo paraquedista – aprenda a utilizar','Luis Paulo Costa','orientação'],
          ['VCI8vINutJE','Passo a passo da inspeção do cinto paraquedista','Power Treinamentos e Palestras','orientação'],
          ['HQg74GLgNk0','Fator de queda – NR-35','Luis Paulo Costa','orientação'],
          ['k6DYyjniRBs','ZLQ – zona livre de queda','Luis Paulo Costa','orientação'],
          ['lHRplVuUf7M','Montagem de linha de vida provisória','Power Treinamentos e Palestras','orientação']] },

    { t: 'Acidentes típicos em trabalho em altura',
      r: ['As quedas com diferença de nível estão entre as principais causas de acidentes graves e fatais no trabalho, especialmente na construção civil.',
          'Os cenários mais comuns: queda de telhado (telha que quebra), de escada portátil, de andaime sem guarda-corpo, por abertura no piso, de carroceria de caminhão e trabalhador conectado a ponto de ancoragem inadequado.'],
      k: ['Em quase todos os casos houve falha de planejamento: sem análise de risco, sem proteção coletiva, sem ancoragem ou com SPIQ mal utilizado.',
          '"É rapidinho" e "sempre fiz assim" aparecem repetidamente nas investigações.'],
      v: [['pIglHJQ5frM','Reconstituição de acidente de trabalho – queda do telhado','Guilherme S. A.','acidente'],
          ['0QiLlgnmdYQ','Acidente de trabalho em altura','Cultura Preventiva','acidente']] },

    { t: 'Condutas em emergência, noções de resgate e primeiros socorros',
      r: ['A empresa deve ter <b>plano de emergência e resgate</b> para cada cenário de trabalho em altura, com equipe treinada e equipamentos disponíveis no local, antes de iniciar a atividade.',
          'Um trabalhador suspenso pelo cinturão após uma queda corre risco de <b>síndrome da suspensão inerte</b>: o sangue se acumula nas pernas e, em poucos minutos, pode haver perda de consciência e morte. O resgate precisa ser rápido.'],
      k: ['Acionar o resgate imediatamente; não esperar o Corpo de Bombeiros se a equipe interna é treinada.',
          'Enquanto suspenso e consciente, a vítima deve movimentar as pernas e usar o estribo/fita de alívio.',
          'Após o resgate, posicionar a vítima conforme orientação de primeiros socorros e encaminhar para avaliação médica.'],
      v: [['HIjBkIHAY6A','Os perigos da síndrome da suspensão inerte','Fechado com a Segurança','orientação'],
          ['K3rKPu10t4E','Procedimento de resgate em poste com uso de escada','S2 Treinamentos','orientação']] }
  ]
},

/* ============================== NR-06 ============================== */
nr06: {
  sigla: 'NR 06', titulo: 'Equipamentos de Proteção Individual – EPI',
  carga: '4 horas/aula', cor: '#10B981', icone: '🦺',
  vigencia: [
    ['Texto em vigor', 'NR-06 com redação da Portaria MTP nº 2.175/2022, alterada pela Portaria MTE nº 57/2025 (item 6.9.4).'],
    ['Certificado de Aprovação', 'Procedimentos de emissão e validade do CA na Portaria MTP nº 672/2021 (alterada pela Portaria MTE nº 122/2025).'],
    ['Periodicidade', 'A NR-06 não fixa validade para o treinamento. Vale o prazo definido pela empresa no PGR (NR-01, item 1.7.1.2.2) e sempre que mudar o EPI ou o risco.']
  ],
  modulos: [
    { t: 'Introdução às Normas Regulamentadoras e ao tema de EPI',
      r: ['As Normas Regulamentadoras (NRs) estabelecem requisitos mínimos de segurança e saúde no trabalho. A NR-01 traz as disposições gerais e o Gerenciamento de Riscos Ocupacionais (GRO); as demais tratam de temas específicos.',
          'A NR-06 define o que é EPI, quem fornece, quem usa, como é aprovado (CA) e as responsabilidades de cada parte.'],
      k: ['O EPI é a <b>última barreira</b>: só entra quando medidas de eliminação, substituição, engenharia e administrativas não bastam ou estão sendo implantadas.',
          'Hierarquia de controle (NR-01): eliminar → substituir → proteção coletiva → medidas administrativas → EPI.'],
      v: [['EGQ4nm4Fpvs','Tudo que você precisa saber sobre a NR-6','SST Online','orientação']] },

    { t: 'Conceito de EPI, EPI conjugado e suas aplicações',
      r: ['<b>EPI</b> é o dispositivo ou produto de uso individual utilizado pelo trabalhador, concebido e fabricado para oferecer proteção contra os riscos ocupacionais existentes no ambiente de trabalho (6.3.1).',
          '<b>EPI conjugado</b> é o que reúne mais de um tipo de proteção, fabricado para uso simultâneo — por exemplo, capacete com protetor auditivo e protetor facial acoplados.'],
      k: ['Só pode ser comercializado e utilizado EPI com <b>Certificado de Aprovação (CA)</b> emitido pelo órgão nacional competente.',
          'Uniforme comum não é EPI. Vestimenta só é EPI quando projetada para um risco específico e possui CA.'],
      v: [['z38u7npRQr0','NR-06: EPI – conceitos fundamentais','Candidato Aprovado','orientação']] },

    { t: 'Riscos ocupacionais que exigem a utilização de EPI',
      r: ['A necessidade do EPI vem do inventário de riscos do PGR. Para cada risco identificado (ruído, poeira, produto químico, impacto, corte, queda, calor, eletricidade, agentes biológicos), avalia-se se as medidas coletivas são suficientes; se não forem, o EPI é definido para aquela função e atividade.'],
      k: ['Riscos físicos: ruído, calor, frio, radiações, vibração.',
          'Riscos químicos: poeiras, fumos, névoas, gases, vapores, contato com a pele.',
          'Riscos biológicos: vírus, bactérias, fungos.',
          'Riscos de acidentes: impacto, corte, perfuração, projeção de partículas, queda, choque elétrico.'],
      v: [['ckLhtZ96ohs','As aventuras do Napo – EPIs','Mais Segurança (animação Napo)','orientação']] },

    { t: 'Responsabilidades da organização (empregador) – item 6.5',
      r: ['Cabe à organização, entre outras obrigações (6.5.1):'
          + '<ul><li>selecionar o EPI adequado ao risco, ouvidos os trabalhadores e a CIPA/nomeado;</li><li>fornecer <b>gratuitamente</b> o EPI adequado e em perfeito estado;</li><li>exigir o uso;</li><li>orientar e treinar sobre uso, guarda e conservação;</li><li>substituir imediatamente quando danificado ou extraviado;</li><li>responsabilizar-se pela higienização e manutenção periódica, quando aplicável;</li><li>registrar o fornecimento (ficha, livro ou sistema eletrônico);</li><li>comunicar ao órgão competente qualquer irregularidade observada.</li></ul>'],
      k: ['A ficha de EPI assinada é a prova do fornecimento e do treinamento.',
          'EPI descartável e creme de proteção podem ter registro simplificado, conforme a norma.'],
      v: [['Ag4LVTFymi8','NR-6 atualizada: CA, responsabilidades e regras na prática','Canal do Louza SST','orientação']] },

    { t: 'Responsabilidades do trabalhador – item 6.6',
      r: ['Cabe ao trabalhador, quanto ao EPI (6.6.1):'
          + '<ul><li>usar o EPI apenas para a finalidade a que se destina;</li><li>responsabilizar-se pela limpeza, guarda e conservação;</li><li>comunicar à organização quando o EPI ficar impróprio para uso;</li><li>cumprir as determinações da organização sobre o uso adequado.</li></ul>',
          'A recusa injustificada ao uso do EPI fornecido constitui <b>ato faltoso</b> (CLT, art. 158, parágrafo único).'],
      k: ['EPI guardado no armário não protege ninguém.',
          'Percebeu dano, desgaste ou desconforto que impeça o uso? Comunique e peça a troca.'],
      v: [['f_9_JcHA9VQ','Quais as responsabilidades do trabalhador sobre os EPIs?','Thiago Santos Machado','orientação']] },

    { t: 'Processo de seleção de EPI: critérios, adequação e compatibilidade',
      r: ['A seleção deve considerar (6.5.2): a atividade exercida; as medidas de prevenção existentes; a eficácia do EPI para o risco; as normas técnicas; as exigências de outras NRs; a adequação ao trabalhador (tamanho, conforto) e a <b>compatibilidade</b> quando vários EPIs são usados juntos.',
          'O trabalhador deve participar: EPI desconfortável tende a ser abandonado.'],
      k: ['Pessoas com deficiência devem ter EPI adaptado às suas condições.',
          'Óculos + respirador + protetor auricular: testar juntos para garantir vedação e conforto.',
          'Consultar o CA e o manual do fabricante antes de comprar.'],
      v: [] },

    { t: 'Uso, ajuste, conservação, guarda, higienização, manutenção e substituição',
      r: ['O EPI só protege se for <b>usado corretamente durante todo o tempo de exposição</b>. Protetor auricular mal inserido ou respirador com barba sob a vedação perdem grande parte da eficácia.',
          'Guarda em local limpo e seco, longe de produtos químicos e do sol; higienização conforme o fabricante; substituição quando danificado, vencido ou ao fim da vida útil.'],
      k: ['Protetor auditivo tipo plug: puxar a orelha para cima e para trás, inserir e segurar alguns segundos.',
          'Respirador PFF: fazer o teste de vedação a cada colocação; barba impede a vedação.',
          'Não emprestar EPI de uso pessoal.'],
      v: [['Hvnj6G3-7Bk','Protetor auditivo tipo plug: como colocar corretamente','Bianca Fono','orientação'],
          ['j-pNsWlPa2E','Orientações sobre o uso da máscara PFF2/N95','SESI MS','orientação'],
          ['rgyFh9vqsoc','Teste de vedação da máscara PFF2','FUNDACENTRO','orientação'],
          ['HL0QZd9Msbs','Higienização de EPIs','Pierri Ocupacional','orientação']] },

    { t: 'Limitações de proteção e importância do CA',
      r: ['Todo EPI tem limites: um protetor auricular tem atenuação definida, uma luva protege contra determinados agentes e não outros, um respirador tem fator de proteção e tipo de filtro específicos.',
          'O <b>Certificado de Aprovação (CA)</b> comprova que o modelo foi avaliado. O número do CA deve estar gravado no EPI e pode ser consultado no sistema oficial do MTE. A validade do CA não se confunde com a validade (vida útil) do produto.'],
      k: ['Consultar o CA: tipo de proteção aprovada, restrições e laudo.',
          'Luva "multiuso" pode não proteger contra o produto químico usado.',
          'O manual do fabricante traz as limitações e a vida útil.'],
      v: [['ABMHwTITY4Y','Certificado de Aprovação (CA) – fundamentos e consulta','Paulo Christo – Instrução Ocupacional','orientação']] },

    { t: 'Principais tipos de EPI (Anexo I da NR-06)',
      r: ['O Anexo I da NR-06 lista os EPIs por parte do corpo protegida:'
          + '<ul><li><b>Cabeça</b>: capacete, capuz;</li><li><b>Olhos e face</b>: óculos, protetor facial, máscara de solda;</li><li><b>Auditiva</b>: protetor circum-auricular (concha) e de inserção (plug);</li><li><b>Respiratória</b>: peças semifaciais e faciais filtrantes, respiradores com filtro, de adução de ar;</li><li><b>Tronco</b>: vestimentas e aventais;</li><li><b>Membros superiores</b>: luvas, mangas, cremes de proteção;</li><li><b>Membros inferiores</b>: calçados, perneiras, meias;</li><li><b>Corpo inteiro</b>: macacões e vestimentas de corpo inteiro;</li><li><b>Contra quedas com diferença de nível</b>: cinturão tipo paraquedista, talabarte, trava-quedas.</li></ul>'],
      k: ['Cada EPI deve ser escolhido para o risco específico da atividade.',
          'Os vídeos abaixo mostram casos reais em que o EPI evitou lesões graves.'],
      v: [['ofIVM01xJx8','Capacete salva a vida de funcionário na construção civil','Sinergiasst','acidente'],
          ['5rTonmJYPmw','Óculos de proteção salva mecânico de ficar cego','SBT News','acidente'],
          ['ffzHV8Q3WLk','Napo – proteção da cabeça','Royal Segurança do Trabalho','orientação']] },

    { t: 'Registros e controle do fornecimento, uso e conservação',
      r: ['A organização deve registrar o fornecimento de EPI ao trabalhador, podendo usar livros, fichas ou sistema eletrônico, inclusive com biometria (6.5.1 h e 6.5.3).',
          'O controle deve permitir saber <b>qual EPI, com qual CA, foi entregue a quem e quando</b>, além das trocas e do treinamento realizado.'],
      k: ['Ficha de EPI: nome, função, EPI, nº do CA, quantidade, data de entrega e assinatura.',
          'Guardar os registros: são prova em fiscalização e em ações trabalhistas.',
          'Inspeções periódicas de uso ajudam a corrigir desvios antes do acidente.'],
      v: [] }
  ]
}
};
