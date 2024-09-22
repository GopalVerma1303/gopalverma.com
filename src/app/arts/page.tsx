//@ts-nocheck

import { notFound } from "next/navigation";
import { allArts } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";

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
  const post = allArts.find((post) => post._id === "arts.mdx");
  return post || null;
}

function GearCard({ item }: { item: GearItem }) {
  return (
    <Link href={"#"}>
      <Card className="overflow-hidden rounded-none">
        <CardContent>
          <div className="relative w-full pt-[100%]">
            {/* 1:1 aspect ratio */}
            <Image
              src={item.imgUrl}
              alt={item.name}
              fill
              className="object-cover"
            />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

const BLUR_FADE_DELAY = 0.2;

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto">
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
          <hr className=" my-3 h-0.5 w-[100px] border-t-0 bg-border "></hr>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 mt-12">
        {post.items.map((item: GearItem, index: number) => (
          <BlurFade key={index} delay={BLUR_FADE_DELAY + index * 0.05}>
            <GearCard item={item} />
          </BlurFade>
        ))}
      </div>
      <div className="mt-12">
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
