const sources = {
  iaeaReporting: {
    publisher: "World Nuclear News",
    title: "Atualização da AIEA sobre a interrupção",
    date: "2026-11-27",
    url: "https://world-nuclear-news.org/articles/iaea-seeks-fresh-local-ceasefire-for-zaporizhzhia-power-line-repairs",
    note: "Descreve a perda da rede externa de 25 de novembro e as negociações para o reparo."
  },
  reuters: {
    publisher: "Reuters",
    title: "Negociação para reparar a conexão elétrica",
    date: "2026-11-27",
    url: "https://www.reuters.com/business/energy/iaea-working-with-russia-ukraine-ceasefire-repair-power-link-zaporizhzhia-2026-11-27/",
    note: "Reporta os esforços da AIEA por uma trégua local após a interrupção."
  },
  earlyRestoration: {
    publisher: "Energoatom",
    title: "Religação do dia 8 de novembro",
    date: "2026-11-08",
    url: "https://energoatom.com.ua/en/news/zovnisnje-elektrozivlennia-zaporizkoyi-aes-vidnovleno",
    note: "Comunicado sobre uma interrupção anterior, publicado antes da queda de 25 de novembro."
  },
  jma: {
    publisher: "JMA",
    title: "Balanço sísmico de abril",
    date: "2026-05-13",
    url: "https://www.jma.go.jp/jma/press/2605/13a/2604jishin.html",
    note: "A Agência Meteorológica do Japão registra magnitude 7,7 e uma onda de 79 cm em Kuji."
  },
  afpJapan: {
    publisher: "AFP",
    title: "Checagem do vídeo atribuído ao Japão em 2026",
    date: "2026-04-30",
    url: "https://factcheck.afp.com/doc.afp.com.A96Y3WN",
    note: "Identifica a mesma cena em uma gravação já publicada em dezembro de 2011."
  }
};

