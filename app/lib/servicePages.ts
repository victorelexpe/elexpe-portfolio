import { PATHS, type Locale } from "./copy";

export type ServicePageId = "dataPlatforms" | "bigqueryCosts" | "aiProduction";

export type ServicePage = {
  // Short name, for links and breadcrumbs.
  name: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  signs: string[];
  work: { title: string; text: string }[];
  example?: { title: string; intro: string; code: string; after: string };
  notNeeded: string;
  background: { text: string; link: { href: string; label: string } };
  faq: { question: string; answer: string }[];
};

export const SERVICE_LABELS = {
  en: {
    consulting: "Consulting",
    signs: "When it makes sense",
    work: "What the work covers",
    notNeeded: "When you do not need me",
    background: "Where this comes from",
    faq: "Common questions",
    others: "Other ways I can help",
  },
  es: {
    consulting: "Consultoría",
    signs: "Cuándo tiene sentido",
    work: "Qué incluye el trabajo",
    notNeeded: "Cuándo no me necesitas",
    background: "De dónde viene esto",
    faq: "Preguntas frecuentes",
    others: "Otras formas de ayudarte",
  },
};

// Bytes billed per query pattern. Literals are removed from the pattern, so the
// same report run with different dates counts as one.
const costQuery = (comment: string) => `-- ${comment}
SELECT
  user_email,
  query_info.query_hashes.normalized_literals AS query_pattern,
  ANY_VALUE(job_id) AS example_job,
  COUNT(*) AS runs,
  ROUND(SUM(total_bytes_billed) / POW(1024, 4), 2) AS tib_billed
FROM \`region-eu\`.INFORMATION_SCHEMA.JOBS
WHERE creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
  AND job_type = 'QUERY'
  AND statement_type != 'SCRIPT'
GROUP BY user_email, query_pattern
ORDER BY tib_billed DESC
LIMIT 20;`;

const HYPERCUBE = "/research/square-free-hamiltonian-cycles";

