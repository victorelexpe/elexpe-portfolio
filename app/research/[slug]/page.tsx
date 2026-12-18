import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ResearchFigure, SquareFreeCycleFigure } from "@/components/ResearchFigure";
import { ResearchLinks } from "@/components/ResearchLinks";
import { ResearchStructuredData } from "@/components/StructuredData";
import { pageMetadata, siteMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/notes";
import { RESEARCH_RESULTS, researchPath } from "@/lib/research";

type ResearchResultPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = () => RESEARCH_RESULTS.map(({ slug }) => ({ slug }));

const findResult = async (params: ResearchResultPageProps["params"]) => {
  const { slug } = await params;
  return RESEARCH_RESULTS.find((item) => item.slug === slug) ?? notFound();
};

export const generateMetadata = async ({ params }: ResearchResultPageProps): Promise<Metadata> => {
  const result = await findResult(params);
  return pageMetadata({
    title: result.title,
    description: result.article.description,
    path: researchPath(result),
    type: "article",
    publishedTime: result.date,
  });
};

export default async function ResearchResultPage({ params }: ResearchResultPageProps) {
  const result = await findResult(params);

  return (
    <main>
      <ResearchStructuredData result={result} />
      <article>
        <PageHeader
          title={result.title}
          intro={result.summary}
          before={
            <Link href="/research" className="link-plain font-medium">
              Research
            </Link>
          }
        >
          <p className="mt-8 text-meta">
            By{" "}
            <Link href="/" rel="author" className="hover:underline">
              {siteMetadata.author}
            </Link>{" "}
            · <time dateTime={result.date}>{formatDate(result.date)}</time> · {result.status}
          </p>
          <div className="mt-4">
            <ResearchLinks links={result.links} className="link-plain" />
          </div>
        </PageHeader>

        <div className="mx-auto max-w-[44rem] px-6 pb-24">
          <ResearchFigure figure={result.article.figure} />
          <div className="space-y-14">
            {result.article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="display text-section">{section.heading}</h2>
                <div className="mt-4 space-y-5 font-serif text-reading">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {result.article.figure === "hypercube" && section.heading === "The answer" ? (
                  <SquareFreeCycleFigure />
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