export const records = [
  {
    id: "zaporizhzhia-religacao",
    status: "lacuna",
    date: "2026-11-30",
    theme: "Segurança nuclear",
    region: "Europa",
    place: "Zaporizhzhia, Ucrânia",
    title: "Religação de Zaporizhzhia segue sem confirmação",
    summary: "A busca de 30 de novembro não confirmou o retorno da energia externa após a queda do dia 25.",
    claim: "O estado da conexão externa em 30 de novembro não pôde ser verificado nas fontes públicas consultadas.",
    confidence: null,
    confidenceReason: "A informação sobre o estado da conexão após os boletins consultados é insuficiente para uma estimativa.",
    support: "A cobertura de 27 de novembro citava negociações para reparar a conexão. A busca por atualizações até o dia 30 não localizou confirmação de conclusão do reparo.",
    counter: "A Energoatom publicou uma religação em 8 de novembro. Esse comunicado se refere ao episódio anterior à interrupção de 25 de novembro.",
    unknown: "Uma confirmação datada, posterior à queda do dia 25, com o horário em que a energia externa foi restabelecida.",
    sources: [sources.iaeaReporting, sources.reuters, sources.earlyRestoration]
  },
  {
    id: "ebola-emergencia",
    status: "fato",
    date: "2026-11-27",
    theme: "Saúde pública",
    region: "África",
    place: "República Democrática do Congo",
    title: "OMS mantém emergência internacional de Ebola",
    summary: "A OMS confirmou em 27 de novembro que a epidemia no Congo continua sendo uma emergência de saúde pública de importância internacional.",
    claim: "A direção-geral da OMS manteve a classificação de emergência internacional e atualizou as recomendações em novembro.",
    confidence: 95,
    confidenceReason: "A organização responsável pela decisão publicou o ato e o confirmou em comunicado posterior.",
    support: "A OMS divulgou as recomendações temporárias em 25 de novembro e reafirmou a classificação em 27 de novembro.",
    counter: "O boletim de 20 de novembro registra queda de casos em algumas áreas do Congo. Essa melhora local convivia com transmissão elevada no conjunto do país.",
    unknown: "A evolução da transmissão depois do recorte dos boletins citados.",
    sources: [
      {
        publisher: "OMS",
        title: "Comunicado sobre a decisão de novembro",
        date: "2026-11-27",
        url: "https://www.who.int/news/item/27-11-2026-who-issues-updated-ebola-response-recommendations--calling-for-improved-security-and-accelerated-research",
        note: "Confirma a manutenção da classificação internacional."
      },
      {
        publisher: "OMS",
        title: "Boletim epidemiológico de novembro",
        date: "2026-11-20",
        url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON630",
        note: "Descreve o recorte até 17 de novembro e a diferença na evolução entre áreas."
      }
    ]
  },
  {
    id: "zaporizhzhia-interrupcao",
    status: "fato",
    date: "2026-11-27",
    theme: "Segurança nuclear",
    region: "Europa",
    place: "Zaporizhzhia, Ucrânia",
    title: "Usina de Zaporizhzhia perdeu energia externa",
    summary: "A rede externa caiu em 25 de novembro e geradores de emergência assumiram o fornecimento.",
    claim: "A usina nuclear perdeu a energia da rede em 25 de novembro, segundo relatos da operadora ucraniana e da AIEA reproduzidos na imprensa.",
    confidence: 95,
    confidenceReason: "O registro da operadora coincide com as informações atribuídas à AIEA em duas coberturas.",
    support: "A operadora publicou a ocorrência do dia 25. A cobertura de 27 de novembro detalhou o uso de energia de emergência e o pedido de reparo.",
    counter: "No boletim citado pela World Nuclear News, os parâmetros de temperatura do refrigerante ainda estavam dentro dos limites operacionais na hora da medição. A informação tem alcance limitado àquele recorte.",
    unknown: "A confirmação da religação externa e a duração total da interrupção.",
    sources: [
      {
        publisher: "Energoatom",
        title: "Comunicado sobre a perda de energia externa",
        date: "2026-11-25",
        url: "https://energoatom.com.ua/en/news/cerez-vorozii-obstril-zaporizka-aes-znovu-vtratila-zovnisnje-zivlennia",
        note: "Comunicado da operadora ucraniana sobre o evento de 25 de novembro."
      },
      sources.iaeaReporting,
      sources.reuters
    ]
  },
  {
    id: "el-nino-previsao",
    status: "hipotese",
    date: "2026-11-12",
    theme: "Clima",
    region: "Global",
    place: "Pacífico equatorial",
    title: "El Niño pode seguir forte até março de 2027",
    summary: "A NOAA projetou mais de 79% de chance de El Niño forte ou muito forte no trimestre de janeiro a março.",
    claim: "A projeção sazonal de novembro aponta para El Niño forte ou muito forte entre janeiro e março de 2027.",
    confidence: 85,
    confidenceReason: "Estimativa editorial baseada em dados observados e na convergência das previsões. O valor de mais de 79% é a probabilidade publicada pela NOAA.",
    support: "Os modelos da NOAA e da OMM apontam El Niño intenso no início do verão do Hemisfério Sul, com os prognósticos da NOAA cobrindo também o trimestre até março.",
    counter: "O consenso da NOAA indica que o fenômeno começa a enfraquecer no início de 2027. A intensidade e os efeitos locais podem variar.",
    unknown: "A intensidade efetivamente observada no trimestre e os impactos de chuva e calor em cada região.",
    sources: [
      {
        publisher: "NOAA / CPC",
        title: "Discussão diagnóstica de novembro",
        date: "2026-11-12",
        url: "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_nov2026/ensodisc.pdf",
        note: "Boletim com a probabilidade trimestral e a perspectiva de enfraquecimento."
      },
      {
        publisher: "OMM",
        title: "Projeção climática sazonal",
        date: "2026-10-21",
        url: "https://public.wmo.int/resources/publication-series/global-seasonal-climate-updates/gscu-ndj2026",
        note: "Conjunto de previsões para novembro de 2026 a janeiro de 2027."
      }
    ]
  },
  {
    id: "temperatura-global",
    status: "fato",
    date: "2026-11-09",
    theme: "Clima",
    region: "Global",
    place: "Média global",
    title: "Temperatura global ficou 1,47 °C acima da média pré-industrial",
    summary: "A estimativa da OMM cobre janeiro a setembro de 2026 e usa 1850–1900 como referência.",
    claim: "A Organização Meteorológica Mundial estimou uma anomalia média global de cerca de +1,47 °C nos nove primeiros meses de 2026.",
    confidence: 95,
    confidenceReason: "O valor e o intervalo estão no relatório da OMM. O acompanhamento do Copernicus também registrou calor excepcional em uma janela diferente.",
    support: "A edição da COP31 da OMM relata aproximadamente +1,47 °C no recorte janeiro–setembro.",
    counter: "O Copernicus publicou uma estimativa diferente para uma janela mais longa. O período e a série utilizados importam na comparação.",
    unknown: "A média de janeiro a dezembro e a posição final de 2026 no ranking anual.",
    sources: [
      {
        publisher: "OMM",
        title: "Estado do clima para a COP31",
        date: "2026-11-09",
        url: "https://public.wmo.int/resources/publication-series/state-of-climate-update-cop/state-of-climate-update-cop31",
        note: "Fonte direta do valor de janeiro a setembro."
      },
      {
        publisher: "Copernicus / C3S",
        title: "Boletim com dados até outubro",
        date: "2026-11-11",
        url: "https://climate.copernicus.eu/2026-and-4-year-global-temperature-average-track-exceed-15degc-above-pre-industrial-levels",
        note: "Acompanha outro recorte temporal e projeta a média anual."
      }
    ]
  },
  {
    id: "video-venezuela",
    status: "boato",
    verdict: "Boato refutado",
    date: "2026-06-29",
    theme: "Terremotos e tsunamis",
    region: "América do Sul",
    place: "La Guaira, Venezuela",
    title: "Vídeo de tsunami atribuído à Venezuela foi gravado no Japão",
    summary: "A AFP localizou o vídeo compartilhado após os tremores venezuelanos em uma gravação japonesa de 2011.",
    claim: "Postagens associaram o vídeo à costa venezuelana depois dos terremotos de 24 de junho. A checagem identifica o porto de Kuji, no Japão.",
    confidence: 95,
    confidenceReason: "A publicação anterior e os elementos geográficos identificados sustentam a refutação.",
    support: "Os terremotos costeiros foram reais, conforme divulgação do USGS. A AFP documentou a circulação do vídeo na sequência.",
    counter: "A AFP encontrou a mesma gravação publicada em 2011 pelo Earthquake Engineering Research Institute e conferiu a paisagem de Kuji. O boletim das 23h15 UTC informou que não havia ameaça de tsunami em vigor para o tremor de magnitude 7,5.",
    unknown: "A checagem cobre esse vídeo específico. Outras imagens do evento exigem verificação individual.",
    sources: [
      {
        publisher: "AFP",
        title: "Checagem e geolocalização do vídeo",
        date: "2026-06-29",
        url: "https://factcheck.afp.com/doc.afp.com.B8DR7T9",
        note: "Documenta a publicação de 2011 e a comparação visual com o porto japonês."
      },
      {
        publisher: "USGS",
        title: "Sequência de terremotos na Venezuela",
        date: "2026-06-29",
        url: "https://www.usgs.gov/programs/landslide-hazards/science/2026-venezuela-sequence-earthquake-triggered-landslide-hazards",
        note: "Registra dois tremores no norte do país em 24 de junho."
      },
      {
        publisher: "NOAA / PTWC",
        title: "Boletim de ameaça de tsunami das 23h15 UTC",
        date: "2026-06-24",
        url: "https://www.tsunami.gov/?p=PHEB/2026/06/24/26175001/3/WECA40",
        note: "Boletim das 23h15 UTC sem ameaça de tsunami para o evento indicado."
      }
    ]
  },
  {
    id: "tsunami-japao",
    status: "fato",
    date: "2026-05-13",
    theme: "Terremotos e tsunamis",
    region: "Ásia",
    place: "Kuji, Japão",
    title: "Tsunami de 79 cm foi medido em Kuji",
    summary: "A agência japonesa registrou a onda depois do terremoto de magnitude 7,7 de 20 de abril.",
    claim: "O balanço oficial de maio confirma ondas de tsunami em trechos da costa do Pacífico do Japão, incluindo 79 cm no porto de Kuji.",
    confidence: 95,
    confidenceReason: "O balanço oficial informa o ponto de medição e a altura. A cobertura da AFP confirma a mesma ordem de grandeza.",
    support: "A Agência Meteorológica do Japão registrou 79 cm em Kuji e 39 cm em Urakawa no balanço de abril.",
    counter: "Vídeos antigos de ondas maiores circularam depois do tremor. A AFP mostrou que pelo menos um deles é de 2011.",
    unknown: "A medição documenta Kuji. O alcance do impacto em pontos sem medição não está estabelecido nesta ficha.",
    sources: [sources.jma, sources.afpJapan]
  },
  {
    id: "video-japao",
    status: "boato",
    verdict: "Boato refutado",
    date: "2026-04-30",
    theme: "Terremotos e tsunamis",
    region: "Ásia",
    place: "Ishinomaki, Japão",
    title: "Vídeo de 2011 foi atribuído a tsunami japonês de 2026",
    summary: "A AFP rastreou a cena apresentada como recente a uma publicação de dezembro de 2011.",
    claim: "Uma gravação que circulou depois do terremoto de abril de 2026 foi apresentada como imagem do tsunami daquela semana.",
    confidence: 95,
    confidenceReason: "A data da publicação anterior e a correspondência visual sustentam a refutação da atribuição.",
    support: "O terremoto e as ondas de abril de 2026 foram reais. A AFP localizou a postagem que usou essas notícias para atribuir uma gravação ao evento.",
    counter: "A cena já aparecia em vídeo publicado em dezembro de 2011, identificado como o tsunami em Ishinomaki.",
    unknown: "A checagem cobre a gravação localizada pela AFP. Outras imagens precisam de verificação própria.",
    sources: [sources.afpJapan, sources.jma]
  },
  {
    id: "uap-oman-pr117",
    status: "lacuna",
    date: "2026-11-30",
    theme: "UFOs / UAP",
    region: "Oriente Médio",
    place: "Golfo de Omã",
    title: "Vídeo do golfo de Omã segue sem identificação pública",
    summary: "Os EUA divulgaram em 2026 o vídeo de um possível OVNI registrado em 2021. A ficha oficial classifica o relato como não resolvido.",
    claim: "A identidade do que aparece no vídeo DOW-UAP-PR117 não pôde ser verificada na documentação pública consultada.",
    confidence: null,
    confidenceReason: "O material disponível permite confirmar que o registro foi publicado, mas a imagem é insuficiente para estimar o que aparece nela.",
    support: "A ficha oficial disponibiliza 16 segundos de vídeo de 2021, publicados em agosto de 2026. O registro integra um lote de documentos desclassificados.",
    counter: "A gravação foi feita com um celular apontado para a tela de um sensor infravermelho. Borrões e cintilação podem ser efeitos dessa cópia, e a descrição oficial não identifica o objeto.",
    unknown: "A origem do alvo, seu tamanho e sua trajetória com base nos dados originais do sensor.",
    sources: [
      {
        publisher: "DVIDS / AARO",
        title: "Vídeo e ficha do caso PR117",
        date: "2026-08-07",
        url: "https://www.dvidshub.net/video/1017793/dow-uap-pr117-unresolved-uap-report-gulf-oman-2021",
        note: "Publica a cópia do vídeo e explica as limitações da gravação."
      },
      {
        publisher: "The UAP Reading Room",
        title: "Índice do caso PR117 e links de origem",
        date: "2026-08-07",
        url: "https://uapreadingroom.com/file/dow-uap-pr117/",
        note: "Organiza os registros públicos do quinto lote. Sua descrição se baseia no acervo oficial."
      }
    ]
  },
  {
    id: "uap-al-taqaddum-baloes",
    status: "fato",
    date: "2025-09-08",
    theme: "UFOs / UAP",
    region: "Oriente Médio",
    place: "Al Taqaddum, Iraque",
    title: "Análise de um OVNI no Iraque apontou um grupo de balões",
    summary: "O relatório de 2025 avaliou como compatível com balões o objeto filmado em 2017.",
    claim: "O AARO publicou uma análise que atribui, com alta confiança, as características do objeto em Al Taqaddum a um conjunto de balões.",
    confidence: 95,
    confidenceReason: "O relatório oficial sustenta que essa foi a conclusão da equipe. A confiança editorial se refere à atribuição desse resultado ao AARO.",
    support: "A equipe comparou a aparência e o movimento registrados com os de agrupamentos de balões já identificados.",
    counter: "O registro foi feito à distância. A avaliação se baseia nas imagens e nas características observáveis do alvo.",
    unknown: "O modelo exato dos balões e de onde teriam partido.",
    sources: [
      {
        publisher: "AARO",
        title: "Relatório de resolução de Al Taqaddum",
        date: "2025-09-08",
        url: "https://www.aaro.mil/Portals/136/PDFs/case_resolution_reports/AARO_Al_Taqaddam_Case_Resolution_Final.pdf",
        note: "Documento datado de 8 de setembro com as observações e a avaliação do caso."
      },
      {
        publisher: "DVIDS / AARO",
        title: "Vídeo público de Al Taqaddum",
        date: "2025-04-29",
        url: "https://www.dvidshub.net/video/960331/al-taqaddum-object",
        note: "Apresenta o vídeo e a avaliação de que a imagem é compatível com balões."
      }
    ]
  },
  {
    id: "gaza-abrigos-novembro",
    status: "fato",
    date: "2026-11-26",
    theme: "Guerras e conflitos",
    region: "Oriente Médio",
    place: "Faixa de Gaza",
    title: "ONU registrou ajuda de abrigo a 10.780 domicílios em Gaza",
    summary: "O balanço humanitário de 17 a 23 de novembro descreve a distribuição de itens de abrigo e os riscos persistentes com as chuvas.",
    claim: "OCHA informou que organizações parceiras atenderam 10.780 domicílios com itens de abrigo ou uso doméstico no período de 17 a 23 de novembro.",
    confidence: 95,
    confidenceReason: "O número e o período constam no boletim da coordenação humanitária. O relatório do UNICEF contextualiza as necessidades de inverno.",
    support: "O balanço registra distribuição de tendas, materiais de proteção e itens domésticos, além de intervenções para reduzir alagamentos.",
    counter: "O total inclui diferentes tipos de assistência. O UNICEF aponta que ainda havia obstáculos para a entrada de insumos e para reparos contra alagamentos.",
    unknown: "Quantos domicílios continuaram sem abrigo adequado depois do período coberto.",
    sources: [
      {
        publisher: "ONU / OCHA",
        title: "Boletim humanitário de 26 de novembro",
        date: "2026-11-26",
        url: "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026",
        note: "A seção de abrigos informa o total de domicílios atendidos no período."
      },
      {
        publisher: "UNICEF",
        title: "Situação humanitária e preparação para o inverno",
        date: "2026-11-27",
        url: "https://www.unicef.org/media/186586/file/State-of-Palestine-Humanitarian-Situation-Update-%28Gaza-Strip-and-West-Bank-Winterization%29-27-November-2026.pdf.pdf",
        note: "Descreve riscos de alagamento e obstáculos para ampliar a assistência."
      }
    ]
  },
  {
    id: "ucrania-vitimas-civis-outubro",
    status: "fato",
    date: "2026-11-16",
    theme: "Guerras e conflitos",
    region: "Europa",
    place: "Ucrânia",
    title: "ONU verificou pelo menos 372 mortes de civis na Ucrânia em outubro",
    summary: "A missão de monitoramento registrou também 1.981 civis feridos no mês.",
    claim: "O balanço da missão de Direitos Humanos da ONU contabilizou pelo menos 372 civis mortos e 1.981 feridos em outubro de 2026.",
    confidence: 95,
    confidenceReason: "O número reproduz o balanço da missão e o comunicado que o resume. A estimativa se refere à contagem verificável na data da publicação.",
    support: "A missão publicou as duas contagens mensais em 16 de novembro e reiterou os números no dia seguinte.",
    counter: "A missão informa que a falta de acesso e de fontes independentes impediu a verificação de muitas alegações em áreas ocupadas e na Rússia.",
    unknown: "O total de vítimas além dos casos que a missão conseguiu verificar.",
    sources: [
      {
        publisher: "ONU Direitos Humanos",
        title: "Proteção de civis no conflito armado, outubro de 2026",
        date: "2026-11-16",
        url: "https://ukraine.ohchr.org/en/Protection-of-Civilians-in-Armed-Conflict-October-2026",
        note: "Balanço mensal com os totais e as limitações de acesso."
      },
      {
        publisher: "ONU Direitos Humanos",
        title: "Comunicado sobre a evolução das vítimas civis",
        date: "2026-11-17",
        url: "https://ukraine.ohchr.org/en/In-Ukraine-Civilians-Die-at-Alarming-Rates-Amid-Intensifying-Attacks-UN-Human-Rights-Officials-Say",
        note: "Reitera os números de outubro e distingue os acontecimentos posteriores."
      }
    ]
  },
  {
    id: "cop31-acordos-antalia",
    status: "fato",
    date: "2026-11-23",
    theme: "Decisões políticas",
    region: "Global",
    place: "Antália, Turquia",
    title: "COP31 aprovou decisões específicas e terminou sem acordo sobre o texto geral",
    summary: "Os países decidiram manter o programa de transição justa por mais três anos e avançaram em medidas de adaptação.",
    claim: "A COP31 adotou decisões em áreas como transição justa e adaptação. Os países não chegaram a um consenso sobre o texto geral proposto pela presidência.",
    confidence: 95,
    confidenceReason: "O comunicado da convenção e o balanço da biblioteca do Parlamento britânico concordam sobre as decisões adotadas e a falta de consenso no texto geral.",
    support: "A ONU registrou a extensão do programa de trabalho de transição justa e a criação de um grupo para aprimorar indicadores de adaptação.",
    counter: "A falta de consenso deixou temas pendentes. O balanço parlamentar destaca o tratamento dos combustíveis fósseis e o financiamento da adaptação.",
    unknown: "Os compromissos que poderão ser aprovados na próxima COP e como as medidas adotadas serão implementadas.",
    sources: [
      {
        publisher: "UNFCCC",
        title: "Comunicado oficial sobre o resultado da COP31",
        date: "2026-11-23",
        url: "https://unfccc.int/news/cop31-delivers-important-progress-across-negotiations-and-action-agenda-advancing-implementation-but",
        note: "Descreve as decisões alcançadas e a falta de consenso para o texto geral."
      },
      {
        publisher: "House of Commons Library",
        title: "Balanço da COP31 e temas ainda em negociação",
        date: "2026-11-27",
        url: "https://commonslibrary.parliament.uk/research-briefings/cbp-12303/",
        note: "Resume o que foi aprovado e quais questões ficaram em aberto."
      }
    ]
  },
  {
    id: "cinema-jogos-vorazes-thanksgiving",
    status: "fato",
    date: "2026-11-29",
    theme: "Cinema",
    region: "América do Norte",
    place: "Bilheteria norte-americana",
    title: "Novo Jogos Vorazes liderou a bilheteria norte-americana no feriado",
    summary: "Sunrise on the Reaping ficou à frente de Focker In-Law e Hexed nas tabelas consultadas.",
    claim: "The Hunger Games: Sunrise on the Reaping manteve o primeiro lugar na bilheteria doméstica norte-americana no fim de semana de Ação de Graças.",
    confidence: 95,
    confidenceReason: "A Associated Press e o Box Office Mojo colocam o filme na liderança, apesar das diferenças de recorte e valores entre os levantamentos.",
    support: "O ranking publicado pela AP no domingo e a tabela do feriado no Box Office Mojo mostram a mesma ordem nas três primeiras posições.",
    counter: "O ranking cobre a bilheteria doméstica. As fontes usam períodos e estimativas diferentes para o faturamento.",
    unknown: "Quanto o filme fechará de bilheteria ao fim da exibição no circuito.",
    sources: [
      {
        publisher: "Associated Press",
        title: "Ranking de bilheteria no fim de semana",
        date: "2026-11-29",
        url: "https://apnews.com/article/thanksgiving-box-office-hexed-hunger-games-884ada326cf852bac6c47380a5febd1a",
        note: "Registra a liderança no segundo fim de semana de exibição."
      },
      {
        publisher: "Box Office Mojo",
        title: "Tabela do feriado de 26 a 29 de novembro",
        date: "2026-11-29",
        url: "https://www.boxofficemojo.com/holiday/us_thanksgiving_4/2026/",
        note: "Confirma as três primeiras posições no recorte de quatro dias."
      }
    ]
  },
  {
    id: "games-gta-vi-lancamento",
    status: "fato",
    date: "2026-11-19",
    theme: "Games",
    region: "Global",
    place: "Lançamento mundial",
    title: "GTA VI estreou no PS5 e Xbox Series X|S",
    summary: "A Rockstar anunciou o lançamento mundial em 19 de novembro. O PS4 ficou fora da lista de consoles do lançamento.",
    claim: "A Rockstar confirmou a disponibilidade mundial de Grand Theft Auto VI para PlayStation 5 e Xbox Series X|S em 19 de novembro de 2026.",
    confidence: 95,
    confidenceReason: "A página de lançamento da Rockstar coincide com as informações divulgadas por PlayStation e Xbox.",
    support: "A editora anunciou a estreia e os canais brasileiros das duas plataformas divulgaram a mesma data.",
    counter: "A Xbox anunciou acesso por nuvem em aparelhos adicionais. Disponibilidade por streaming é diferente de uma versão nativa para esses aparelhos.",
    unknown: "Uma data oficial para PC nas fontes consultadas.",
    sources: [
      {
        publisher: "Rockstar Games",
        title: "Página oficial do lançamento de GTA VI",
        date: "2026-11-19",
        url: "https://www.rockstargames.com/VI/out-now",
        note: "Confirma a disponibilidade mundial e as plataformas anunciadas."
      },
      {
        publisher: "PlayStation Brasil",
        title: "Anúncio da estreia para PS5",
        date: "2026-11-18",
        url: "https://blog.br.playstation.com/2026/11/18/grand-theft-auto-vi-chega-amanha-dia-19-de-novembro",
        note: "Informa a data e a versão da PlayStation Store."
      },
      {
        publisher: "Xbox Wire Brasil",
        title: "Disponibilidade via Xbox Cloud Gaming",
        date: "2026-11-10",
        url: "https://news.xbox.com/pt-br/2026/11/10/grand-theft-auto-vi-chega-ao-xbox-one-e-xbox-series-xs-por-meio-do-xbox-cloud-gaming/",
        note: "Esclarece em quais aparelhos o acesso anunciado depende da nuvem."
      }
    ]
  },
  {
    id: "tecnologia-ariane-amazon-leo",
    status: "fato",
    date: "2026-11-24",
    theme: "Tecnologia",
    region: "América do Sul",
    place: "Kourou, Guiana Francesa",
    title: "Ariane 6 levou 36 satélites da Amazon Leo à órbita",
    summary: "A missão de 24 de novembro saiu da Guiana Francesa e colocou os satélites de comunicação em órbita baixa.",
    claim: "A Arianespace confirmou o lançamento e a separação dos 36 satélites da missão VA271 para a constelação de conectividade Amazon Leo.",
    confidence: 95,
    confidenceReason: "O operador do lançamento e a Agência Espacial Europeia registram a mesma data, missão e quantidade de satélites.",
    support: "A Arianespace publicou o resultado da missão em 24 de novembro. A ESA registrou a operação na ficha do Ariane 6.",
    counter: "A missão informa a entrega orbital. A disponibilidade comercial da rede depende de etapas posteriores.",
    unknown: "Quando essa capacidade adicional estará disponível ao público em cada país.",
    sources: [
      {
        publisher: "Arianespace",
        title: "Comunicado de conclusão da missão VA271",
        date: "2026-11-24",
        url: "https://newsroom.arianespace.com/arianespace-successfully-launches-another-36-amazon-leo-satellites-on-ariane-6s-10th-flight/",
        note: "Registra o lançamento e a separação da carga."
      },
      {
        publisher: "ESA",
        title: "Ficha do Ariane 6 e histórico de lançamentos",
        date: "2026-11-24",
        url: "https://www.esa.int/missions/about-us/directorates/space-transportation/ariane/ariane-6",
        note: "A entrada de 24 de novembro confirma a missão VA271 e a quantidade de satélites."
      }
    ]
  }
];
