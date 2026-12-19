import { OpenSourceList } from "@/components/OpenSourceList";
import { PageHeader } from "@/components/PageHeader";
import { StatusTag } from "@/components/StatusTag";
import { WorkList } from "@/components/WorkList";
import { EDUCATION } from "@/lib/constants";
import { COPY, type Locale } from "@/lib/copy";

export const ExperiencePage = ({ locale }: { locale: Locale }) => {
  const { experience, home, openSource } = COPY[locale];

  return (
    <main>
      <PageHeader title={experience.title} intro={experience.intro} />
      <section className="bg-ink py-20 text-white">
        <div className="shell">
          <h2 className="display mb-8 text-section">{experience.work}</h2>
          <WorkList copy={home} />
        </div>
      </section>
      <section id="open-source" className="shell scroll-mt-16 pt-20">
        <h2 className="display text-section">{openSource.title}</h2>
        <p className="mb-8 mt-4 max-w-2xl text-ink-muted">{openSource.intro}</p>
        <OpenSourceList copy={openSource} />
      </section>
      <section className="shell py-20">
        <h2 className="display mb-8 text-section">{experience.education}</h2>
        <ul className="border-t-2 border-ink">
          {EDUCATION.map((item, index) => {
            const text = experience.degrees[index];
            return (
              <li key={item.institution} className="border-b border-rule">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline"
                >
                  <span className="text-title font-semibold group-hover:underline">{text.degree}</span>
                  <span className="text-ink-muted">
                    {text.institution}
                    {item.inProgress ? (
                      <span className="ml-3">
                        <StatusTag>{experience.inProgress}</StatusTag>
                      </span>
                    ) : null}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
};
