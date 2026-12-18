import Link from "next/link";
import { ContactButton } from "@/components/ContactButton";
import { PageHeader } from "@/components/PageHeader";
import { SampleReport } from "@/components/SampleReport";
import { ServicePageStructuredData } from "@/components/StructuredData";
import { COPY, PATHS, type Locale } from "@/lib/copy";
import { GUIDE_LABELS, SERVICE_LABELS, SERVICE_PAGE_IDS, SERVICE_PAGES, type ServicePageId } from "@/lib/servicePages";

export const ServicePageView = ({ id, locale }: { id: ServicePageId; locale: Locale }) => {
  const page = SERVICE_PAGES[locale][id];
  const labels = { ...SERVICE_LABELS[locale], ...(page.guide ? GUIDE_LABELS[locale] : {}) };
  const { contact, report } = COPY[locale];
  const isVerification = id === "aiVerification";
  const cta = isVerification ? contact.review : { href: contact.href, label: contact.project };

  return (
    <main>
      <ServicePageStructuredData id={id} locale={locale} />
      <PageHeader
        title={page.title}
        intro={page.intro}
        before={
          <Link href={PATHS.consulting[locale]} className="link-plain font-medium">
            {labels.consulting}
          </Link>
        }
      >
        <div className="mt-10">
          <ContactButton href={cta.href} label={cta.label} />
        </div>
      </PageHeader>

      <section className="shell grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
        <h2 className="display text-page-title lg:col-span-4">{labels.signs}</h2>
        <ul className="border-t-2 border-ink lg:col-span-8">
          {page.signs.map((sign) => (
            <li key={sign} className="border-b border-rule py-5 text-title font-medium">
              {sign}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="shell">
          <h2 className="display mb-12 text-page-title">{labels.work}</h2>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {page.work.map((item) => (
              <li key={item.title} className="border-t-2 border-ink pt-4">
                <h3 className="text-title font-semibold">{item.title}</h3>
                <p className="mt-2 text-ink-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {isVerification ? (
        <section className="bg-ink py-20 sm:py-28">
          <div className="shell grid items-center gap-10 lg:grid-cols-12">
            <div className="text-white lg:col-span-5">
              <h2 className="display text-page-title">{labels.receive}</h2>
              <p className="mt-5 max-w-md text-lead text-white/85">{labels.receiveText}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <SampleReport report={report} />
            </div>
          </div>
        </section>
      ) : null}

      {page.example ? (
        <section className="bg-ink py-20 text-white sm:py-28">
          <div className="shell grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="display text-section">{page.example.title}</h2>
              <p className="mt-5 text-white/85">{page.example.intro}</p>
              <p className="mt-4 text-white/85">{page.example.after}</p>
            </div>
            <pre
              tabIndex={0}
              translate="no"
              className="min-w-0 self-start overflow-x-auto border-t-2 border-signal pt-5 font-mono text-sm leading-relaxed lg:col-span-8"
            >
              <code>{page.example.code}</code>
            </pre>
          </div>
        </section>
      ) : null}

      <section className="shell grid gap-x-10 gap-y-14 py-20 sm:py-28 lg:grid-cols-2">
        <div>
          <h2 className="display text-section">{labels.notNeeded}</h2>
          <p className="mt-4 max-w-xl text-lead">{page.notNeeded}</p>
        </div>
        <div>
          <h2 className="display text-section">{labels.background}</h2>
          <p className="mt-4 max-w-xl text-lead">{page.background.text}</p>
          <p className="mt-5">
            <Link href={page.background.link.href} hrefLang="en" className="link font-medium">
              {page.background.link.label}
            </Link>
          </p>
        </div>
      </section>

      <section className="shell grid gap-10 pb-20 sm:pb-28 lg:grid-cols-12">
        <h2 className="display text-page-title lg:col-span-4">{labels.faq}</h2>
        <dl className="border-t-2 border-ink lg:col-span-8">
          {page.faq.map((item) => (
            <div key={item.question} className="border-b border-rule py-7">
              <dt className="text-title font-semibold">{item.question}</dt>
              <dd className="mt-2 max-w-2xl text-ink-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav aria-label={labels.others} className="bg-mist py-16">
        <div className="shell">
          <h2 className="display mb-6 text-section">{labels.others}</h2>
          <ul className="flex flex-col gap-4 sm:flex-row sm:gap-10">
            {SERVICE_PAGE_IDS.filter((other) => other !== id).map((other) => (
              <li key={other}>
                <Link href={PATHS[other][locale]} className="link text-lead font-medium">
                  {SERVICE_PAGES[locale][other].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  );
};
