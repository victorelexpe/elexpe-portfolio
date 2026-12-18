import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/ServicePageView";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";
import { findServicePage, SERVICE_PAGES, serviceSlugs } from "@/lib/servicePages";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = () => serviceSlugs("es");

export const generateMetadata = async ({ params }: ServicePageProps): Promise<Metadata> => {
  const id = findServicePage((await params).slug, "es") ?? notFound();
  const { metaTitle, description } = SERVICE_PAGES.es[id];
  return pageMetadata({
    title: metaTitle,
    description,
    path: PATHS[id].es,
    locale: "es",
    languages: PATHS[id],
  });
};

export default async function ServicePage({ params }: ServicePageProps) {
  const id = findServicePage((await params).slug, "es") ?? notFound();
  return <ServicePageView id={id} locale="es" />;
}
