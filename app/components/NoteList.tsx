import Link from "next/link";
import type { NOTES } from "@/lib/constants";
import { formatDate, readingTime } from "@/lib/notes";

export const NoteList = ({ notes }: { notes: typeof NOTES }) => (
  <ul className="border-t-2 border-ink">
    {notes.map((note) => (
      <li key={note.slug} className="border-b border-rule">
        <Link href={`/notes/${note.slug}`} className="group grid gap-x-10 gap-y-3 py-7 lg:grid-cols-12">
          <span className="display text-section group-hover:underline group-hover:decoration-signal group-hover:decoration-4 group-hover:underline-offset-4 lg:col-span-7">
            {note.title}
          </span>
          <span className="lg:col-span-5">
            <span className="block max-w-lg text-ink-muted">{note.description}</span>
            <span className="mt-2 block text-meta text-ink-faint">
              {formatDate(note.date)} · {readingTime(note)}
            </span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);
