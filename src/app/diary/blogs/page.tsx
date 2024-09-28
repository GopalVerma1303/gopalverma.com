//@ts-nocheck

import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import Image from "next/image";
import { allBlogs } from "contentlayer/generated";
import { compareDesc } from "date-fns";
import React from "react";
import { formatDate } from "@/lib/utils";
import GhostLabel from "@/components/GhostLabel";
import BlogRow from "@/components/BlogRow";
import { generatePageMetadata } from "@/lib/metadata";
import { MdxWrapper } from "@/components/mdx-wrapper";

export async function generateMetadata(): Promise<Metadata> {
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
    <MdxWrapper>
      <section>
        {years.map((year, yearIndex) => (
          <div key={yearIndex} className="relative mt-40">
            <GhostLabel text={year.toString()} />
            <div className="space-y-4">
              {blogsByYear[year].map((post, postIndex) => (
                <BlogRow key={postIndex} page={post} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </MdxWrapper>
  );
}
