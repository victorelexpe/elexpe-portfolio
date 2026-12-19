import type { TrackId } from "./trackPaths";

export const SOCIAL_LINKS = {
  GITHUB: "https://github.com/victorelexpe",
  LINKEDIN: "https://linkedin.com/in/victorelexpe",
  TWITTER: "https://x.com/elexpeDev",
  SPOTIFY: "https://open.spotify.com/intl-es/artist/3tbBV517Zagfk4lMMpyjp7?si=E5tMWO5ITzWc6bwzthQHvg",
  EMAIL: "mailto:projects@elexpe.dev",
};

export const HOME_INTRO =
  "Find out how your AI fails before your customers do.";

export const HOME_OFFER =
  "I put your AI system to the test and tell you what holds, what fails, and what to fix before launch. If you don't have one yet, I build it with the same checks.";

export const WORK_EXPERIENCE: { company: string; role: string; url: string; current?: boolean }[] = [
  {
    company: "Almanzor Cloud",
    role: "Founder & AI Platform Architect",
    url: "https://almanzor.cloud/",
    current: true,
  },
  {
    company: "Seguros Ocaso",
    role: "AI Platform Architect",
    url: "https://www.ocaso.es/",
    current: true,
  },
  {
    company: "Havas Media Group",
    role: "Platform Architect",
    url: "https://havasmedia.com/",
  },
  {
    company: "Telefónica",
    role: "Data Engineer",
    url: "https://www.telefonica.com/",
  },
  {
    company: "Technical University of Madrid",
    role: "Full-Stack Developer",
    url: "https://www.upm.es/",
  },
];

export const NAV_LINKS = [
  { href: "/consulting", label: "Consulting" },
  { href: "/experience", label: "Experience" },
  { href: "/research", label: "Research" },
  { href: "/notes", label: "Notes" },
  { href: "/sim-racing", label: "Sim racing" },
];

type Service = {
  title: string;
  description: string;
  problem: string;
  link?: { href: string; label: string };
};

export const SERVICES: Service[] = [
  {
    title: "AI verification",
    description:
      "An independent check of an AI system before you depend on it: how it fails, how often, and whether anyone would notice.",
    problem: "The AI works in the demo, and nobody can say when it will fail.",
    link: { href: "/consulting/ai-verification", label: "How I verify an AI system" },
  },
  {
    title: "Agents with limits",
    description:
      "What an agent may do alone, what a person approves, and how to stop it. Then taking it to daily use.",
    problem: "You want an agent to act for you, and you are not sure what to let it do.",
    link: { href: "/consulting/ai-in-production", label: "From AI demo to daily use" },
  },
  {
    title: "Data an AI can use",
    description:
      "Data platforms on Google Cloud with clear meaning, permissions, and origin, so people and agents work from the same facts.",
    problem: "Your AI sounds confident, and the data underneath it contradicts itself.",
    link: { href: "/consulting/google-cloud-data-platforms", label: "Data platforms on Google Cloud" },
  },
  {
    title: "Software built and verified",
    description:
      "I build it with AI and check it as if I had not. We first decide whether it should be built, bought, or left out.",
    problem: "You know what you need, and building it always seemed too slow or too expensive.",
  },
];

export const SECTORS = [
  { sector: "Telecom", company: "Telefónica" },
  { sector: "Media & advertising", company: "Havas" },
  { sector: "Insurance", company: "Ocaso" },
  { sector: "Academia", company: "UPM" },
];

export const EDUCATION = [
  {
    institution: "UNED",
    degree: "BA in Philosophy",
    url: "https://www.uned.es/",
    inProgress: true,
  },
  {
    institution: "Technical University of Madrid",
    degree: "BSc in Computer Engineering",
    url: "https://www.upm.es/",
  },
  {
    institution: "Tallinn University of Technology",
    degree: "Erasmus exchange · Computer Engineering",
    url: "https://taltech.ee/en",
  },
];

