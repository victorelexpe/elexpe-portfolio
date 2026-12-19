import Image from "next/image";
import Link from "next/link";
import { ContactButton } from "@/components/ContactButton";
import { NoteList } from "@/components/NoteList";
import { OpenSourceList } from "@/components/OpenSourceList";
import { ResearchSection } from "@/components/ResearchSection";
import { SampleReport } from "@/components/SampleReport";
import { ServiceList } from "@/components/ServiceList";
import { ProfilePageStructuredData } from "@/components/StructuredData";
import { WorkList } from "@/components/WorkList";
import { NOTES } from "@/lib/constants";
import { COPY, PATHS, type Locale } from "@/lib/copy";

export const HomePage = ({ locale }: { locale: Locale }) => {
  const copy = COPY[locale];
  const { home, contact, openSource, report, sectors, services } = copy;

  return (
    <main>
      <ProfilePageStructuredData locale={locale} />

      <section className="bg-signal">
        <div className="shell grid items-center gap-x-12 gap-y-14 pb-16 pt-10 lg:min-h-[min(calc(100svh-4rem),56rem)] lg:grid-cols-12 lg:pb-12 lg:pt-6">
          <div className="lg:col-span-7">
            <h1 className="display text-hero">{home.intro}</h1>
            <p className="mt-8 max-w-xl text-lead">{home.offer}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ContactButton href={contact.review.href} label={contact.review.label} />
              <a href={contact.build.href} className="link-plain font-medium">
                {contact.build.label}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SampleReport report={report} />
          </div>
        </div>
      </section>

      <section className="bg-ink py-7 text-white">
        <div className="shell flex flex-wrap items-baseline gap-x-10 gap-y-2">
          <h2 className="text-meta text-white/75">{home.workedAt}</h2>
          <ul className="flex flex-wrap gap-x-10 gap-y-2">
            {sectors.map((item) => (
              <li key={item.company} className="display text-title">
                {item.company}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-20 sm:py-28">
        <h2 className="display mb-12 text-page-title">{home.help}</h2>
        <ServiceList services={services} />
        <p className="mt-10">
          <Link href={PATHS.consulting[locale]} className="link font-medium">
            {home.moreConsulting}
          </Link>
        </p>
      </section>

      <section className="shell pb-20 sm:pb-28">
        <h2 className="display mb-12 text-page-title">{home.start}</h2>
        <ol className="grid gap-x-10 gap-y-12 md:grid-cols-3">
          {home.steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-ink pt-4">
              <h3 className="text-title font-semibold">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2 text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <a
            href={contact.review.href}
            className="inline-block bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-signal hover:text-ink"
          >
            {contact.review.label}
          </a>
        </div>
      </section>

      <ResearchSection copy={copy} />

      <section className="shell py-20 sm:py-28">
        <h2 className="display text-page-title">{openSource.title}</h2>
        <p className="mb-12 mt-6 max-w-2xl text-lead">{openSource.intro}</p>
        <OpenSourceList copy={openSource} />
      </section>

      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <Image
              src="/profile.jpeg"
              alt="Victor Elexpe"
              width={560}
              height={560}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="aspect-square w-full max-w-md object-cover grayscale lg:col-span-5 lg:max-w-none"
            />
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="display text-page-title">{home.about}</h2>
              <div className="mt-8 space-y-5 text-lead text-white/85">
                {home.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
          <h2 className="display mb-8 mt-24 text-section">{home.work}</h2>
          <WorkList copy={home} />
        </div>
      </section>

      {/* Notes are only in English. */}
      {locale === "en" ? (
        <section className="shell py-20 sm:py-28">
          <h2 className="display mb-12 text-page-title">Notes</h2>
          <NoteList notes={NOTES.slice(0, 4)} />
          <p className="mt-10">
            <Link href="/notes" className="link font-medium">
              All notes
            </Link>
          </p>
        </section>
      ) : null}
    </main>
  );
};
