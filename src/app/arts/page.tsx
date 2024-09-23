//@ts-nocheck

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allArts } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import ArtGalleryClient from "@/components/ArtGalleryClient";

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

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    return {
      title: "Arts",
      description: "I enjoy photography and creating art",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function ArtGalleryPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto h-full min-h-screen">
      <div className="space-y-2 mb-8 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold tracking-tighter">{post.title}</h1>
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
      <ArtGalleryClient items={post.items} />
      <div className="mt-12">
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
