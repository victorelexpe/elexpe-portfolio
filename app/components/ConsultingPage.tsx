import { ContactButton } from "@/components/ContactButton";
import { PageHeader } from "@/components/PageHeader";
import { ServiceList } from "@/components/ServiceList";
import { ConsultingStructuredData } from "@/components/StructuredData";
import { Untangle } from "@/components/Untangle";
import { COPY, type Locale } from "@/lib/copy";

export const ConsultingPage = ({ locale }: { locale: Locale }) => {
  const { consulting, contact, services, sectors, untangleAlt } = COPY[locale];

  return (
    <main>
      <ConsultingStructuredData locale={locale} />
      <PageHeader title={consulting.title} intro={consulting.intro}>
        <div className="mt-10">
          <ContactButton href={contact.review.href} label={contact.review.label} />
        </div>
        <div className="mt-16">
          <Untangle label={untangleAlt} />
        </div>
      </PageHeader>

      <section className="shell py-20 sm:py-28">
        <h2 className="display mb-12 text-page-title">{consulting.when}</h2>
        <ServiceList services={services} />
      </section>

      <section className="bg-mist py-20">
        <div className="shell">
          <h2 className="display mb-10 text-section">{consulting.sectors}</h2>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((item) => (
              <li key={item.sector} className="border-t-2 border-ink pt-4">
                <p className="text-title font-semibold">{item.sector}</p>
                <p className="mt-1 text-ink-muted">{item.company}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};
