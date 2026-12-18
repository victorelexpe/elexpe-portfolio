import type { Metadata } from "next";
import { NoteList } from "@/components/NoteList";
import { PageHeader } from "@/components/PageHeader";
import { BlogStructuredData } from "@/components/StructuredData";
import { NOTES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Notes",
  description:
    "Short essays by Victor Elexpe on how data, cloud, and AI systems shape the people who end up using them.",
  path: "/notes",
});

export default function NotesPage() {
  return (
    <main>
      <BlogStructuredData />
      <PageHeader
        title="Notes"
        intro="Short essays on how data, cloud, and AI systems shape the people who end up using them."
      />
      <div className="shell py-16 sm:py-20">
        <NoteList notes={NOTES} />
      </div>
    </main>
  );
}
