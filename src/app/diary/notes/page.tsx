//@ts-nocheck

import React from "react";
import { allNotes } from "contentlayer/generated";
import { generatePageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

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
              className="relative mt-20 slide-enter"
              style={
                {
                  "--enter-stage": idx,
                } as React.CSSProperties
              }
            >
              <h2
                className="text-2xl font-semibold mb-8 relative z-10 border-b tracking-tight mdx"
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
            <Link
              href={post.slug}
              className="block font-normal mb-6 mt-2 no-underline"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <div className="text-lg leading-tight flex flex-wrap gap-2">
                  <span>{post.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm opacity-50 whitespace-nowrap">
                    {formatDate(post.publishedAt, true)}
                  </span>
                  {post.readingTime && (
                    <span className="text-sm opacity-40 whitespace-nowrap">
                      · {post.readingTime.text}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </div>
        </React.Fragment>
      ))}
    </section>
  );
}
