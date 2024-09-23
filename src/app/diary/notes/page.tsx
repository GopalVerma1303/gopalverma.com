//@ts-nocheck

import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import Image from "next/image";
import { allNotes } from "contentlayer/generated";
import { compareDesc } from "date-fns";
import React from "react";
import { formatDate } from "@/lib/utils";
import NoteRow from "@/components/NoteRow";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("Notes", "I like to learn", "notes");
}

const BLUR_FADE_DELAY = 0.04;

export default async function NotePage() {
  const posts = allNotes
    .filter((post) => post.publishedAt)
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <section>
      {posts.map((post, id) => (
        <BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05} key={post.slug}>
          <NoteRow page={post} />
        </BlurFade>
      ))}
    </section>
  );
}
