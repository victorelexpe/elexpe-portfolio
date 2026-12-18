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
    seeExperience: "See my experience",
    cycleAlt:
      "One continuous line that visits the 256 corners of an eight-dimensional cube and returns to where it started",
    cycleCaption:
      "One line through all 256 corners of an eight-dimensional cube, with no inscribed square. A 2010 conjecture said it could not exist.",
    cycleLink: "Read the result",
    work: "Where I have worked",
    current: "Now",
    allResearch: "All research",
    help: "How I can help",
    moreConsulting: "More about consulting",
    research: "Research",
    about: "About",
    bio: ABOUT_BIO,
  },
  research: RESEARCH.map(({ slug, title, status, summary }) => ({ slug, title, status, summary })),
  services: SERVICES,
  sectors: SECTORS,
  untangleAlt: "Nine tangled lines that end up parallel and in order",
  consulting: {
    title: "Data, cloud, and AI consulting",
    intro:
      "Three layers that depend on each other. AI is only as good as the data underneath it, and both need infrastructure that someone can still operate a year from now.",
    when: "When to call me",
    sectors: "Sectors",
  },
  contact: {
    href: CONTACT_EMAIL_HREF,
    project: "Tell me about your project",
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
    intro: "Construyo sistemas de datos, cloud e IA que siguen teniendo sentido cuando pasa la moda.",
    offer:
      "Consultoría de datos, cloud e IA desde Madrid. Ayudo a empresas a construir plataformas en Google Cloud, a arreglar las que ya cuesta cambiar y a llevar la IA de la demo al uso diario.",
    seeExperience: "Ver mi experiencia",
    cycleAlt:
      "Una sola línea que recorre los 256 vértices de un cubo de ocho dimensiones y vuelve al punto de partida",
    cycleCaption:
      "Una sola línea por los 256 vértices de un cubo de ocho dimensiones, sin ningún cuadrado inscrito. Una conjetura de 2010 decía que no podía existir.",
    cycleLink: "Ver el resultado",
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
      status: "En curso",
      summary:
        "Comprobación del algoritmo de dosificación de OpenAPS y Trio frente a los límites de seguridad que promete, con pruebas basadas en propiedades.",
    },
  ],
  services: [
    {
      title: "Plataformas de datos",
      description:
        "Pipelines, modelos y gobierno del dato en los que los equipos puedan confiar hoy y que se sigan entendiendo dentro de un año.",
      problem: "Nadie se fía del todo de los números, y cada informe nuevo empieza de cero.",
      link: { href: PATHS.dataPlatforms.es, label: "Plataformas de datos en Google Cloud" },
    },
    {
      title: "Arquitectura cloud",
      description:
        "Infraestructura en Google Cloud aburrida en el mejor sentido: observable, con los costes controlados y fácil de cambiar.",
      problem: "La factura de la nube no deja de crecer y nadie se atreve a tocar lo que funciona.",
      link: { href: PATHS.bigqueryCosts.es, label: "Reducir costes de BigQuery" },
    },
    {
      title: "IA en producción",
      description:
        "Llevar la IA de una demo prometedora a algo que la gente usa a diario, con evaluación, controles y una persona responsable.",
      problem: "La demo de IA impresionó a todo el mundo, pero nunca llegó a usarse de verdad.",
      link: { href: PATHS.aiProduction.es, label: "De la demo de IA al uso diario" },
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
    title: "Consultoría de datos, cloud e IA",
    intro:
      "Tres capas que dependen unas de otras. La IA solo es tan buena como los datos que tiene debajo, y ambas necesitan una infraestructura que alguien pueda seguir operando dentro de un año.",
    when: "Cuándo llamarme",
    sectors: "Sectores",
  },
  contact: {
    href: ES_EMAIL_HREF,
    project: "Cuéntame tu proyecto",
    pitch: "¿Tienes entre manos una plataforma de datos, cloud o IA y necesitas ayuda? Cuéntamelo.",
    hint: "Bastan unas líneas: qué tienes hoy, qué no funciona y para cuándo lo necesitas.",
  },
};

export const COPY: Record<Locale, Copy> = { en, es };
