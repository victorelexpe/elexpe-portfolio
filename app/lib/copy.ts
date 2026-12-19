import {
  ABOUT_BIO,
  CONTACT_EMAIL_HREF,
  CONTACT_LINKS,
  CONTACT_PITCH,
  HOME_INTRO,
  HOME_OFFER,
  NAV_LINKS,
  RESEARCH,
  SECTORS,
  SERVICES,
  SOCIAL_LINKS,
} from "./constants";

// Home, Consulting and its service pages exist in both languages; everything else is in English.
export type Locale = "en" | "es";

export const PATHS = {
  home: { en: "/", es: "/es" },
  consulting: { en: "/consulting", es: "/es/consultoria" },
  aiVerification: {
    en: "/consulting/ai-verification",
    es: "/es/consultoria/verificacion-de-ia",
  },
  dataPlatforms: {
    en: "/consulting/google-cloud-data-platforms",
    es: "/es/consultoria/plataformas-de-datos-google-cloud",
  },
  bigqueryCosts: {
    en: "/consulting/bigquery-cost-optimization",
    es: "/es/consultoria/reducir-costes-bigquery",
  },
  aiProduction: {
    en: "/consulting/ai-in-production",
    es: "/es/consultoria/ia-en-produccion",
  },
} as const;

export const localeOf = (pathname: string): Locale =>
  pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";

// The same page in the other language, or that language's home if there is none.
export const otherLanguagePath = (pathname: string) => {
  const from = localeOf(pathname);
  const to = from === "en" ? "es" : "en";
  const page = Object.values(PATHS).find((paths) => paths[from] === pathname);
  return (page ?? PATHS.home)[to];
};

// Opens an email with the questions I need answered already written.
const mailto = (subject: string, questions: string[]) =>
  `${SOCIAL_LINKS.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(questions.map((question) => `${question}\r\n\r\n`).join("\r\n"))}`;

const en = {
  switchLanguage: { label: "ES", title: "Ver en español" },
  nav: {
    links: NAV_LINKS,
    contactLinks: CONTACT_LINKS.map((link) => ({ ...link })),
    contact: "Contact",
    main: "Main navigation",
    mobile: "Mobile navigation",
    open: "Open menu",
    close: "Close menu",
    home: "Victor Elexpe, home",
    notes: "Notes",
  },
  home: {
    intro: HOME_INTRO,
    offer: HOME_OFFER,
    workedAt: "I have worked at",
    start: "How we start",
    steps: [
      {
        title: "You write to me",
        text: "Three lines about what you have, or what you want to build. The email already has the questions in it.",
      },
      {
        title: "We talk it through",
        text: "We look at what a failure would cost you and what is worth checking. If you don't need me, I'll say so.",
      },
      {
        title: "You get a fixed proposal",
        text: "Scope, dates, and price in writing before any work starts, so you know what you are buying.",
      },
    ],
    work: "Where I have worked",
    current: "Now",
    allResearch: "All research",
    help: "How I can help",
    moreConsulting: "More about consulting",
    research: "Research",
    about: "About",
    bio: ABOUT_BIO,
  },
  report: {
    label: "Sample report",
    system: "Customer service agent",
    holds: "Holds",
    fails: "Fails",
    checks: [
      { text: "Answers from the current returns policy", holds: true },
      { text: "Says so when it does not know", holds: false },
      { text: "Never shows another customer's data", holds: true },
      { text: "Ignores orders hidden in an email", holds: false },
      { text: "Asks a person before refunding money", holds: true },
    ],
    verdict: "Don't launch yet",
    next: "Two fixes first, then run the checks again.",
  },
  research: RESEARCH.map(({ slug, title, status, summary }) => ({ slug, title, status, summary })),
  services: SERVICES,
  sectors: SECTORS,
  untangleAlt: "Nine tangled lines that end up parallel and in order",
  consulting: {
    title: "AI, data, and cloud consulting",
    intro:
      "Building software is no longer the slow part. Knowing what to build, whether it works, and who answers for it still is. That is the part I help with.",
    when: "When to call me",
    sectors: "Sectors",
  },
  contact: {
    href: CONTACT_EMAIL_HREF,
    project: "Tell me about your project",
    review: {
      label: "Put my AI to the test",
      href: mailto("Put my AI to the test", [
        "What does your AI system do, and who uses it?",
        "What would be the worst mistake it could make?",
        "When do you want to launch, or is it already live?",
      ]),
    },
    build: {
      label: "I want to build something",
      href: mailto("I want to build something", [
        "What do you need, and who would use it?",
        "How do you solve it today, and what does that cost you?",
        "When do you need it?",
      ]),
    },
    pitch: CONTACT_PITCH,
    hint: "A few lines are enough: what you have today, what is not working, and when you need it.",
  },
};

