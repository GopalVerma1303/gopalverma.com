//@ts-nocheck

import { notFound } from "next/navigation";
import { allChats } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";

import { env } from "@/env.mjs";
import { Metadata } from "next";
import Image from "@/components/SmartImage";
import Link from "next/link";

import { cn, formatDate } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata(
    "Let's Chat!",
    "Quick Chat and Consultation",
    "chat",
  );
}

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams(slug: string) {
  const post = allChats.find((post) => post.slug === "/chat");

  if (!post) {
    null;
  }

  return post;
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight">{post.title}</h1>
      </div>
      <Mdx code={post.body.code} />
    </article>
  );
}
