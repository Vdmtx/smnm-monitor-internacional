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
  }
];
