import BlurFade from "@/components/magicui/blur-fade";
import { allNotes } from "contentlayer/generated";
import React from "react";
import NoteRow from "@/components/NoteRow";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return generatePageMetadata("Notes", "I like to learn", "notes");
}

const BLUR_FADE_DELAY = 0.04;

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

  // Remove the unused postsByPublishedAt

  return (
    <section className="space-y-16">
      {Object.entries(postsBySubject).map(
        ([subject, subjectPosts], subjectIndex) => (
          <BlurFade key={subject} delay={subjectIndex * 0.5}>
            <div className="relative">
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <h2 className="text-2xl font-semibold mb-8 relative z-10 border-b tracking-tight">
                  {subject}
                </h2>
              </BlurFade>
              <div className="space-y-4">
                {subjectPosts.map((post, postIndex) => (
                  <BlurFade
                    key={post.slug}
                    delay={BLUR_FADE_DELAY * 2 + postIndex * 0.05}
                  >
                    <NoteRow page={post} />
                  </BlurFade>
                ))}
              </div>
            </div>
          </BlurFade>
        ),
      )}
    </section>
  );
}
