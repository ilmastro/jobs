const JOBS = [
  {
    id: "ict-servicedesk-zutphen",
    title: "ICT-medewerker servicedesk",
    employer: "Publieke organisatie",
    location: "Zutphen",
    region: "Stedendriehoek",
    category: "ICT",
    hoursMin: 32,
    hoursMax: 36,
    education: "MBO 4 / HBO",
    posted: "2026-07-30",
    closingDate: "2026-08-16",
    featured: true,
    summary: "Ondersteun collega’s bij technische vragen en zorg dat digitale werkplekken soepel blijven functioneren.",
    description: "In deze functie bent u het eerste aanspreekpunt voor ICT-vragen. U analyseert meldingen, lost verstoringen op en helpt gebruikers op een duidelijke en vriendelijke manier verder.",
    responsibilities: [
      "Registreren en oplossen van incidenten en verzoeken",
      "Ondersteunen bij Microsoft 365, accounts en werkplekken",
      "Doorzetten van complexere meldingen naar de juiste specialist"
    ],
    requirements: [
      "MBO 4 of HBO werk- en denkniveau",
      "Klantgerichte en rustige communicatiestijl",
      "Basiskennis van Windows, Microsoft 365 en servicedeskprocessen"
    ],
    tags: ["Microsoft 365", "Servicedesk", "Hybride"],
    sourceUrl: ""
  },
  {
    id: "activiteitenbegeleider-deventer",
    title: "Activiteitenbegeleider",
    employer: "Zorgorganisatie IJsselstreek",
    location: "Deventer",
    region: "Stedendriehoek",
    category: "Zorg & welzijn",
    hoursMin: 24,
    hoursMax: 28,
    education: "MBO 4",
    posted: "2026-07-28",
    closingDate: "2026-08-14",
    featured: false,
    summary: "Ontwikkel betekenisvolle activiteiten en ondersteun deelnemers bij structuur, herstel en sociale verbinding.",
    description: "U begeleidt deelnemers tijdens creatieve, praktische en sociale activiteiten. Daarbij kijkt u naar mogelijkheden, tempo en persoonlijke doelen.",
    responsibilities: [
      "Voorbereiden en begeleiden van groepsactiviteiten",
      "Signaleren van behoeften en voortgang",
      "Samenwerken met begeleiders en behandelaren"
    ],
    requirements: [
      "MBO 4 richting zorg of sociaal werk",
      "Geduld, initiatief en duidelijke grenzen",
      "Ervaring met groepsbegeleiding is een pre"
    ],
    tags: ["Dagbesteding", "Sociaal werk", "Mensgericht"],
    sourceUrl: ""
  },
  {
    id: "junior-data-analist-apeldoorn",
    title: "Junior data-analist",
    employer: "Regionaal kenniscentrum",
    location: "Apeldoorn",
    region: "Stedendriehoek",
    category: "Data & analyse",
    hoursMin: 32,
    hoursMax: 40,
    education: "HBO",
    posted: "2026-07-25",
    closingDate: "2026-08-20",
    featured: true,
    summary: "Vertaal gegevens naar heldere inzichten en ondersteun teams bij betere, onderbouwde beslissingen.",
    description: "U verzamelt en controleert gegevens, bouwt overzichtelijke rapportages en helpt collega’s om cijfers correct te interpreteren.",
    responsibilities: [
      "Opschonen en analyseren van datasets",
      "Bouwen van dashboards en periodieke rapportages",
      "Bespreken van bevindingen met interne opdrachtgevers"
    ],
    requirements: [
      "HBO-niveau, bijvoorbeeld ICT, economie of data",
      "Ervaring met Excel; Power BI is een pre",
      "Nauwkeurig, nieuwsgierig en communicatief"
    ],
    tags: ["Power BI", "Excel", "Rapportage"],
    sourceUrl: ""
  },
  {
    id: "administratief-medewerker-arnhem",
    title: "Administratief medewerker",
    employer: "Dienstverlening Midden-Gelderland",
    location: "Arnhem",
    region: "Midden-Gelderland",
    category: "Administratie",
    hoursMin: 24,
    hoursMax: 32,
    education: "MBO 3 / 4",
    posted: "2026-07-24",
    closingDate: "2026-08-12",
    featured: false,
    summary: "Zorg voor correcte dossiers, duidelijke communicatie en een soepel verloop van administratieve processen.",
    description: "U verwerkt aanvragen, controleert gegevens en onderhoudt contact met collega’s en inwoners over lopende dossiers.",
    responsibilities: [
      "Verwerken en controleren van documenten",
      "Beantwoorden van administratieve vragen",
      "Bewaken van termijnen en dossierkwaliteit"
    ],
    requirements: [
      "MBO 3 of 4 werk- en denkniveau",
      "Goede beheersing van het Nederlands",
      "Zorgvuldig en betrouwbaar"
    ],
    tags: ["Dossiervorming", "Dienstverlening", "Parttime"],
    sourceUrl: ""
  },
  {
    id: "logistiek-planner-doetinchem",
    title: "Logistiek planner",
    employer: "Technisch productiebedrijf",
    location: "Doetinchem",
    region: "Achterhoek",
    category: "Logistiek",
    hoursMin: 32,
    hoursMax: 40,
    education: "MBO 4",
    posted: "2026-07-22",
    closingDate: "2026-08-18",
    featured: false,
    summary: "Stem mensen, materiaal en transport op elkaar af en houd overzicht wanneer de planning verandert.",
    description: "U maakt dagelijkse planningen, bewaakt levermomenten en schakelt met magazijn, productie en transporteurs.",
    responsibilities: [
      "Opstellen en bijstellen van transportplanningen",
      "Contact houden met leveranciers en chauffeurs",
      "Signaleren en oplossen van knelpunten"
    ],
    requirements: [
      "MBO 4 werk- en denkniveau",
      "Stressbestendig en besluitvaardig",
      "Ervaring met logistieke software is een pre"
    ],
    tags: ["Planning", "Transport", "Productie"],
    sourceUrl: ""
  },
  {
    id: "onderwijsassistent-nijmegen",
    title: "Onderwijsassistent",
    employer: "Scholengroep Rijk van Nijmegen",
    location: "Nijmegen",
    region: "Rijk van Nijmegen",
    category: "Onderwijs",
    hoursMin: 20,
    hoursMax: 28,
    education: "MBO 4",
    posted: "2026-07-20",
    closingDate: "2026-08-11",
    featured: false,
    summary: "Help leerlingen zelfstandig verder en ondersteun docenten tijdens lessen en praktische opdrachten.",
    description: "U begeleidt kleine groepen, helpt bij opdrachten en draagt bij aan een rustige, veilige leeromgeving.",
    responsibilities: [
      "Begeleiden van individuele leerlingen en kleine groepen",
      "Voorbereiden van lesmateriaal",
      "Ondersteunen bij praktische en organisatorische taken"
    ],
    requirements: [
      "Diploma onderwijsassistent of vergelijkbaar",
      "Duidelijke en geduldige communicatie",
      "Affiniteit met jongeren"
    ],
    tags: ["Leerlingbegeleiding", "School", "Parttime"],
    sourceUrl: ""
  },
  {
    id: "monteur-elektrotechniek-almelo",
    title: "Monteur elektrotechniek",
    employer: "Installatiebedrijf Twente",
    location: "Almelo",
    region: "Twente",
    category: "Techniek",
    hoursMin: 36,
    hoursMax: 40,
    education: "MBO 3 / 4",
    posted: "2026-07-18",
    closingDate: "2026-08-22",
    featured: true,
    summary: "Installeer, onderhoud en verbeter elektrotechnische systemen bij uiteenlopende opdrachtgevers.",
    description: "U werkt zelfstandig en in teamverband aan nieuwe installaties, onderhoud en het oplossen van storingen.",
    responsibilities: [
      "Aanleggen en onderhouden van installaties",
      "Uitvoeren van inspecties en metingen",
      "Registreren van werkzaamheden en materiaalgebruik"
    ],
    requirements: [
      "MBO elektrotechniek",
      "VCA of bereid dit te behalen",
      "Rijbewijs B"
    ],
    tags: ["Elektrotechniek", "Onderhoud", "Buitendienst"],
    sourceUrl: ""
  },
  {
    id: "klantadviseur-zwolle",
    title: "Klantadviseur",
    employer: "Maatschappelijke dienstverlener",
    location: "Zwolle",
    region: "Regio Zwolle",
    category: "Klantenservice",
    hoursMin: 28,
    hoursMax: 36,
    education: "MBO 4 / HBO",
    posted: "2026-07-15",
    closingDate: "2026-08-10",
    featured: false,
    summary: "Luister, analyseer en geef inwoners duidelijke antwoorden over diensten, aanvragen en vervolgstappen.",
    description: "U helpt klanten telefonisch en digitaal, legt complexe informatie begrijpelijk uit en zorgt voor een correcte registratie.",
    responsibilities: [
      "Beantwoorden van klantvragen via telefoon en e-mail",
      "Uitleg geven over procedures en voorwaarden",
      "Registreren en opvolgen van contactmomenten"
    ],
    requirements: [
      "MBO 4 of HBO werk- en denkniveau",
      "Sterke mondelinge en schriftelijke communicatie",
      "Rustig blijven bij lastige gesprekken"
    ],
    tags: ["Telefonie", "Dienstverlening", "Communicatie"],
    sourceUrl: ""
  },
  {
    id: "contentmedewerker-ede",
    title: "Contentmedewerker",
    employer: "Regionale communicatieorganisatie",
    location: "Ede",
    region: "Veluwe",
    category: "Communicatie",
    hoursMin: 24,
    hoursMax: 32,
    education: "HBO",
    posted: "2026-07-12",
    closingDate: "2026-08-15",
    featured: false,
    summary: "Maak complexe informatie begrijpelijk met heldere webteksten, nieuwsberichten en praktische content.",
    description: "U schrijft en redigeert content voor websites, nieuwsbrieven en campagnes, met aandacht voor toegankelijkheid en toon.",
    responsibilities: [
      "Schrijven en redigeren van publieksgerichte teksten",
      "Afstemmen met inhoudelijke experts",
      "Bewaken van stijl, structuur en toegankelijkheid"
    ],
    requirements: [
      "HBO-niveau en aantoonbare schrijfvaardigheid",
      "Ervaring met webcontent en CMS",
      "Gevoel voor doelgroep en tone of voice"
    ],
    tags: ["Schrijven", "Webcontent", "Toegankelijkheid"],
    sourceUrl: ""
  }
];