export const SIM_RACING = {
  platforms: ["Assetto Corsa Competizione", "iRacing"],
  car: "McLaren 720S GT3 Evo",
  rig: "Logitech G920",
  // Only real laps. `time: null` until there is one.
  laps: [
    { track: "Spa-Francorchamps", outline: "spa", country: "BE", lengthKm: 7.004, time: null },
    { track: "Silverstone", outline: "silverstone", country: "GB", lengthKm: 5.891, time: null },
    { track: "Barcelona-Catalunya", outline: "barcelona", country: "ES", lengthKm: 4.657, time: null },
    { track: "Mount Panorama", outline: "bathurst", country: "AU", lengthKm: 6.213, time: null },
    { track: "Suzuka", outline: "suzuka", country: "JP", lengthKm: 5.807, time: null },
    { track: "Nürburgring 24h", outline: "nurburgring24h", country: "DE", lengthKm: 25.378, time: "8:20" },
  ] as SimLap[],
};

export type SimLap = {
  track: string;
  outline: TrackId;
  country: string;
  lengthKm: number;
  time: string | null;
  game?: "ACC" | "iRacing";
};

export type ResearchLink = { label: string; href: string };

// The long version of a result, shown on its own page at /research/<slug>.
export type ResearchArticle = {
  description: string;
  doi: string;
  figure: "hypercube" | "alquerque";
  sections: { heading: string; paragraphs: string[] }[];
};

export type ResearchItem = {
  slug: string;
  title: string;
  status: string;
  date: string;
  summary: string;
  detail: string;
  links: ResearchLink[];
  article?: ResearchArticle;
};

