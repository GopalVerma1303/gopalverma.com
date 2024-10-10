//@ts-nocheck

import React from "react";
import { allNotes } from "contentlayer/generated";
import { generatePageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import NoteRow from "@/components/NoteRow";

export async function generateMetadata() {
  return generatePageMetadata("Notes", "I like to learn", "notes");
}

export default function NotePage() {
  const posts = allNotes
    .filter((post) => post.publishedAt)
    .sort((a, b) => {
      if (a.subject !== b.subject) {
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
        <React.Fragment key={post.id}>
          {idx === 0 || !isSameSubject(post.subject, posts[idx - 1].subject) ? (
            <div
              className="relative mt-16 slide-enter"
              style={
                {
                  "--enter-stage": idx,
                } as React.CSSProperties
              }
            >
              <h2
                className="text-2xl font-extrabold mb-8 pb-1 relative z-10 border-b tracking-tight mdx"
                style={
                  {
                    "--enter-stage": idx - 2,
                  } as React.CSSProperties
                }
              >
                {post.subject}
              </h2>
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
