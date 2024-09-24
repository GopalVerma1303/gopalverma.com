//@ts-nocheck

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allArts } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import ArtGalleryClient from "@/components/ArtGalleryClient";

import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata(
    "Arts",
    "I enjoy photography and creating art",
    "arts",
  );
}

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  date: string;
  loc: string;
  gears: string[];
  shotOn: string;
}

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams(slug: string) {
  const post = allArts.find((post) => post._id === "arts.mdx");
  return post || null;
}

export default async function ArtGalleryPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  // Sort the items array from latest to oldest
  const sortedItems = post.items.sort((a: ArtItem, b: ArtItem) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <article className="mx-auto h-full min-h-screen">
      <div className="space-y-2 mb-8 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-extrabold tracking-tight">{post.title}</h1>
        {post.description && (
          <p className="text-xl text-muted-foreground text-center">
            {post.description}
          </p>
        )}
      </div>
      <section id="separator">
        <div className="flex justify-center">
          <hr className="my-3 h-0.5 w-[100px] border-t-0 bg-border"></hr>
        </div>
      </section>
      <ArtGalleryClient items={sortedItems} />
      <div className="mt-12">
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
