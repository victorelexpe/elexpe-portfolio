import Link from "next/link";
import type { Copy } from "@/lib/copy";

// Each service starts from the problem a client would recognise.
export const ServiceList = ({ services }: { services: Copy["services"] }) => (
  <ul className="border-t-2 border-ink">
    {services.map((service) => (
      <li key={service.title} className="grid gap-6 border-b border-rule py-10 lg:grid-cols-12 lg:gap-10">
        <p className="display text-section lg:col-span-7">{service.problem}</p>
        <div className="lg:col-span-5">
          <h3 className="text-lead font-semibold">{service.title}</h3>
          <p className="mt-2 max-w-md text-ink-muted">{service.description}</p>
          {service.link ? (
            <p className="mt-4">
              <Link href={service.link.href} className="link font-medium">
                {service.link.label}
              </Link>
            </p>
          ) : null}
        </div>
      </li>
    ))}
  </ul>
);
