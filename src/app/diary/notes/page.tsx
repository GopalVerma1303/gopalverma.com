//@ts-nocheck

import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import Image from "next/image";
import { allNotes } from "contentlayer/generated";
import { compareDesc } from "date-fns";
import React from "react";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Blog",
  description: "My thoughts on software development, life, and more.",
};

const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage() {
  const posts = allNotes
    .filter((post) => post.publishedAt)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  return (
    <section>
      {posts.map((post, id) => (
        <BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05} key={post.slug}>
          <Link
            className="flex flex-col space-y-1 mb-4"
            href={`/diary${post.slug}`}
          >
            <div className="w-full flex flex-col">
              <p className="tracking-tight">{post.title}</p>
              <p className="h-6 text-xs text-muted-foreground">
                {formatDate(post.publishedAt)}
              </p>
            </div>
          </Link>
        </BlurFade>
      ))}
    </section>
  );
}
