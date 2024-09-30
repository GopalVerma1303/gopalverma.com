//@ts-nocheck

import { allBlogs } from "contentlayer/generated";
import { compareDesc } from "date-fns";
import React from "react";
import GhostLabel from "@/components/GhostLabel";
import BlogRow from "@/components/BlogRow";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return generatePageMetadata("Blogs", "Blog posts by me", "blogs");
}

export default async function BlogPage() {
  const posts = allBlogs
    .filter((post) => post.publishedAt)
    .sort((a, b) =>
      compareDesc(new Date(a.publishedAt), new Date(b.publishedAt)),
    );

  const blogsByYear = posts.reduce((acc, post) => {
    const year = new Date(post.publishedAt).getFullYear();
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(post);
    return acc;
  }, {});

  const years = Object.keys(blogsByYear).sort((a, b) => b.localeCompare(a));

  return (
    <section className="mdx">
      {years.map((year, yearIndex) => (
        <div
          key={year}
          className="relative mt-36 slide-enter"
          style={{ "--enter-stage": yearIndex * 2 }}
        >
          <GhostLabel
            text={year.toString()}
            className="mdx"
            style={{ "--enter-stage": yearIndex * 2 }}
          />
          <div className="space-y-4 opacity-70">
            {blogsByYear[year].map((post, postIndex) => (
              <BlogRow
                key={post.id}
                page={post}
                index={yearIndex * 2 + postIndex + 2}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
