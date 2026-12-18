import Link from "next/link";
import { ResearchDrawing } from "@/components/ResearchFigure";
import { StatusTag } from "@/components/StatusTag";
import { RESEARCH } from "@/lib/constants";
import type { Copy } from "@/lib/copy";
import { RESEARCH_RESULTS, researchPath } from "@/lib/research";

export const ResearchSection = ({ copy }: { copy: Copy }) => {
  const textOf = (slug: string) => copy.research.find((item) => item.slug === slug);
  const inProgress = RESEARCH.filter((item) => !item.article);

  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="shell">
        <h2 className="display text-page-title">{copy.home.research}</h2>
        <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {RESEARCH_RESULTS.map((item) => {
            const text = textOf(item.slug) ?? item;
            return (
              <Link key={item.slug} href={researchPath(item)} hrefLang="en" className="group block">
                <div className="bg-white p-8 transition-colors group-hover:bg-signal sm:p-12">
                  <ResearchDrawing figure={item.article.figure} />
                </div>
                <h3 className="display mt-6 text-section">{text.title}</h3>
                <p className="mt-3 text-ink-muted">{text.summary}</p>
              </Link>
            );
          })}
        </div>
        {inProgress.map((item) => {
          const text = textOf(item.slug) ?? item;
          return (
            <Link
              key={item.slug}
              href={researchPath(item)}
              hrefLang="en"
              className="group mt-16 grid gap-4 border-t-2 border-ink pt-6 md:grid-cols-2 md:gap-10"
            >
              <h3 className="text-title font-semibold">
                <span className="mr-3 group-hover:underline">{text.title}</span>
                <StatusTag>{text.status}</StatusTag>
              </h3>
              <p className="text-ink-muted">{text.summary}</p>
            </Link>
          );
        })}
        <p className="mt-12">
          <Link href="/research" hrefLang="en" className="link font-medium">
            {copy.home.allResearch}
          </Link>
        </p>
      </div>
    </section>
  );
};
