//@ts-nocheck

import React from "react";
import { allBlogs } from "contentlayer/generated";
import { compareDesc } from "date-fns";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { generatePageMetadata } from "@/lib/metadata";
import GhostLabel from "@/components/GhostLabel";

export async function generateMetadata() {
  return generatePageMetadata("Blogs", "Blog posts by me", "blogs");
}

export default function BlogPage() {
  const posts = allBlogs
    .filter((post) => post.publishedAt)
    .sort((a, b) =>
      compareDesc(new Date(a.publishedAt), new Date(b.publishedAt)),
    );

  const getYear = (date: string) => new Date(date).getFullYear();
  const isSameYear = (a: string, b?: string) =>
    a && b && getYear(a) === getYear(b);

  return (
    <section className="mdx">
      {posts.map((post, idx) => (
        <React.Fragment key={post.id}>
          {idx === 0 ||
          !isSameYear(post.publishedAt, posts[idx - 1].publishedAt) ? (
            <div
              className="relative mt-36 slide-enter"
              style={
                {
                  "--enter-stage": idx - 2,
                } as React.CSSProperties
              }
            >
              <GhostLabel
                text={getYear(post.publishedAt).toString()}
                style={
                  {
                    "--enter-stage": idx - 2,
                  } as React.CSSProperties
                }
              />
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
