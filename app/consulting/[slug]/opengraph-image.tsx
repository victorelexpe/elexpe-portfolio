import { notFound } from "next/navigation";
import { COPY } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";
import { findServicePage, SERVICE_PAGES, serviceSlugs } from "@/lib/servicePages";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Consulting — Victor Elexpe";

export const generateStaticParams = () => serviceSlugs("en");

type OgImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OgImage({ params }: OgImageProps) {
  const id = findServicePage((await params).slug, "en") ?? notFound();
  return renderOgCard({ eyebrow: "Consulting", title: SERVICE_PAGES.en[id].title, report: id === "aiVerification" ? COPY.en.report : undefined });
}
