import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allNotes } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import { formatDate } from "@/lib/utils";
import { generateMetadata as genMeta } from "@/lib/metadata";
import { TableOfContents } from "@/components/MagicToc";
import { getTableOfContents } from "@/lib/toc";

interface NotePageProps {
  params: {
    slug: string;
  };
}

async function getNoteFromParams(slug: string) {
  const note = allNotes.find((note) => note.slugAsParams === slug);
  return note || null;
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const note = await getNoteFromParams(params.slug);

  if (!note) {
    return {};
  }

  return genMeta(note.title, note.summary, "notes", note.slugAsParams);
}

export async function generateStaticParams(): Promise<
  NotePageProps["params"][]
> {
  return allNotes.map((note) => ({
    slug: note.slugAsParams,
  }));
}

export default async function NotePage({ params }: NotePageProps) {
  const note = await getNoteFromParams(params.slug);

  if (!note) {
    notFound();
  }

  const toc = await getTableOfContents(note.body.raw);

  return (
    <article className="relative">
      <TableOfContents toc={toc} />
      <div>
        <div className="space-y-2 mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight">
            {note.title}
          </h1>
          {note.publishedAt && (
            <time
              dateTime={note.publishedAt}
              className="block text-muted-foreground/60"
            >
              {formatDate(note.publishedAt)} &middot; {note.duration} &middot;{" "}
              {note.subject}
            </time>
          )}
        </div>
      </div>
      <Mdx code={note.body.code} />
    </article>
  );
}
