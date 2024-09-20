//@ts-nocheck

import { notFound } from "next/navigation";
import { allProjects } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";

import { env } from "@/env.mjs";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { cn, formatDate } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/icons";

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams(slug: string) {
  const post = allProjects.find((post) => post.slug === "/projects");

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
        <h1 className="text-4xl font-bold tracking-tighter">{post.title}</h1>
      </div>
      <Mdx code={post.body.code} />
    </article>
  );
}
