import {
  ABOUT_BIO,
  EDUCATION,
  HOME_INTRO,
  HOME_OFFER,
  NOTES,
  OPEN_SOURCE,
  RESEARCH,
  SECTORS,
  SERVICES,
  SIM_RACING,
  SOCIAL_LINKS,
  WORK_EXPERIENCE,
} from "./constants";
import { absoluteUrl, siteMetadata } from "./metadata";
import { PATHS } from "./copy";
import { researchPath } from "./research";
import { SERVICE_PAGE_IDS, SERVICE_PAGES } from "./servicePages";

// llms.txt (https://llmstxt.org): a Markdown map of the site for LLMs and agents,
// built from the same data as the pages so it never drifts.
export const buildLlmsTxt = ({ full }: { full: boolean }) => {
  const lines: string[] = [
    `# ${siteMetadata.author}`,
    "",
    `> ${HOME_INTRO} ${siteMetadata.author} is an AI Platform Architect based in Madrid, founder of Almanzor Cloud, who writes about how technology shapes the people who use it.`,
    "",
    HOME_OFFER,
    "",
    ...ABOUT_BIO.flatMap((paragraph) => [paragraph, ""]),
    "## Consulting",
    "",
    ...SERVICES.map((service) => `- **${service.title}**: ${service.description}`),
    ...(["en", "es"] as const).flatMap((locale) =>
      SERVICE_PAGE_IDS.map((id) => {
        const page = SERVICE_PAGES[locale][id];
        return `- [${page.name}](${absoluteUrl(PATHS[id][locale])}): ${page.description}`;
      }),
    ),
    `- Sectors: ${SECTORS.map((item) => `${item.sector} (${item.company})`).join(", ")}`,
    `- More: [Consulting](${absoluteUrl("/consulting")})`,
    `- In Spanish: [Inicio](${absoluteUrl("/es")}), [Consultoría](${absoluteUrl("/es/consultoria")}), [Experiencia](${absoluteUrl(PATHS.experience.es)})`,
    "",
    "## Experience",
    "",
    ...WORK_EXPERIENCE.map(
      (item) =>
        `- [${item.company}](${item.url}): ${item.role}${item.current ? " (current)" : ""}`,
    ),
    "",
    "## Open source",
    "",
    ...OPEN_SOURCE.map(
      (item) =>
        `- [${item.project}](${item.url}) (${item.language}): ${item.summary} Pull requests: ${item.pullRequests.map(({ number, accepted }) => `[#${number}](${item.url}/pull/${number}) (${accepted ? "accepted" : "submitted"})`).join(", ")}.`,
    ),
    "",
    "## Education",
    "",
    ...EDUCATION.map(
      (item) => `- [${item.institution}](${item.url}): ${item.degree}${item.inProgress ? " (in progress)" : ""}`,
    ),
    "",
    "## Research",
    "",
    ...RESEARCH.map(
      (item) =>
        `- [${item.title}](${absoluteUrl(researchPath(item))}) (${item.status.toLowerCase()}): ${item.summary}${item.links.length ? ` Links: ${item.links.map((link) => `[${link.label}](${link.href})`).join(", ")}.` : ""}`,
    ),
    "",
    "## Notes",
    "",
    ...NOTES.map(
      (note) => `- [${note.title}](${absoluteUrl(`/notes/${note.slug}`)}) (${note.date}): ${note.description}`,
    ),
    "",
    "## Contact",
    "",
    `- LinkedIn: ${SOCIAL_LINKS.LINKEDIN}`,
    `- X: ${SOCIAL_LINKS.TWITTER}`,
    `- GitHub: ${SOCIAL_LINKS.GITHUB}`,
    `- Email: use the contact link on ${absoluteUrl("/")}`,
    "",
    "## Optional",
    "",
    `- [Sim racing](${absoluteUrl("/sim-racing")}): ${SIM_RACING.platforms.join(" and ")}, usually in a ${SIM_RACING.car}.`,
    `- [RSS feed](${absoluteUrl("/feed.xml")})`,
    full ? "" : `- [Full text of every note](${absoluteUrl("/llms-full.txt")})`,
  ];

  if (full) {
    lines.push("", "---", "", "# Notes (full text)", "");
    for (const note of NOTES) {
      lines.push(
        `## ${note.title}`,
        "",
        `${absoluteUrl(`/notes/${note.slug}`)} · ${note.date}`,
        "",
        ...note.paragraphs.flatMap((paragraph) => [paragraph, ""]),
      );
    }
  }

  return `${lines.join("\n").trim()}\n`;
};

export const markdownResponse = (body: string) =>
  new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
