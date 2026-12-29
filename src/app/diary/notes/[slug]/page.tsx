import { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import NotebookRenderer from "@/components/NotebookRenderer";
import { formatDate } from "@/lib/utils";
import { generateMetadata as genMeta } from "@/lib/metadata";
import ContentLightbox from "@/components/ContentLightbox";
import { TableOfContents } from "@/components/MagicToc";
import { getTableOfContents } from "@/lib/toc";
import { getAllNoteItems, getNoteBySlug } from "@/lib/ipynb";

interface NotePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const note = await getNoteBySlug(params.slug, false);

  if (!note) {
    return {};
  }

  return genMeta(note.title, note.summary, "notes", note.slugAsParams);
}

export async function generateStaticParams(): Promise<
  NotePageProps["params"][]
> {
  const notes = await getAllNoteItems();
  return notes.map((note) => ({
    slug: note.slugAsParams,
  }));
}

export default async function NotePage({ params }: NotePageProps) {
  const note = await getNoteBySlug(params.slug);

  if (!note) {
    notFound();
  }

  const toc = await getTableOfContents(note.rawMarkdownForToc);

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

      <ContentLightbox>
        {note.format === "ipynb" && note.cells ? (
          <NotebookRenderer
            cells={note.cells}
            language={note.language}
            kernelName={note.kernelName}
            defaultShowCode
          />
        ) : note.mdxCode ? (
          <Mdx code={note.mdxCode} />
        ) : null}
      </ContentLightbox>
    </article>
  );
}
