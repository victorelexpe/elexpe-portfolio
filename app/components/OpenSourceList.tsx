import { StatusTag } from "@/components/StatusTag";
import { OPEN_SOURCE } from "@/lib/constants";
import type { Copy } from "@/lib/copy";

export const OpenSourceList = ({ copy }: { copy: Copy["openSource"] }) => (
  <ul className="border-t-2 border-ink">
    {OPEN_SOURCE.map((item) => (
      <li key={item.project} className="grid gap-x-10 gap-y-4 border-b border-rule py-7 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="break-words text-title font-semibold">
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {item.project}
            </a>
          </h3>
          <p className="mt-1 text-meta text-ink-faint">{item.language}</p>
        </div>
        <p className="text-ink-muted lg:col-span-4">
          {copy.items.find((text) => text.project === item.project)?.summary ?? item.summary}
        </p>
        <ul className="space-y-2 lg:col-span-3 lg:justify-self-end">
          {item.pullRequests.map((pullRequest) => (
            <li key={pullRequest.number} className="flex items-center gap-3">
              <a
                href={`${item.url}/pull/${pullRequest.number}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.project}, pull request ${pullRequest.number}`}
                className="link font-medium"
              >
                PR #{pullRequest.number}
              </a>
              <StatusTag>{pullRequest.accepted ? copy.accepted : copy.submitted}</StatusTag>
            </li>
          ))}
        </ul>
      </li>
    ))}
  </ul>
);