export const RESEARCH: ResearchItem[] = [
  {
    slug: "square-free-hamiltonian-cycles",
    title: "Square-free Hamiltonian cycles of the hypercube",
    status: "Preprint",
    date: "2026-11-28",
    summary:
      "Proved that the n-dimensional hypercube has a Hamiltonian cycle with no inscribed square if and only if n ≥ 8, settling a 2010 conjecture by Sagols and Morales-Luna.",
    detail:
      "SAT certificates rule out every case up to n = 7. From n = 8 on, a lifting construction turns a base pair in dimension n into one in dimension n + 3, and that whole half of the theorem is formally verified in Lean 4. AI agents proposed; exact verifiers decided.",
    links: [
      { label: "Preprint", href: "https://doi.org/10.5281/zenodo.24638273" },
      { label: "Code and certificates", href: "https://github.com/victorelexpe/inscribed-squares-hypercube" },
    ],
    article: {
      description:
        "A Hamiltonian cycle of the n-dimensional hypercube can avoid every inscribed square if and only if n ≥ 8. The question, the proof, and how to check it.",
      doi: "10.5281/zenodo.24638273",
      figure: "hypercube",
      sections: [
        {
          heading: "The question",
          paragraphs: [
            "The n-dimensional hypercube has 2ⁿ corners, and each one is joined to the n corners that differ from it in a single coordinate. A Hamiltonian cycle is a closed route along those edges that visits every corner exactly once.",
            "Such a route contains an inscribed square when it uses two opposite edges of some four-corner face. In 2010, Sagols and Morales-Luna conjectured that this is unavoidable: every Hamiltonian cycle, in every dimension, has one.",
          ],
        },
        {
          heading: "The answer",
          paragraphs: [
            "The conjecture is true from dimension 2 to dimension 7, and false from dimension 8 on. In eight dimensions there is room to avoid every square, and the same holds in every dimension above.",
            "Dimension 8 goes further: its edges split into four square-free Hamiltonian cycles that share no edge.",
          ],
        },
        {
          heading: "How it was proved",
          paragraphs: [
            "Up to dimension 7, the problem becomes a logic formula. A SAT solver shows that it has no solution and leaves a certificate that a separate program, drat-trim, checks for dimensions 3 to 7. The certificate for dimension 7 also settles a case where the original proof had a gap, first pointed out in the Caleshu/math-conjectures repository.",
            "From dimension 8 on, the proof is a construction. A lifting theorem turns a suitable pair of cycles in dimension n into one in dimension n + 3, so explicit pairs for dimensions 8, 9 and 10 cover all the rest. This half is formally verified in Lean 4.",
          ],
        },
        {
          heading: "Check it yourself",
          paragraphs: [
            "The repository includes the cycles, the base pairs, the Lean proof, and a guide for reviewers. The standalone checkers are short Python scripts that use only the standard library and import nothing from the code that found the results.",
          ],
        },
      ],
    },
  },
  {
    slug: "cercar-la-liebre",
    title: "Cercar la liebre, Alfonso X's hunt game, solved",
    status: "Preprint",
    date: "2026-12-15",
    summary:
      "Solved the hunt game from Alfonso X's Libro de los juegos (1283) under every reading of the rules the manuscript leaves open: the hunters win with twelve pieces in all 18 variants, and the hare wins from the start in none.",
    detail:
      "A retrograde-analysis solver and an independent verifier that shares no code with it agree on about 7.3 billion position values across 21 runs. The result confirms the manuscript's claim that the hunters trap the hare with twelve, eleven or ten pieces if they play well.",
    links: [
      { label: "Preprint", href: "https://doi.org/10.5281/zenodo.25241831" },
      { label: "Code and results", href: "https://github.com/victorelexpe/cercar-la-liebre-solved" },
    ],
    article: {
      description:
        "Cercar la liebre, the hunt game in Alfonso X's Libro de los juegos (1283), solved under 18 readings of its rules: twelve hunters always trap the hare.",
      doi: "10.5281/zenodo.25241831",
      figure: "alquerque",
      sections: [
        {
          heading: "The game",
          paragraphs: [
            "Cercar la liebre, “corner the hare”, appears on folio 91v of the book of games that Alfonso X had made in 1283. The historian H. J. R. Murray called it the earliest example of a hunt game.",
            "A single hare starts in the centre of a 5×5 alquerque board and moves first. It captures hunters by jumping over them and cannot be captured itself. Twelve, eleven or ten hunters try to enclose it until it has nowhere to go.",
          ],
        },
        {
          heading: "The problem with the rules",
          paragraphs: [
            "The manuscript leaves several things open: whether hunters may step backwards, which diagonals the board has, whether the hare can chain jumps, and where the extra hunters stand.",
            "Instead of choosing one reading, I solved them all: 18 rule variants, with every placement of the extra hunters and either side moving first.",
          ],
        },
        {
          heading: "The answer",
          paragraphs: [
            "With twelve hunters, the hunters win in all 18 variants. With eleven or ten, they win in every variant that lets them move backwards; without backward moves, some starting positions are draws. The hare never wins from the start.",
            "The manuscript says the hunters can do it, even with ten, if they know how to play well. It also says nine can never trap the hare. With nine, under the one set of rules tested, the hunters win only 1.0% of positions, and in all of those the hare is already nearly enclosed.",
          ],
        },
        {
          heading: "How it was checked",
          paragraphs: [
            "The solver works backwards from finished games to give every position its exact value, about 360 million positions per variant. A second program, which shares no code with the first, computes everything again by a different method.",
            "The two agree on about 7.3 billion position values across 21 runs. To test the comparison itself, I planted five deliberate bugs in copies of the solver, and it caught all five.",
          ],
        },
      ],
    },
  },
  {
    slug: "insulin-dosing-safety",
    title: "Safety of open-source insulin-dosing algorithms",
    status: "Fix merged",
    date: "2026-12-19",
    summary:
      "Checking the dosing algorithm behind OpenAPS and Trio against the safety limits it promises, with property-based testing. It found a case where Trio could set a temporary basal rate above the user's Max Basal.",
    detail:
      "Thousands of people with type 1 diabetes let these systems decide their insulin every five minutes. Millions of generated cases showed that the low temporary rate that comes with a microbolus skipped the Max Basal cap. I reported it privately to the maintainers, and the fix is merged into Trio's development branch, due in Trio 1.1.0.",
    links: [{ label: "Fix in Trio (#1886)", href: "https://github.com/nightscout/Trio/pull/1886" }],
  },
];

export type Contribution = {
  project: string;
  url: string;
  language: string;
  summary: string;
  pullRequests: { number: number; accepted: boolean }[];
};

