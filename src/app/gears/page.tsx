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

// Sections follow the order in which categories first appear in gears.mdx.
function groupByCategory(items: GearItem[]): [string, GearItem[]][] {
  const groups = new Map<string, GearItem[]>();
  for (const item of items) {
    groups.set(item.category, [...(groups.get(item.category) ?? []), item]);
  }
  return Array.from(groups);
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  const categories = groupByCategory(post.items);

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
      <section id="separator">
        <div className="flex justify-center">
          <hr className="my-3 h-0.5 w-[100px] border-t-0 bg-border"></hr>
        </div>
      </section>
      {categories.map(([category, items], categoryIndex) => (
        <section
          key={category}
          className="mt-16 slide-enter"
          style={{ "--enter-stage": categoryIndex + 1 } as React.CSSProperties}
        >
          <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight">
            {category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item, index) => (
              <GearCard
                key={item.name}
                item={item}
                priority={categoryIndex === 0 && index < 2}
              />
            ))}
          </div>
        </section>
      ))}
      <div
        className="mt-12 slide-enter"
        style={
          { "--enter-stage": categories.length + 1 } as React.CSSProperties
        }
      >
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
