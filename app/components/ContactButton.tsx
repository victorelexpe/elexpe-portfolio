export const ContactButton = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    className="inline-block bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
  >
    {label}
  </a>
);