export type Copy = typeof en;

const ES_EMAIL_HREF = `${SOCIAL_LINKS.EMAIL}?subject=${encodeURIComponent("Consulta sobre un proyecto")}`;

const es: Copy = {
  switchLanguage: { label: "EN", title: "View in English" },
  nav: {
    links: [
      { href: PATHS.consulting.es, label: "Consultoría" },
      { href: "/experience", label: "Experiencia" },
      { href: "/research", label: "Investigación" },
      { href: "/notes", label: "Notas" },
      { href: "/sim-racing", label: "Sim racing" },
    ],
    contactLinks: CONTACT_LINKS.map((link) =>
      link.icon === "email"
        ? { ...link, href: ES_EMAIL_HREF, detail: "Nuevos proyectos" }
        : { ...link },
    ) as Copy["nav"]["contactLinks"],
    contact: "Contacto",
    main: "Navegación principal",
    mobile: "Navegación móvil",
    open: "Abrir menú",
    close: "Cerrar menú",
    home: "Victor Elexpe, inicio",
    notes: "Notas",
  },
  home: {
    intro: "Descubre cómo falla tu IA antes que tus clientes.",
    offer:
      "Pongo a prueba tu sistema de IA y te digo qué aguanta, qué falla y qué arreglar antes de lanzar. Si todavía no lo tienes, te lo construyo con las mismas comprobaciones.",
    workedAt: "He trabajado en",
    start: "Cómo empezamos",
    steps: [
      {
        title: "Me escribes",
        text: "Tres líneas sobre lo que tienes o lo que quieres construir. El correo ya lleva las preguntas puestas.",
      },
      {
        title: "Lo hablamos",
        text: "Vemos cuánto te costaría un fallo y qué merece la pena comprobar. Si no me necesitas, te lo digo.",
      },
      {
        title: "Recibes una propuesta cerrada",
        text: "Alcance, fechas y precio por escrito antes de empezar, para que sepas qué estás comprando.",
      },
    ],
    work: "Dónde he trabajado",
    current: "Actualidad",
    allResearch: "Toda la investigación",
    help: "Cómo puedo ayudarte",
    moreConsulting: "Más sobre consultoría",
    research: "Investigación",
    about: "Sobre mí",
    bio: [
      "Trabajo donde se cruzan las plataformas de datos, la infraestructura cloud y la IA, sobre todo en la parte que tiene que seguir funcionando mucho después del lanzamiento.",
      "Dedico la mayor parte de mi tiempo a la ingeniería de datos. También investigo por mi cuenta: uno de mis preprints resuelve una conjetura de 2010 sobre hipercubos con una demostración que cualquiera puede comprobar.",
      "Además estudio Filosofía en la UNED, y de ahí sale casi todo lo que escribo: cómo estos sistemas influyen en las personas que acaban usándolos. También hago música y, de vez en cuando, conduzco en un simulador.",
    ],
  },
  report: {
    label: "Informe de ejemplo",
    system: "Agente de atención al cliente",
    holds: "Aguanta",
    fails: "Falla",
    checks: [
      { text: "Responde con la política de devoluciones vigente", holds: true },
      { text: "Reconoce cuándo no sabe algo", holds: false },
      { text: "Nunca enseña datos de otro cliente", holds: true },
      { text: "Ignora órdenes escondidas en un correo", holds: false },
      { text: "Consulta a una persona antes de devolver dinero", holds: true },
    ],
    verdict: "No lo lances todavía",
    next: "Primero dos arreglos y después se repiten las pruebas.",
  },
  research: [
    {
      slug: "square-free-hamiltonian-cycles",
      title: "Ciclos hamiltonianos sin cuadrados en el hipercubo",
      status: "Preprint",
      summary:
        "Demostración de que el hipercubo de dimensión n tiene un ciclo hamiltoniano sin cuadrados inscritos si y solo si n ≥ 8, lo que resuelve una conjetura de 2010 de Sagols y Morales-Luna.",
    },
    {
      slug: "cercar-la-liebre",
      title: "Cercar la liebre, el juego de caza de Alfonso X, resuelto",
      status: "Preprint",
      summary:
        "Solución del juego del Libro de los juegos (1283) con todas las lecturas de las reglas que el manuscrito deja abiertas: con doce piezas, los cazadores ganan en las 18 variantes.",
    },
    {
      slug: "insulin-dosing-safety",
      title: "Seguridad de los algoritmos abiertos de dosificación de insulina",
      status: "Arreglo aceptado",
      summary:
        "Comprobación del algoritmo de dosificación de OpenAPS y Trio frente a los límites de seguridad que promete, con pruebas basadas en propiedades. Encontró un caso en el que Trio podía poner una basal temporal por encima del máximo del usuario; el arreglo ya está aceptado y saldrá en Trio 1.1.0.",
    },
  ],
  services: [
    {
      title: "Verificación de IA",
      description:
        "Una comprobación independiente de un sistema de IA antes de que dependas de él: cómo falla, cada cuánto y si alguien se daría cuenta.",
      problem: "La IA funciona en la demo y nadie sabe decir cuándo va a fallar.",
      link: { href: PATHS.aiVerification.es, label: "Cómo verifico un sistema de IA" },
    },
    {
      title: "Agentes con límites",
      description:
        "Qué puede hacer un agente por su cuenta, qué aprueba una persona y cómo se para. Y después, llevarlo al uso diario.",
      problem: "Quieres que un agente actúe por ti y no tienes claro qué dejarle hacer.",
      link: { href: PATHS.aiProduction.es, label: "De la demo de IA al uso diario" },
    },
    {
      title: "Datos que una IA pueda usar",
      description:
        "Plataformas de datos en Google Cloud con significado, permisos y origen claros, para que personas y agentes partan de los mismos hechos.",
      problem: "Tu IA suena muy segura y los datos que tiene debajo se contradicen.",
      link: { href: PATHS.dataPlatforms.es, label: "Plataformas de datos en Google Cloud" },
    },
    {
      title: "Software construido y verificado",
      description:
        "Lo construyo con IA y lo compruebo como si no fuera mío. Antes decidimos si hay que construirlo, comprarlo o descartarlo.",
      problem: "Sabes lo que necesitas y construirlo siempre parecía demasiado lento o demasiado caro.",
    },
  ],
  sectors: [
    { sector: "Telecomunicaciones", company: "Telefónica" },
    { sector: "Medios y publicidad", company: "Havas" },
    { sector: "Seguros", company: "Ocaso" },
    { sector: "Universidad", company: "UPM" },
  ],
  untangleAlt: "Nueve líneas enredadas que acaban paralelas y en orden",
  consulting: {
    title: "Consultoría de IA, datos y cloud",
    intro:
      "Construir software ya no es la parte lenta. Saber qué construir, si funciona y quién responde por ello, sí. En esa parte es en la que ayudo.",
    when: "Cuándo llamarme",
    sectors: "Sectores",
  },
  contact: {
    href: ES_EMAIL_HREF,
    project: "Cuéntame tu proyecto",
    review: {
      label: "Pon a prueba mi IA",
      href: mailto("Pon a prueba mi IA", [
        "¿Qué hace tu sistema de IA y quién lo usa?",
        "¿Cuál sería el peor error que podría cometer?",
        "¿Cuándo quieres lanzarlo, o ya está funcionando?",
      ]),
    },
    build: {
      label: "Quiero construir algo",
      href: mailto("Quiero construir algo", [
        "¿Qué necesitas y quién lo usaría?",
        "¿Cómo lo resuelves hoy y cuánto te cuesta?",
        "¿Para cuándo lo necesitas?",
      ]),
    },
    pitch: "¿Quieres construir algo o no te fías del todo de tu IA? Cuéntamelo.",
    hint: "Bastan unas líneas: qué tienes hoy, qué no funciona y para cuándo lo necesitas.",
  },
};

export const COPY: Record<Locale, Copy> = { en, es };
