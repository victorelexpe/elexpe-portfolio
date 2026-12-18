import type { Metadata } from "next";

export const siteMetadata = {
  title: "Victor Elexpe — AI, Data & Cloud Consultant in Madrid",
  description:
    "AI, data, and cloud consultant in Madrid. I verify AI systems before you depend on them, set limits for agents, and build software you can trust.",
  siteUrl: "https://elexpe.dev",
  siteName: "Victor Elexpe",
  author: "Victor Elexpe",
  twitterHandle: "@elexpeDev",
  locale: "en_US",
  language: "en",
  keywords: [
    "Victor Elexpe",
    "AI Platform Architect",
    "AI consultant Madrid",
    "AI verification",
    "Data consultant",
    "Google Cloud consultant",
    "Data Engineer",
    "Cloud Architect",
    "Data Platforms",
    "AI in production",
    "Google Cloud",
    "Almanzor Cloud",
    "Philosophy of Technology",
    "Madrid",
  ],
};

export const absoluteUrl = (path = "/") => new URL(path, siteMetadata.siteUrl).toString();

// hreflang URLs for a page that exists in both languages.
export const languageUrls = (paths: { en: string; es: string }) => ({
  en: absoluteUrl(paths.en),
  es: absoluteUrl(paths.es),
  "x-default": absoluteUrl(paths.en),
});

// Feeds every page advertises. Kept here because a page's `alternates` replaces
// the layout's instead of merging with it.
export const alternateTypes = {
  "application/rss+xml": [{ url: "/feed.xml", title: "Victor Elexpe — Notes" }],
  "text/markdown": [{ url: "/llms.txt", title: "Site summary for LLMs" }],
};

type PageMetadataOptions = {
  title?: string;
  // Used as is, without the site name after it.
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  publishedTime?: string;
  locale?: "en" | "es";
  // Path of this page in each language, when it has a translation.
  languages?: { en: string; es: string };
};

// Canonical, Open Graph and Twitter tags for one page. The share image comes
// from the route's own `opengraph-image`, so it is not set here.
export const pageMetadata = ({
  title,
  absoluteTitle,
  description,
  path,
  type = "website",
  publishedTime,
  locale = "en",
  languages,
}: PageMetadataOptions): Metadata => {
  const fullTitle = absoluteTitle ? absoluteTitle : title ? `${title} | ${siteMetadata.siteName}` : siteMetadata.title;
  const url = absoluteUrl(path);

  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      types: alternateTypes,
      ...(languages ? { languages: languageUrls(languages) } : {}),
    },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: siteMetadata.siteName,
      locale: locale === "es" ? "es_ES" : siteMetadata.locale,
      ...(type === "article"
        ? { publishedTime, authors: [absoluteUrl("/")] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: siteMetadata.twitterHandle,
      site: siteMetadata.twitterHandle,
    },
  };
};