const REPORTS = [
  {
    region: "Achterhoek",
    title: "Kansrijke beroepen in de Achterhoek",
    year: "2025–2026",
    description: "Een overzicht van beroepsgroepen met goede kansen op werk in techniek, zorg, logistiek en dienstverlening.",
    sourceUrl: ""
  },
  {
    region: "Midden-Gelderland",
    title: "Kansrijke beroepen in Midden-Gelderland",
    year: "2025–2026",
    description: "Arbeidsmarktinformatie voor Arnhem en omliggende gemeenten, geordend per beroepsrichting.",
    sourceUrl: ""
  },
  {
    region: "Regio Zwolle",
    title: "Kansrijke beroepen in Regio Zwolle",
    year: "2025–2026",
    description: "Bekijk in welke sectoren werkgevers structureel behoefte hebben aan nieuwe medewerkers.",
    sourceUrl: ""
  },
  {
    region: "Rijk van Nijmegen",
    title: "Kansrijke beroepen in het Rijk van Nijmegen",
    year: "2025–2026",
    description: "Regionale kansen in onder meer zorg, onderwijs, techniek, ICT en publieke dienstverlening.",
    sourceUrl: ""
  },
  {
    region: "Twente",
    title: "Kansrijke beroepen in Twente",
    year: "2025–2026",
    description: "Een praktisch overzicht van beroepen met gunstige vooruitzichten in de regio Twente.",
    sourceUrl: ""
  },
  {
    region: "Veluwe & Stedendriehoek",
    title: "Kansrijke beroepen op de Veluwe en in de Stedendriehoek",
    year: "2025–2026",
    description: "Ontdek groeisectoren en functies waarvoor werkgevers in de regio actief personeel zoeken.",
    sourceUrl: ""
  }
];
