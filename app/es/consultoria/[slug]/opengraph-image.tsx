import { notFound } from "next/navigation";
import { COPY } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";
import { findServicePage, SERVICE_PAGES, serviceSlugs } from "@/lib/servicePages";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Consultoría — Victor Elexpe";

export const generateStaticParams = () => serviceSlugs("es");

type OgImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OgImage({ params }: OgImageProps) {
  const id = findServicePage((await params).slug, "es") ?? notFound();
  return renderOgCard({ eyebrow: "Consultoría", title: SERVICE_PAGES.es[id].title, report: id === "aiVerification" ? COPY.es.report : undefined });
}
