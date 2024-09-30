//@ts-nocheck

import BlurFade from "@/components/magicui/blur-fade";
import { allNotes } from "contentlayer/generated";
import React from "react";
import NoteRow from "@/components/NoteRow";
import { generatePageMetadata } from "@/lib/metadata";
import { MdxWrapper } from "@/components/mdx-wrapper";
import GhostLabel from "@/components/GhostLabel";

export async function generateMetadata() {
  return generatePageMetadata("Notes", "I like to learn", "notes");
}

const BLUR_FADE_DELAY = 0.09;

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
    <section>
      {subjects.map((subject, subjectIndex) => (
        <BlurFade key={subject} delay={subjectIndex * BLUR_FADE_DELAY}>
          <div className="relative mt-20">
            <BlurFade delay={subjectIndex * BLUR_FADE_DELAY}>
              <h2 className="text-2xl font-semibold mb-8 relative z-10 border-b tracking-tight">
                {subject}
              </h2>
            </BlurFade>
            <div className="space-y-4">
              {postsBySubject[subject].map((post, postIndex) => (
                <BlurFade
                  key={post._id}
                  delay={
                    subjectIndex * BLUR_FADE_DELAY + (postIndex + 1) * 0.05
                  }
                >
                  <NoteRow page={post} />
                </BlurFade>
              ))}
            </div>
          </div>
        </BlurFade>
      ))}
    </section>
  );
}