// Fixes sent to other people's projects. Set `accepted` once the pull request is merged.
export const OPEN_SOURCE: Contribution[] = [
  {
    project: "nightscout/Trio",
    url: "https://github.com/nightscout/Trio",
    language: "Swift",
    summary:
      "In this insulin delivery app, a temporary basal rate could go above the Max Basal set by the user. The fix is due in Trio 1.1.0.",
    pullRequests: [{ number: 1886, accepted: true }],
  },
  {
    project: "Eseperio/verifactu-php",
    url: "https://github.com/Eseperio/verifactu-php",
    language: "PHP",
    summary:
      "Company names with “&” reached the XML empty, and the invoice QR code lacked the number and the total that the tax agency asks for.",
    pullRequests: [
      { number: 58, accepted: false },
      { number: 59, accepted: false },
    ],
  },
  {
    project: "josemmo/Verifactu-PHP",
    url: "https://github.com/josemmo/Verifactu-PHP",
    language: "PHP",
    summary:
      "Invoice numbers with a space at either end got a wrong hash, and importing a record changed how its UTC time was written.",
    pullRequests: [
      { number: 91, accepted: false },
      { number: 92, accepted: false },
    ],
  },
  {
    project: "jalvarezz13/verifactu-python-sdk",
    url: "https://github.com/jalvarezz13/verifactu-python-sdk",
    language: "Python",
    summary:
      "Invoice numbers with spaces inside got a wrong hash, and times in an invalid format were accepted.",
    pullRequests: [
      { number: 1, accepted: false },
      { number: 2, accepted: false },
    ],
  },
];

