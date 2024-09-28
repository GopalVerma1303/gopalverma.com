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

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("Blogs", "Blog posts by me", "blogs");
}

const BLUR_FADE_DELAY = 0.04;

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
    <section>
      {years.map((year, yearIndex) => (
        <div key={yearIndex} className="relative mt-40">
          <GhostLabel
            blurFadeDelay={BLUR_FADE_DELAY * 2 + yearIndex * 0.05}
            text={year.toString()}
          />
          <div className="space-y-4">
            {blogsByYear[year].map((post, postIndex) => (
              <BlurFade
                delay={
                  BLUR_FADE_DELAY * 2 + yearIndex * 0.05 + postIndex * 0.02
                }
                key={post.slug}
              >
                <BlogRow page={post} />
              </BlurFade>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
