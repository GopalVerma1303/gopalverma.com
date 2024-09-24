import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allNotes } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import { formatDate } from "@/lib/utils";
import { generateMetadata as genMeta } from "@/lib/metadata";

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

  return (
    <article className="">
      <div>
        <div className="space-y-2 mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight">
            {note.title}
          </h1>
          {note.publishedAt && (
            <time
              dateTime={note.publishedAt}
              className="block text-muted-foreground/60 font-semibold "
            >
              {/* {formatDate(note.publishedAt)} &middot;{" "} */}
              {/* {note.tags?.sort().join(" · ") || ""} */}
              {/* {note.tags?.map((tag) => `${tag}`).join(", ") || ""} */}
              {note.tags?.map((tag: any) => (
                <span key={tag}>
                  <span className="text-muted-foreground/30">#</span>
                  {tag}{" "}
                </span>
              )) || ""}
            </time>
          )}
        </div>
      </div>
      <Mdx code={note.body.code} />
    </article>
  );
}
