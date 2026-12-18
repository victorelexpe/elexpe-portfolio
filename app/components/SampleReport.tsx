import type { Copy } from "@/lib/copy";

// What a client receives, shown with an invented system and labelled as an example.
export const SampleReport = ({ report }: { report: Copy["report"] }) => (
  <figure className="w-full">
    <div className="bg-white p-6 sm:p-8">
      <p className="text-meta text-ink-muted">{report.label}</p>
      <p className="mt-1 text-title font-semibold">{report.system}</p>
      <ul className="mt-5 border-t-2 border-ink">
        {report.checks.map((check) => (
          <li key={check.text} className="flex items-start justify-between gap-5 border-b border-rule py-3">
            <span>{check.text}</span>
            <span
              className={`shrink-0 px-2 py-0.5 text-sm font-semibold ${check.holds ? "bg-mist" : "bg-ink text-white"}`}
            >
              {check.holds ? report.holds : report.fails}
            </span>
          </li>
        ))}
      </ul>
      <p className="display mt-6 text-section">{report.verdict}</p>
      <p className="mt-2 text-ink-muted">{report.next}</p>
    </div>
  </figure>
);
