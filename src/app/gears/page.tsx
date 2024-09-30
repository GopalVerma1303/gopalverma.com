//@ts-nocheck
import { notFound } from "next/navigation";
import { allGears } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import GearCard from "@/components/GearCard";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata(
    "Gears",
    "A curated list of the tech I use",
    "gears",
  );
}

interface GearItem {
  name: string;
  category: string;
  imgUrl: string;
  link: string;
}

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams(slug: string) {
  const post = allGears.find((post) => post._id === "gears.mdx");
  return post || null;
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto h-full min-h-screen">
      <div
        className="space-y-2 mb-8 flex flex-col justify-center items-center"
        style={{ "--enter-stage": 0 } as React.CSSProperties}
      >
        <h1 className="text-4xl font-extrabold tracking-tight">{post.title}</h1>
        {post.description && (
          <p className="text-xl text-muted-foreground text-center">
            {post.description}
          </p>
        )}
      </div>
      <section
        id="separator"
        className="slide-enter"
        style={{ "--enter-stage": 1 } as React.CSSProperties}
      >
        <div className="flex justify-center">
          <hr className="my-3 h-0.5 w-[100px] border-t-0 bg-border"></hr>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {post.items.map((item: GearItem, index: number) => (
          <div
            key={index}
            className="slide-enter"
            style={
              {
                "--enter-stage": index + 2,
                "--enter-step": "60ms",
              } as React.CSSProperties
            }
          >
            <GearCard item={item} />
          </div>
        ))}
      </div>
      <div
        className="mt-12 slide-enter"
        style={
          { "--enter-stage": post.items.length + 2 } as React.CSSProperties
        }
      >
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
