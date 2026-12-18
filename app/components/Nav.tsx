"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/icons/ContactIcons";
import { COPY, localeOf, otherLanguagePath, PATHS, type Copy } from "@/lib/copy";

const CONTACT_ICONS = {
  email: EmailIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  x: XIcon,
};

const LanguageLink = ({ pathname, className }: { pathname: string; className: string }) => {
  const locale = localeOf(pathname);
  const target = locale === "en" ? "es" : "en";
  const { label, title } = COPY[locale].switchLanguage;
  return (
    <Link href={otherLanguagePath(pathname)} hrefLang={target} lang={target} aria-label={title} title={title} className={className}>
      {label}
    </Link>
  );
};

const ContactMenu = ({ copy }: { copy: Copy["nav"] }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-1.5 bg-ink px-4 py-2 text-meta font-semibold text-white transition-colors hover:bg-white hover:text-ink"
      >
        {copy.contact}
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {open ? (
        <ul className="absolute right-0 top-full mt-2 w-64 bg-ink p-2 text-white">
          {copy.contactLinks.map((link) => {
            const Icon = CONTACT_ICONS[link.icon];
            const isEmail = link.icon === "email";
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-signal hover:text-ink"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1">
                    <span className="block text-meta font-medium">
                      {link.label}
                    </span>
                    <span className="block text-sm opacity-75">
                      {link.detail}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
};

const MobileMenu = ({ pathname, copy }: { pathname: string; copy: Copy["nav"] }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="lg:hidden">
      <button
        type="button"
        aria-label={open ? copy.close : copy.open}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="-mr-2 flex h-10 w-10 items-center justify-center text-ink"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
          {open ? (
            <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          ) : (
            <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto bg-signal"
        >
          <nav aria-label={copy.mobile} className="shell pb-8 pt-2">
            <ul>
              {copy.links.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`display block py-2 text-section ${isActive ? "underline decoration-4 underline-offset-4" : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <LanguageLink pathname={pathname} className="link-plain block py-2.5 font-medium" />
              </li>
            </ul>

            <ul className="mt-3 border-t-2 border-ink pt-3">
              {copy.contactLinks.map((link) => {
                const Icon = CONTACT_ICONS[link.icon];
                const isEmail = link.icon === "email";
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={isEmail ? undefined : "_blank"}
                      rel={isEmail ? undefined : "noopener noreferrer"}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 py-2.5 text-meta font-medium"
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                      <span className="font-normal">{link.detail}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  );
};

export const Nav = () => {
  const pathname = usePathname();
  const locale = localeOf(pathname);
  const copy = COPY[locale].nav;

  return (
    <header lang={locale} className="sticky top-0 z-40 bg-signal">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          href={PATHS.home[locale]}
          className="display text-title"
          aria-label={copy.home}
        >
          Victor Elexpe
        </Link>

        <nav aria-label={copy.main} className="hidden items-center gap-6 lg:flex">
          {copy.links.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-meta font-medium decoration-2 underline-offset-8 hover:underline ${isActive ? "underline" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
          <LanguageLink pathname={pathname} className="text-meta font-medium decoration-2 underline-offset-8 hover:underline" />
          <ContactMenu copy={copy} />
        </nav>

        <MobileMenu pathname={pathname} copy={copy} />
      </div>
    </header>
  );
};
