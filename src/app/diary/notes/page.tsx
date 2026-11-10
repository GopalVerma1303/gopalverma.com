import React from "react";
import { generatePageMetadata } from "@/lib/metadata";
import NoteRow from "@/components/NoteRow";
import { SectionAnchorHeading } from "@/components/section-anchor-heading";
import { getAllNoteItems } from "@/lib/ipynb";

export async function generateMetadata() {
  return generatePageMetadata("Notes", "I like to learn", "notes");
}

export type NoteSectionSortBy = "alphabetical" | "date";

interface NotesListProps {
  sortBy?: NoteSectionSortBy;
}

async function NotesList({ sortBy = "alphabetical" }: NotesListProps) {
  const allNoteItems = await getAllNoteItems();
  const publishedNotes = allNoteItems.filter((post) => post.publishedAt);

  const subjectLatestDates = publishedNotes.reduce(
    (acc, note) => {
      const date = new Date(note.publishedAt).getTime();
      if (!acc[note.subject] || date > acc[note.subject]) {
        acc[note.subject] = date;
      }
      return acc;
    },
    {} as Record<string, number>,
  );

  const posts = [...publishedNotes].sort((a, b) => {
    if (a.subject !== b.subject) {
      if (sortBy === "date") {
        const dateDiff =
          subjectLatestDates[b.subject] - subjectLatestDates[a.subject];
        if (dateDiff !== 0) return dateDiff;
      }
      return a.subject.localeCompare(b.subject);
    }
    return (
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  });

  const isSameSubject = (a: string, b?: string) => a === b;

  return (
    <section className="mdx">
      {posts.map((post, idx) => (
        <React.Fragment key={post.id || idx}>
          {idx === 0 || !isSameSubject(post.subject, posts[idx - 1].subject) ? (
            <div
              className="relative mt-16 slide-enter"
              style={
                {
                  "--enter-stage": idx,
                } as React.CSSProperties
              }
            >
              <SectionAnchorHeading
                style={
                  {
                    "--enter-stage": idx - 2,
                  } as React.CSSProperties
                }
              >
                {post.subject}
              </SectionAnchorHeading>
            </div>
          ) : null}
          <div
            className="slide-enter"
            style={
              {
                "--enter-stage": idx,
              } as React.CSSProperties
            }
          >
            <NoteRow page={post} index={idx} />
          </div>
        </React.Fragment>
      ))}
    </section>
  );
}

export default async function NotePage() {
  return <NotesList sortBy="alphabetical" />;
}
