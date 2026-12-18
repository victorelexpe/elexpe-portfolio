import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { StatusTag } from "@/components/StatusTag";
import { WorkList } from "@/components/WorkList";
import { EDUCATION } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description:
    "Victor Elexpe's work on data, cloud, and AI platforms at Almanzor Cloud, Seguros Ocaso, Havas Media Group, and Telefónica, and his studies at UPM, TalTech, and UNED.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <main>
      <PageHeader
        title="Experience"
        intro="Telecom, media, insurance, and academia: different industries, the same job of building platforms that keep working after the launch."
      />
      <section className="bg-ink py-20 text-white">
        <div className="shell">
          <h2 className="display mb-8 text-section">Work</h2>
          <WorkList current="Now" />
        </div>
      </section>
      <section className="shell py-20">
        <h2 className="display mb-8 text-section">Education</h2>
        <ul className="border-t-2 border-ink">
          {EDUCATION.map((item) => (
            <li key={item.institution} className="border-b border-rule">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline"
              >
                <span className="text-title font-semibold group-hover:underline">{item.degree}</span>
                <span className="text-ink-muted">
                  {item.institution}
                  {item.inProgress ? (
                    <span className="ml-3">
                      <StatusTag>In progress</StatusTag>
                    </span>
                  ) : null}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
