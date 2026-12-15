import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ArrowUpRightIcon } from "@/components/icons/ContactIcons";
import { RESEARCH } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Research",
  description:
    "Victor Elexpe's research side projects: problems with an answer anyone can check, worked on with AI agents and exact verifiers.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <main className="mx-auto max-w-measure px-6 py-16 sm:py-20 lg:max-w-6xl 2xl:max-w-7xl">
      <h1 className="font-serif text-page-title text-ink">Research</h1>
      <p className="mt-4 max-w-xl font-serif text-editorial text-ink-muted">
        Side projects with an answer anyone can check. AI agents propose, an
        exact verifier decides, and nothing counts until it can be reproduced.
      </p>

      <div className="mt-16 divide-y divide-rule border-t border-rule lg:max-w-3xl">
        {RESEARCH.map((item) => (
          <article key={item.slug} id={item.slug} className="py-8">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="font-serif text-note-title text-ink">{item.title}</h2>
              <span className="rounded-full bg-accent/10 px-2 py-0.5 font-sans text-xs uppercase tracking-wide text-accent">
                {item.status}
              </span>
            </div>
            <p className="mt-3 font-serif text-editorial text-ink">{item.summary}</p>
            <p className="mt-3 font-serif text-ink-muted">{item.detail}</p>
            {item.links.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {item.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-sans text-meta text-accent hover:underline"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>

      <Footer />
    </main>
  );
}
