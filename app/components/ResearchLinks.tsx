import type { ResearchLink } from "@/lib/constants";

export const ResearchLinks = ({ links, className = "link" }: { links: ResearchLink[]; className?: string }) =>
  links.length > 0 ? (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${className} font-medium`}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  ) : null;
