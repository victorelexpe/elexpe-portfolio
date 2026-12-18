import { RESEARCH, type ResearchArticle, type ResearchItem } from "./constants";

export type ResearchResult = ResearchItem & { article: ResearchArticle };

// Items with a finished result, which get their own page.
export const RESEARCH_RESULTS = RESEARCH.filter(
  (item): item is ResearchResult => item.article !== undefined,
);

// Work in progress has no page yet, so it links to its entry in the list.
export const researchPath = (item: ResearchItem) =>
  item.article ? `/research/${item.slug}` : `/research#${item.slug}`;