export const SERVICE_PAGES: Record<Locale, Record<ServicePageId, ServicePage>> = {
  en: {
    dataPlatforms: {
      name: "Data platforms on Google Cloud",
      title: "Data platforms on Google Cloud",
      metaTitle: "Google Cloud Data Platform Consulting",
      description:
        "Consulting to build or repair a data platform on Google Cloud: ingestion, BigQuery models, data quality, and governance your team can run without me.",
      intro:
        "I design and repair data platforms on Google Cloud, so that a number means the same thing in every report and your own team can change the system without fear.",
      signs: [
        "Two reports answer the same question with different numbers.",
        "Adding a data source takes weeks, and only one person knows how.",
        "Pipelines fail silently, and the business finds out before you do.",
        "You are moving to Google Cloud and do not want to carry the old mess with you.",
      ],
      work: [
        {
          title: "Ingestion",
          text: "Getting data in from your applications, databases, and external services, with retries, alerts, and a way to reload the past.",
        },
        {
          title: "Models in BigQuery",
          text: "Tables organised in clear layers, with each business metric defined once and kept under version control.",
        },
        {
          title: "Data quality",
          text: "Checks that stop bad data before it reaches a report, and tell the right person what broke.",
        },
        {
          title: "Access and governance",
          text: "Who owns each dataset, who can see it, and where personal data lives.",
        },
        {
          title: "Infrastructure as code",
          text: "Environments you can review, repeat, and rebuild, instead of settings someone once clicked in a console.",
        },
        {
          title: "Handover",
          text: "Documentation and working sessions, so the platform belongs to your team and not to me.",
        },
      ],
      notNeeded:
        "If one database and a handful of reports cover what you need, you do not need a data platform yet. A tidy database is cheaper and easier to look after.",
      background: {
        text: "I have worked as a data engineer at Telefónica and as a platform architect at Havas Media Group. Data engineering is still where most of my time goes.",
        link: { href: "/experience", label: "See my experience" },
      },
      faq: [
        {
          question: "Do we have to rebuild everything?",
          answer:
            "Usually not. It is safer to pick one data flow that matters, rebuild it properly next to the old one, compare the results, and only then switch. The rest follows in order of value.",
        },
        {
          question: "Why BigQuery?",
          answer:
            "There are no servers to manage, storage and compute are billed separately, and it fits well with the rest of Google Cloud. If your data already lives comfortably somewhere else, that may be a good reason to stay there.",
        },
        {
          question: "Can you work with our team?",
          answer:
            "Yes, and it is the best way to do it. The people who will run the platform should take part in the decisions and write part of it.",
        },
      ],
    },
    bigqueryCosts: {
      name: "BigQuery cost reduction",
      title: "Reduce your BigQuery costs",
      metaTitle: "BigQuery Cost Optimization Consulting",
      description:
        "Find out what drives your BigQuery bill and bring it down: expensive queries, partitioning, pricing model, storage, and limits. Includes a query to start today.",
      intro:
        "I find what is driving your BigQuery bill, fix the part that matters, and leave limits in place so that it does not creep back.",
      signs: [
        "The bill grows faster than your data or your number of users.",
        "Nobody can say which team, report, or pipeline is spending the money.",
        "Dashboards refresh all day, whether or not anyone is looking.",
        "A single query has already given you an expensive surprise.",
      ],
      work: [
        {
          title: "Find the cause",
          text: "Break spending down by user, pipeline, and repeated query. The rest of the work follows that list.",
        },
        {
          title: "Read less data",
          text: "Partition and cluster the large tables, select only the columns you need, and stop recalculating what has not changed.",
        },
        {
          title: "Choose the pricing model",
          text: "Compare paying per data processed with paying for capacity, using your real workload and not a generic rule.",
        },
        {
          title: "Review storage",
          text: "Remove what nobody uses, set expiry dates, and check whether physical storage billing suits each dataset.",
        },
        {
          title: "Set limits",
          text: "Maximum bytes billed per query, daily quotas, and alerts that reach someone who can act.",
        },
        {
          title: "Make it visible",
          text: "A simple view of cost by team, so the conversation happens before the invoice arrives.",
        },
      ],
      example: {
        title: "Start here: your 20 most expensive queries",
        intro:
          "If you pay per data processed, this query shows which query patterns billed the most in the last 30 days. Change region-eu to the region where your data is.",
        code: costQuery("Top 20 query patterns by data billed, last 30 days"),
        after:
          "Look first at patterns with many runs: they are often scheduled jobs or dashboards, and a single fix there saves money every day. You need permission to list the project's jobs.",
      },
      notNeeded:
        "If your bill is small, the hours spent optimising it will cost more than you save. Run the query above, set a daily quota, and spend your effort elsewhere.",
      background: {
        text: "I work on data platforms and cloud architecture, so I look at the bill as a symptom. Tables nobody understands and work done twice cost money, and they also cost trust.",
        link: { href: "/experience", label: "See my experience" },
      },
      faq: [
        {
          question: "How much can we save?",
          answer:
            "I cannot tell you honestly before seeing where the money goes. That is why the first step is the breakdown: it shows how much is avoidable and whether it is worth continuing.",
        },
        {
          question: "Does LIMIT make a query cheaper?",
          answer:
            "As a rule, no. On a table without clustering, BigQuery reads the same data with or without LIMIT. What lowers the cost is selecting fewer columns and filtering by partition.",
        },
        {
          question: "Is it better to pay per query or for capacity?",
          answer:
            "It depends on the shape of your usage. Occasional queries tend to suit paying per data processed; heavy, steady workloads often suit capacity. Your job history lets us compare both before changing anything.",
        },
        {
          question: "Do you need access to our data?",
          answer:
            "Not to find the cause. Job metadata and table sizes are enough to start, although query text can contain values from your data, so access should be agreed first.",
        },
      ],
    },
    aiProduction: {
      name: "AI in production",
      title: "From AI demo to daily use",
      metaTitle: "AI in Production Consulting",
      description:
        "Consulting to take AI agents and assistants from demo to production: evaluation, guardrails, data access, monitoring, and a clear owner.",
      intro:
        "I help companies turn a promising AI demo into something people can rely on, with a way to measure it, limits on what it can do, and a person who answers for it.",
      signs: [
        "The demo went well, and months later nobody uses it.",
        "Nobody can say how often it gets things wrong.",
        "You want an agent to take actions, and you are not sure what it should be allowed to do.",
        "Every prompt change fixes one case and breaks another.",
      ],
      work: [
        {
          title: "Choose the right task",
          text: "One specific job, with a user, a current cost, and a definition of a good answer. Sometimes the conclusion is that it does not need AI.",
        },
        {
          title: "Evaluation",
          text: "A set of real cases with expected results, run on every change, so that “it seems better” becomes a number.",
        },
        {
          title: "Connect it to your data",
          text: "Answers based on your documents and systems, showing their sources and respecting what each person is allowed to see.",
        },
        {
          title: "Limits and approvals",
          text: "What the system may do alone, what needs a person's approval, and what it must never do.",
        },
        {
          title: "Monitoring",
          text: "Logs of what it did and why, with cost, response time, and quality tracked over time.",
        },
        {
          title: "Ownership",
          text: "Someone on your side who decides when it changes, when it stops, and what happens when it fails.",
        },
      ],
      notNeeded:
        "If a fixed rule, a form, or a normal search solves the problem, use that. It will be cheaper, faster, and easier to explain.",
      background: {
        text: "In my own research, AI agents proposed and exact verifiers decided: nothing counted as a result until an independent program had checked it. I apply the same idea at work. Let the model suggest, and check what matters with something that is not the model.",
        link: { href: HYPERCUBE, label: "Read that research" },
      },
      faq: [
        {
          question: "How do you know an agent is ready for production?",
          answer:
            "When it passes an agreed threshold on real cases, its worst mistakes are contained, and someone can see what it did and stop it. The threshold depends on what a mistake costs you.",
        },
        {
          question: "Which model do you use?",
          answer:
            "The one that passes your evaluation at a reasonable cost. With a good set of test cases, changing model is a measurable decision and not a leap of faith.",
        },
        {
          question: "How do you deal with made-up answers?",
          answer:
            "They cannot be ruled out completely, so the system has to be designed for them: answers with sources, permission to say “I don't know”, automatic checks where possible, and a person reviewing what carries risk.",
        },
        {
          question: "What about personal data?",
          answer:
            "It is decided before building: which data the model receives, where it is processed, how long it is kept, and who can see the logs. Your legal or data protection team should take part from the start.",
        },
      ],
    },
  },
  es: {
    dataPlatforms: {
      name: "Plataformas de datos en Google Cloud",
      title: "Plataformas de datos en Google Cloud",
      metaTitle: "Consultoría de plataformas de datos en Google Cloud",
      description:
        "Consultoría para construir o arreglar tu plataforma de datos en Google Cloud: ingesta, modelos en BigQuery, calidad y gobierno del dato.",
      intro:
        "Diseño y arreglo plataformas de datos en Google Cloud para que un número signifique lo mismo en todos los informes y tu equipo pueda cambiar el sistema sin miedo.",
      signs: [
        "Dos informes responden a la misma pregunta con números distintos.",
        "Añadir una fuente de datos lleva semanas y solo una persona sabe hacerlo.",
        "Los pipelines fallan en silencio y negocio se entera antes que tú.",
        "Vas a migrar a Google Cloud y no quieres llevarte el desorden contigo.",
      ],
      work: [
        {
          title: "Ingesta",
          text: "Traer los datos de tus aplicaciones, bases de datos y servicios externos, con reintentos, alertas y una forma de recargar el histórico.",
        },
        {
          title: "Modelos en BigQuery",
          text: "Tablas organizadas en capas claras, con cada métrica de negocio definida una sola vez y bajo control de versiones.",
        },
        {
          title: "Calidad del dato",
          text: "Comprobaciones que frenan los datos malos antes de que lleguen a un informe y avisan a quien puede arreglarlo.",
        },
        {
          title: "Accesos y gobierno",
          text: "Quién responde de cada conjunto de datos, quién puede verlo y dónde están los datos personales.",
        },
        {
          title: "Infraestructura como código",
          text: "Entornos que se pueden revisar, repetir y reconstruir, en lugar de ajustes que alguien hizo un día en la consola.",
        },
        {
          title: "Traspaso",
          text: "Documentación y sesiones de trabajo para que la plataforma sea de tu equipo y no mía.",
        },
      ],
      notNeeded:
        "Si con una base de datos y unos pocos informes te basta, todavía no necesitas una plataforma de datos. Una base de datos ordenada sale más barata y es más fácil de mantener.",
      background: {
        text: "He trabajado en ingeniería de datos en Telefónica y en arquitectura de plataformas en Havas Media Group. La ingeniería de datos sigue ocupando la mayor parte de mi tiempo.",
        link: { href: "/experience", label: "Ver mi experiencia" },
      },
      faq: [
        {
          question: "¿Hay que rehacerlo todo?",
          answer:
            "Normalmente no. Es más seguro elegir un flujo de datos importante, rehacerlo bien junto al antiguo, comparar los resultados y solo entonces cambiar. El resto va después, por orden de valor.",
        },
        {
          question: "¿Por qué BigQuery?",
          answer:
            "No hay servidores que gestionar, el almacenamiento y el cómputo se pagan por separado y encaja bien con el resto de Google Cloud. Si tus datos ya están cómodos en otro sitio, puede ser una buena razón para quedarte allí.",
        },
        {
          question: "¿Puedes trabajar con nuestro equipo?",
          answer:
            "Sí, y es la mejor forma de hacerlo. Quienes van a operar la plataforma deberían participar en las decisiones y escribir una parte.",
        },
      ],
    },
    bigqueryCosts: {
      name: "Reducción de costes de BigQuery",
      title: "Reduce tus costes de BigQuery",
      metaTitle: "Reducir costes de BigQuery: consultoría",
      description:
        "Descubre por qué sube tu factura de BigQuery y cómo bajarla: consultas caras, particiones, modelo de precios, almacenamiento y límites. Con una consulta para empezar hoy.",
      intro:
        "Encuentro qué hace subir tu factura de BigQuery, arreglo lo que de verdad pesa y dejo límites puestos para que no vuelva a crecer sin que nadie se entere.",
      signs: [
        "La factura crece más rápido que tus datos o que tus usuarios.",
        "Nadie sabe decir qué equipo, informe o pipeline está gastando el dinero.",
        "Los paneles se actualizan todo el día, los mire alguien o no.",
        "Una sola consulta ya te ha dado un susto.",
      ],
      work: [
        {
          title: "Encontrar la causa",
          text: "Desglosar el gasto por usuario, pipeline y consulta repetida. El resto del trabajo sale de esa lista.",
        },
        {
          title: "Leer menos datos",
          text: "Particionar y agrupar en clústeres las tablas grandes, pedir solo las columnas necesarias y dejar de recalcular lo que no ha cambiado.",
        },
        {
          title: "Elegir el modelo de precios",
          text: "Comparar el pago por datos procesados con el pago por capacidad, usando tu carga real y no una regla genérica.",
        },
        {
          title: "Revisar el almacenamiento",
          text: "Eliminar lo que nadie usa, poner fechas de caducidad y comprobar si a cada conjunto de datos le conviene la facturación por almacenamiento físico.",
        },
        {
          title: "Poner límites",
          text: "Máximo de bytes facturados por consulta, cuotas diarias y alertas que lleguen a alguien que pueda actuar.",
        },
        {
          title: "Hacerlo visible",
          text: "Una vista sencilla del coste por equipo, para hablarlo antes de que llegue la factura.",
        },
      ],
      example: {
        title: "Empieza por aquí: tus 20 consultas más caras",
        intro:
          "Si pagas por datos procesados, esta consulta muestra qué patrones de consulta han facturado más en los últimos 30 días. Cambia region-eu por la región donde están tus datos.",
        code: costQuery("Los 20 patrones de consulta con más datos facturados, últimos 30 días"),
        after:
          "Mira primero los patrones con muchas ejecuciones: suelen ser tareas programadas o paneles, y un solo arreglo ahí ahorra dinero todos los días. Necesitas permiso para ver los trabajos del proyecto.",
      },
      notNeeded:
        "Si tu factura es pequeña, las horas de optimizarla costarán más de lo que ahorres. Ejecuta la consulta de arriba, pon una cuota diaria y dedica el esfuerzo a otra cosa.",
      background: {
        text: "Trabajo en plataformas de datos y arquitectura cloud, así que veo la factura como un síntoma. Las tablas que nadie entiende y el trabajo hecho dos veces cuestan dinero, y también confianza.",
        link: { href: "/experience", label: "Ver mi experiencia" },
      },
      faq: [
        {
          question: "¿Cuánto podemos ahorrar?",
          answer:
            "No puedo decírtelo con honestidad sin ver antes en qué se va el dinero. Por eso el primer paso es el desglose: muestra cuánto se puede evitar y si merece la pena seguir.",
        },
        {
          question: "¿Usar LIMIT abarata una consulta?",
          answer:
            "Por regla general, no. En una tabla sin clústeres, BigQuery lee los mismos datos con LIMIT o sin él. Lo que baja el coste es pedir menos columnas y filtrar por partición.",
        },
        {
          question: "¿Es mejor pagar por consulta o por capacidad?",
          answer:
            "Depende de cómo lo uses. A las consultas esporádicas les suele convenir el pago por datos procesados; a las cargas grandes y constantes, a menudo, la capacidad. Con tu historial de trabajos se pueden comparar las dos antes de cambiar nada.",
        },
        {
          question: "¿Necesitas acceso a nuestros datos?",
          answer:
            "Para encontrar la causa, no. Para empezar bastan los metadatos de los trabajos y el tamaño de las tablas, aunque el texto de las consultas puede contener valores de tus datos, así que conviene acordar antes el acceso.",
        },
      ],
    },
    aiProduction: {
      name: "IA en producción",
      title: "De la demo de IA al uso diario",
      metaTitle: "Consultoría de IA en producción para empresas",
      description:
        "Consultoría para llevar agentes y asistentes de IA de la demo a producción: evaluación, límites, acceso a tus datos, seguimiento y una persona responsable.",
      intro:
        "Ayudo a empresas a convertir una demo de IA prometedora en algo en lo que la gente pueda confiar: con una forma de medirla, límites sobre lo que puede hacer y una persona que responda por ella.",
      signs: [
        "La demo salió bien y, meses después, nadie la usa.",
        "Nadie sabe decir cada cuánto se equivoca.",
        "Quieres que un agente haga cosas y no tienes claro qué deberías permitirle.",
        "Cada cambio en el prompt arregla un caso y rompe otro.",
      ],
      work: [
        {
          title: "Elegir bien la tarea",
          text: "Un trabajo concreto, con un usuario, un coste actual y una definición de buena respuesta. A veces la conclusión es que no hace falta IA.",
        },
        {
          title: "Evaluación",
          text: "Un conjunto de casos reales con su resultado esperado, que se ejecuta con cada cambio para que «parece que va mejor» se convierta en un número.",
        },
        {
          title: "Conectarla con tus datos",
          text: "Respuestas basadas en tus documentos y sistemas, que muestran sus fuentes y respetan lo que cada persona puede ver.",
        },
        {
          title: "Límites y aprobaciones",
          text: "Qué puede hacer el sistema por su cuenta, qué necesita el visto bueno de una persona y qué no debe hacer nunca.",
        },
        {
          title: "Seguimiento",
          text: "Registro de lo que hizo y por qué, con el coste, el tiempo de respuesta y la calidad medidos a lo largo del tiempo.",
        },
        {
          title: "Una persona responsable",
          text: "Alguien de tu empresa que decide cuándo se cambia, cuándo se para y qué ocurre cuando falla.",
        },
      ],
      notNeeded:
        "Si una regla fija, un formulario o un buscador normal resuelven el problema, usa eso. Será más barato, más rápido y más fácil de explicar.",
      background: {
        text: "En mi investigación, los agentes de IA proponían y unos verificadores exactos decidían: nada contaba como resultado hasta que un programa independiente lo había comprobado. En el trabajo aplico la misma idea: que el modelo sugiera y que lo importante lo compruebe algo que no sea el modelo.",
        link: { href: HYPERCUBE, label: "Ver esa investigación (en inglés)" },
      },
      faq: [
        {
          question: "¿Cómo sabes que un agente está listo para producción?",
          answer:
            "Cuando supera un umbral acordado en casos reales, sus peores errores están contenidos y alguien puede ver qué ha hecho y pararlo. El umbral depende de lo que te cueste un error.",
        },
        {
          question: "¿Qué modelo usas?",
          answer:
            "El que supere tu evaluación con un coste razonable. Con un buen conjunto de casos de prueba, cambiar de modelo es una decisión que se puede medir y no un acto de fe.",
        },
        {
          question: "¿Qué haces con las respuestas inventadas?",
          answer:
            "No se pueden descartar del todo, así que hay que diseñar el sistema contando con ellas: respuestas con fuentes, permiso para decir «no lo sé», comprobaciones automáticas donde se pueda y una persona que revise lo que tenga riesgo.",
        },
        {
          question: "¿Y los datos personales?",
          answer:
            "Se decide antes de construir: qué datos recibe el modelo, dónde se procesan, cuánto tiempo se guardan y quién puede ver los registros. Tu equipo legal o de protección de datos debería participar desde el principio.",
        },
      ],
    },
  },
};

export const SERVICE_PAGE_IDS = Object.keys(SERVICE_PAGES.en) as ServicePageId[];

const slugOf = (id: ServicePageId, locale: Locale) => PATHS[id][locale].split("/").at(-1);

export const serviceSlugs = (locale: Locale) =>
  SERVICE_PAGE_IDS.map((id) => ({ slug: slugOf(id, locale) as string }));

export const findServicePage = (slug: string, locale: Locale) =>
  SERVICE_PAGE_IDS.find((id) => slugOf(id, locale) === slug);
