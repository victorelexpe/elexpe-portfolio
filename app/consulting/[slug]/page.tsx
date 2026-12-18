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

export const generateStaticParams = () => serviceSlugs("en");

export const generateMetadata = async ({ params }: ServicePageProps): Promise<Metadata> => {
  const id = findServicePage((await params).slug, "en") ?? notFound();
  const { metaTitle, description } = SERVICE_PAGES.en[id];
  return pageMetadata({
    title: metaTitle,
    description,
    path: PATHS[id].en,
    locale: "en",
    languages: PATHS[id],
  });
};

export default async function ServicePage({ params }: ServicePageProps) {
  const id = findServicePage((await params).slug, "en") ?? notFound();
  return <ServicePageView id={id} locale="en" />;
}