export const NOTES = [
  {
    slug: "the-hidden-politics-of-convenience",
    date: "2026-10-18",
    title: "The hidden politics of convenience",
    description:
      "Convenience often arrives as a neutral improvement, but it quietly changes who has agency and who becomes optimized.",
    paragraphs: [
      "A lot of technology is sold as convenience. Fewer clicks, less waiting, less friction, fewer decisions. That sounds obviously good, and often it is.",
      "But convenience is never only about saving time. It also decides which choices remain visible and which ones disappear into the system.",
      "When a tool suggests the next sentence, the next purchase, the next route, or the next action, it is not forcing anyone. It is shaping the path of least resistance.",
      "The overlooked question is who designed that path, what incentives shaped it, and what kinds of behavior it makes feel natural.",
      "In the new age of AI, this matters even more because the interface can feel personal, helpful, and intelligent. The politics become softer, but not less real.",
      "A humane technology culture should ask not only whether something is easier, but what kind of person, worker, citizen, or customer the ease is training us to become.",
    ],
  },
  {
    slug: "when-speed-becomes-culture",
    date: "2026-10-05",
    title: "When speed becomes culture",
    description:
      "Faster output does not only change productivity. It changes expectations, pressure, and the meaning of good work.",
    paragraphs: [
      "Speed is useful until it becomes the main value system. Then every slow process starts to look suspicious, even when slowness is the thing protecting quality.",
      "AI will make many forms of output faster: drafts, prototypes, decisions, code, plans, reports. The obvious benefit is that people can move with less friction.",
      "The less obvious effect is cultural. Once something can be done quickly, it becomes harder to explain why it should take time.",
      "That pressure can be unhealthy. Some work needs silence, disagreement, research, boredom, revision, or the courage to not ship yet.",
      "A fast answer can also close a conversation too early. It gives the feeling of resolution before the deeper question has had time to appear.",
      "The important distinction is between acceleration and thoughtfulness. The future should not be slower for romantic reasons, but it should leave room for the kinds of thinking that cannot be compressed without loss.",
    ],
  },
  {
    slug: "trust-after-infinite-content",
    date: "2026-09-21",
    title: "Trust after infinite content",
    description:
      "When content becomes cheap, trust becomes the scarce material.",
    paragraphs: [
      "The internet already made publishing cheap. AI makes the production of convincing content cheap too: text, images, summaries, arguments, advice, voices, and soon entire experiences.",
      "The overlooked problem is not that everything will be fake. It is that everything will be plausible.",
      "Plausibility is dangerous because it asks less from the reader. It sounds coherent enough to move on. It gives the comfort of understanding without always requiring the work of verification.",
      "In that world, trust cannot come only from polish. Polished language may become the default surface of low-effort communication.",
      "Trust will depend more on context, provenance, relationships, accountability, and the history of someone being careful over time.",
      "This is a social problem before it is a technical one. We will need better tools, but we will also need better habits for deciding who and what deserves belief.",
    ],
  },
  {
    slug: "the-right-to-remain-human-scale",
    date: "2026-09-08",
    title: "The right to remain human-scale",
    description:
      "Some parts of life should resist acceleration because their value depends on time, ambiguity, and presence.",
    paragraphs: [
      "Modern technology often treats time as something to eliminate. Waiting, searching, learning, writing, deciding, and even remembering are framed as inefficiencies.",
      "There is truth in that. Many forms of friction are unnecessary. But not all friction is waste.",
      "Some experiences need human scale. Learning something deeply, changing your mind, building trust, understanding grief, making art, or noticing what you actually want cannot always be rushed.",
      "The overlooked danger is that once instant output becomes normal, slower human processes may start to feel like defects.",
      "AI will be most useful when it removes meaningless friction. It will be most harmful when it teaches us to distrust every form of slowness.",
      "The right to remain human-scale is not nostalgia. It is the idea that some things deserve enough time to become real.",
    ],
  },
  {
    slug: "who-gets-the-leverage",
    date: "2026-08-24",
    title: "Who gets the leverage",
    description:
      "AI impact depends on ownership, incentives, and power, not only capability.",
    paragraphs: [
      "A tool can save time, but the value of that saved time is not distributed equally.",
      "For one person, AI can mean autonomy: more creative range, faster learning, better leverage. For another, it can mean surveillance, tighter metrics, lower bargaining power, or replacement risk.",
      "This is why talking about capability alone misses the point. The same technology can liberate in one setting and discipline in another.",
      "The key question is who owns the tool, who decides how it is deployed, and who captures the benefit when productivity increases.",
      "If workers become more efficient but only organizations capture the upside, the technology changes labor without necessarily improving life.",
      "The overlooked impact of AI is not just what it automates. It is how it rearranges leverage between people, companies, institutions, and the public.",
    ],
  },
  {
    slug: "the-age-of-plausible-answers",
    date: "2026-08-11",
    title: "The age of plausible answers",
    description:
      "Plausibility can replace understanding if people stop checking the difference.",
    paragraphs: [
      "A good generated answer often has rhythm, structure, and confidence. It can feel complete even when it is missing the hardest part: contact with reality.",
      "This is not only about hallucinations. The more subtle issue is that plausible answers can reduce our appetite for understanding.",
      "If the answer sounds reasonable, we may stop asking what assumptions it depends on, what it leaves out, and whether the question was framed correctly.",
      "Software, business, education, and politics already struggle with confident simplifications. AI can make those simplifications smoother and more abundant.",
      "The important skill may become epistemic taste: the ability to sense when something is merely well-formed and when it has actually earned trust.",
      "In a world full of plausible answers, understanding becomes a discipline, not a default outcome.",
    ],
  },
  {
    slug: "attention-as-public-infrastructure",
    date: "2026-07-27",
    title: "Attention as public infrastructure",
    description:
      "Attention is not just a personal productivity problem. It is shaped by the systems we live inside.",
    paragraphs: [
      "We often talk about attention as if it belongs only to the individual. Be disciplined. Turn off notifications. Focus better.",
      "That advice is not wrong, but it is incomplete. Attention is also designed by feeds, incentives, meetings, metrics, interfaces, and workplace norms.",
      "One person's notification becomes another person's interruption. One team's unclear process becomes another team's context switching. One platform's engagement model becomes a public environment.",
      "AI will increase the amount of generated information around us. More summaries, more drafts, more messages, more recommendations, more things asking to be read.",
      "The overlooked question is not whether people can personally focus harder. It is whether we can design environments that deserve attention and protect it.",
      "In the new information climate, quiet may become infrastructure.",
    ],
  },
  {
    slug: "software-maintenance-as-ethics",
    date: "2026-07-13",
    title: "Software maintenance as ethics",
    description:
      "Maintainable systems are a form of care toward future users and future engineers.",
    paragraphs: [
      "Maintenance is usually treated as the unglamorous part of software. It happens after the launch, after the excitement, after the demo.",
      "But maintenance is where the real character of a system appears. Can it be changed without fear? Can a new person understand it? Can failures be diagnosed honestly?",
      "Unmaintainable software creates hidden social costs. It burns time, creates anxiety, slows teams, and makes people afraid to improve things.",
      "This is why readability, naming, deletion, boring abstractions, and clear boundaries are not just technical preferences. They affect how people work together.",
      "A maintained system says: someone thought about the next person.",
      "That is a small ethical act inside engineering. It respects the future instead of extracting from it.",
    ],
  },
  {
    slug: "boring-interfaces-serious-systems",
    date: "2026-06-25",
    title: "Boring interfaces, serious systems",
    description:
      "Predictable contracts matter more than clever abstractions in systems people depend on.",
    paragraphs: [
      "Engineers often enjoy the inside of systems: architecture, frameworks, patterns, clever abstractions, and performance details.",
      "But many of the most painful failures happen at boundaries. A vague input. A surprising output. An error that hides the real cause. A contract that was assumed but never written down.",
      "Boring interfaces are underrated because they do not feel impressive. They are explicit, predictable, documented, and sometimes almost dull.",
      "That dullness is the point. It lets people reason about the system without carrying the entire implementation in their head.",
      "In serious systems, clarity is a feature. It reduces coordination cost, limits damage, and makes change less frightening.",
      "The overlooked engineering skill is not always inventing better abstractions. Sometimes it is making the boundary so obvious that nobody has to be clever to use it correctly.",
    ],
  },
  {
    slug: "the-things-we-choose-not-to-automate",
    date: "2026-06-09",
    title: "The things we choose not to automate",
    description:
      "Refusal, restraint, and taste may become important technical and cultural skills.",
    paragraphs: [
      "The dominant question around technology is often whether something can be automated. If it can, the next assumption is that eventually it should be.",
      "That assumption deserves more resistance. Some tasks are not valuable only because of their output. They are valuable because of what they ask from the person doing them.",
      "Writing can clarify thought. Teaching can build patience. Reviewing work can create shared standards. Doing something manually can reveal details that automation would hide.",
      "This does not mean rejecting automation. It means being more precise about what should be delegated and what should remain close to human judgment.",
      "As AI becomes more capable, taste will involve knowing where not to use it.",
      "The future may belong not only to people who automate well, but to people who understand what should stay human on purpose.",
    ],
  },
];

export const CONTACT_PITCH =
  "Have something to build, or an AI you don't fully trust? Tell me about it.";

export const CONTACT_EMAIL_HREF = `${SOCIAL_LINKS.EMAIL}?subject=${encodeURIComponent("Project inquiry")}`;

export const CONTACT_LINKS = [
  { href: CONTACT_EMAIL_HREF, label: "Email", detail: "Project inquiries", icon: "email" },
  { href: SOCIAL_LINKS.LINKEDIN, label: "LinkedIn", detail: "in/victorelexpe", icon: "linkedin" },
  { href: SOCIAL_LINKS.GITHUB, label: "GitHub", detail: "victorelexpe", icon: "github" },
  { href: SOCIAL_LINKS.TWITTER, label: "X", detail: "@elexpeDev", icon: "x" },
] as const;

export const ABOUT_BIO = [
  "I work where data platforms, cloud infrastructure, and AI meet — mostly on the part that has to keep working long after the launch.",
  "Most of my time goes to data engineering. I also do independent research, including a preprint that settles a 2010 conjecture about hypercubes with a proof anyone can check.",
  "I'm also studying Philosophy at UNED, which is where most of my writing comes from: how these systems shape the people who end up using them. I also make music, and occasionally drive a sim rig.",
];
