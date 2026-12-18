import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ResearchDrawing } from "@/components/ResearchFigure";
import { ResearchLinks } from "@/components/ResearchLinks";
import { StatusTag } from "@/components/StatusTag";
import { RESEARCH } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { researchPath } from "@/lib/research";

export const metadata: Metadata = pageMetadata({
  title: "Research",
  description:
    "Victor Elexpe's research side projects: problems with an answer anyone can check, worked on with AI agents and exact verifiers.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <main>
      <PageHeader
        title="Research"
        intro="Side projects with an answer anyone can check. AI agents propose, an exact verifier decides, and nothing counts until it can be reproduced."
      />
      <div className="shell divide-y divide-rule py-8 sm:py-12">
        {RESEARCH.map((item) => (
          <article key={item.slug} id={item.slug} className="grid scroll-mt-16 gap-10 py-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <StatusTag>{item.status}</StatusTag>
              <h2 className="display mt-4 text-section">{item.title}</h2>
              <p className="mt-5 text-lead">{item.summary}</p>
              <p className="mt-4 text-ink-muted">{item.detail}</p>
              <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                {item.article ? (
                  <Link href={researchPath(item)} aria-label={`Read more: ${item.title}`} className="link font-medium">
                    Read more
                  </Link>
                ) : null}
                <ResearchLinks links={item.links} />
              </div>
            </div>
            {item.article ? (
              <div className="bg-mist p-8 lg:col-span-4 lg:col-start-9 lg:self-start">
                <ResearchDrawing figure={item.article.figure} />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </main>
  );
}
