import type { MetadataRoute } from "next";
import { NOTES, RESEARCH } from "./lib/constants";
import { PATHS } from "./lib/copy";
import { absoluteUrl, languageUrls } from "./lib/metadata";
import { RESEARCH_RESULTS, researchPath } from "./lib/research";
import { SERVICE_PAGE_IDS } from "./lib/servicePages";

// ISO dates sort alphabetically.
const latestDate = (items: { date: string }[]) =>
  items.map((item) => item.date).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  // Pages without dated content leave `lastModified` out rather than guess it.
  const pages = [
    ...Object.values(PATHS.home).map((path) => ({
      path,
      priority: 1,
      lastModified: latestDate([...NOTES, ...RESEARCH]),
      alternates: { languages: languageUrls(PATHS.home) },
    })),
    ...Object.values(PATHS.consulting).map((path) => ({
      path,
      priority: 0.9,
      alternates: { languages: languageUrls(PATHS.consulting) },
    })),
    ...SERVICE_PAGE_IDS.flatMap((id) =>
      Object.values(PATHS[id]).map((path) => ({
        path,
        priority: 0.9,
        alternates: { languages: languageUrls(PATHS[id]) },
      })),
    ),
    ...Object.values(PATHS.experience).map((path) => ({
      path,
      priority: 0.8,
      alternates: { languages: languageUrls(PATHS.experience) },
    })),
    { path: "/research", priority: 0.8, lastModified: latestDate(RESEARCH) },
    { path: "/notes", priority: 0.8, lastModified: latestDate(NOTES) },
    { path: "/sim-racing", priority: 0.4 },
  ];

  return [
    ...pages.map(({ path, ...page }) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      ...page,
    })),
    ...RESEARCH_RESULTS.map((item) => ({
      url: absoluteUrl(researchPath(item)),
      lastModified: item.date,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...NOTES.map((note) => ({
      url: absoluteUrl(`/notes/${note.slug}`),
      lastModified: note.date,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
