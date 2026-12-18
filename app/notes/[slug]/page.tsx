import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { NoteStructuredData } from "@/components/StructuredData";
import { NOTES } from "@/lib/constants";
import { pageMetadata, siteMetadata } from "@/lib/metadata";
import { formatDate, nextNote, readingTime } from "@/lib/notes";

type NotePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const generateStaticParams = () => {
  return NOTES.map((note) => ({
    slug: note.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: NotePageProps): Promise<Metadata> => {
  const { slug } = await params;
  const note = NOTES.find((item) => item.slug === slug);

  if (!note) {
    return {
      title: "Note",
    };
  }

  return pageMetadata({
    title: note.title,
    description: note.description,
    path: `/notes/${note.slug}`,
    type: "article",
    publishedTime: note.date,
  });
};

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = NOTES.find((item) => item.slug === slug);

  if (!note) {
    notFound();
  }

  const upcoming = nextNote(note.slug);

  return (
    <main>
      <NoteStructuredData note={note} />
      <article>
        <PageHeader
          title={note.title}
          before={
            <Link href="/notes" className="link-plain font-medium">
              Notes
            </Link>
          }
        >
          <p className="mt-8 text-meta">
            By{" "}
            <Link href="/" rel="author" className="hover:underline">
              {siteMetadata.author}
            </Link>{" "}
            · <time dateTime={note.date}>{formatDate(note.date)}</time> · {readingTime(note)}
          </p>
        </PageHeader>

        <div className="mx-auto max-w-[44rem] space-y-6 px-6 py-16 font-serif text-reading sm:py-20">
          {note.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "text-[1.625rem] leading-snug" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      <div className="mx-auto max-w-[44rem] px-6 pb-24">
        <Link href={`/notes/${upcoming.slug}`} className="group block border-t-2 border-ink pt-5">
          <span className="text-meta text-ink-faint">Next note</span>
          <span className="display mt-1 block text-section group-hover:underline group-hover:decoration-signal group-hover:decoration-4 group-hover:underline-offset-4">
            {upcoming.title}
          </span>
        </Link>
      </div>
    </main>
  );
}
