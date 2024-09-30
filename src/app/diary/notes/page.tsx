//@ts-nocheck

import { allNotes } from "contentlayer/generated";
import React from "react";
import NoteRow from "@/components/NoteRow";
import { generatePageMetadata } from "@/lib/metadata";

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

  const postsBySubject = posts.reduce(
    (acc, post) => {
      if (!acc[post.subject]) {
        acc[post.subject] = [];
      }
      acc[post.subject].push(post);
      return acc;
    },
    {} as Record<string, typeof posts>,
  );

  const subjects = Object.keys(postsBySubject).sort((a, b) =>
    a.localeCompare(b),
  );

  return (
    <section className="mdx">
      {subjects.map((subject, subjectIndex) => (
        <div
          key={subject}
          className="relative mt-20 slide-enter"
          style={{ "--enter-stage": subjectIndex * 2 }}
        >
          <h2
            className="text-2xl font-semibold mb-8 relative z-10 border-b tracking-tight mdx"
            style={{ "--enter-stage": subjectIndex * 2 }}
          >
            {subject}
          </h2>
          <div className="space-y-4">
            {postsBySubject[subject].map((post, postIndex) => (
              <div
                key={post._id}
                style={{
                  "--animation-order": subjectIndex * 2 + postIndex + 2,
                }}
              >
                <NoteRow page={post} index={subjectIndex * 2 + postIndex + 2} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
