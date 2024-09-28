import BlurFade from "@/components/magicui/blur-fade";
import { allNotes } from "contentlayer/generated";
import React from "react";
import NoteRow from "@/components/NoteRow";
import { generatePageMetadata } from "@/lib/metadata";
import { MdxWrapper } from "@/components/mdx-wrapper";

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
    <MdxWrapper>
      <section className="space-y-16">
        {Object.entries(postsBySubject).map(
          ([subject, subjectPosts], subjectIndex) => (
            <div key={subject} className="relative">
              <h2 className="text-2xl font-semibold mb-8 relative z-10 border-b tracking-tight">
                {subject}
              </h2>
              <div className="space-y-4">
                {subjectPosts.map((post, postIndex) => (
                  <NoteRow key={post._id} page={post} />
                ))}
              </div>
            </div>
          ),
        )}
      </section>
    </MdxWrapper>
  );
}
