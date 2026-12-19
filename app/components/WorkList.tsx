import { WORK_EXPERIENCE } from "@/lib/constants";
import type { Copy } from "@/lib/copy";

// Companies and roles, for dark backgrounds.
export const WorkList = ({ copy }: { copy: Copy["home"] }) => (
  <ul className="border-t border-white/30">
    {WORK_EXPERIENCE.map((item) => (
      <li key={item.company} className="border-b border-white/30">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="grid gap-x-6 gap-y-1 py-5 transition-colors hover:text-signal sm:grid-cols-[1fr_auto] sm:items-baseline"
        >
          <span className="display text-section">{copy.companyNames[item.company] ?? item.company}</span>
          <span className="text-white/75">
            {item.role}
            {item.current ? <span className="ml-3 text-signal">{copy.current}</span> : null}
          </span>
        </a>
      </li>
    ))}
  </ul>
);
