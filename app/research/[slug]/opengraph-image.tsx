import { notFound } from "next/navigation";
import { formatDate } from "@/lib/notes";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";
import { RESEARCH_RESULTS } from "@/lib/research";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Research by Victor Elexpe";

export const generateStaticParams = () => RESEARCH_RESULTS.map(({ slug }) => ({ slug }));

type OgImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OgImage({ params }: OgImageProps) {
  const { slug } = await params;
  const result = RESEARCH_RESULTS.find((item) => item.slug === slug) ?? notFound();

  return renderOgCard({
    eyebrow: "Research",
    title: result.title,
    footer: `${result.status} · ${formatDate(result.date)}`,
  });
}
