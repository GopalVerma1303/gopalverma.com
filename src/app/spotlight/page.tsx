//@ts-nocheck
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allSpotlights } from "contentlayer/generated";
import React from "react";
import SpotlightGrid from "@/components/SpotlightGrid";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata(
    "Spotlight",
    "Demos of my work from socials",
    "spotlight",
  );
}

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams() {
  const post = allSpotlights.find((post) => post._id === "spotlight.mdx");
  return post || null;
}

export default async function SpotlightPage({ params }: PostPageProps) {
  const post = await getPostFromParams();

  if (!post) {
    notFound();
  }

  const sortedItems = post.links;

  return (
    <article className="mx-auto h-full min-h-screen w-full">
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
      <SpotlightGrid items={sortedItems} />
    </article>
  );
}
