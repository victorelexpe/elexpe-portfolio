"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContactButton } from "@/components/ContactButton";
import { SOCIAL_LINKS } from "@/lib/constants";
import { COPY, localeOf, PATHS } from "@/lib/copy";

const PROFILES = [
  { href: SOCIAL_LINKS.LINKEDIN, label: "LinkedIn" },
  { href: SOCIAL_LINKS.GITHUB, label: "GitHub" },
  { href: SOCIAL_LINKS.TWITTER, label: "X" },
];

// Every page ends with the invitation to get in touch.
export const Footer = () => {
  const locale = localeOf(usePathname());
  const { contact, nav } = COPY[locale];

  return (
    <footer lang={locale} className="bg-signal">
      <div className="shell pb-10 pt-20 sm:pt-28">
        <p className="display max-w-[22ch] text-page-title">{contact.pitch}</p>
        <p className="mt-6 max-w-xl text-lead">{contact.hint}</p>
        <div className="mt-10">
          <ContactButton href={contact.href} label={contact.project} />
        </div>

        <div className="mt-24 flex flex-wrap justify-between gap-x-10 gap-y-4 border-t-2 border-ink pt-6 text-meta font-medium">
          <Link href={PATHS.home[locale]} className="hover:underline">
            Victor Elexpe, Madrid
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {PROFILES.map((profile) => (
              <li key={profile.href}>
                <a href={profile.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {profile.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/notes" className="hover:underline">
                {nav.notes}
              </Link>
            </li>
            <li>
              <a href="/feed.xml" className="hover:underline">
                RSS
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
