//@ts-nocheck
"use client";

import { notFound } from "next/navigation";
import { allArts } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import BlurFade from "@/components/magicui/blur-fade";
import ArtCard from "@/components/ArtCard";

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

export default async function PostPage({ params }: PostPageProps) {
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
      <ArtGallery items={post.items} />
      <div className="mt-12">
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}

function ArtGallery({ items }: { items: ArtItem[] }) {
  const [activeItemIndex, setActiveItemIndex] = React.useState<number | null>(
    null,
  );

  const handleItemClick = React.useCallback((index: number) => {
    setActiveItemIndex((prevIndex) => (prevIndex === index ? null : index));
  }, []);

  const handleOutsideClick = React.useCallback((e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest(".rounded-none")) {
      setActiveItemIndex(null);
    }
  }, []);

  React.useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [handleOutsideClick]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 mt-12">
      {items.map((item: ArtItem, index: number) => (
        <BlurFade key={index} delay={0.2 + index * 0.05}>
          <ArtCard
            item={item}
            index={index}
            isActive={activeItemIndex === index}
            onItemClick={handleItemClick}
          />
        </BlurFade>
      ))}
    </div>
  );
}
