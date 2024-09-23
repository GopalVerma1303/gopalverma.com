import { notFound } from "next/navigation";
import { allGears } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    return {
      title: "Gears",
      description: "A curated list of the tech I use",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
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

function GearCard({ item }: { item: GearItem }) {
  return (
    <Link href={item.link} target="_blank">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="relative w-full pt-[52.63%]">
            {" "}
            {/* 4:3 aspect ratio */}
            <Image
              src={item.imgUrl}
              alt={item.name}
              fill
              className="object-cover rounded-lg border"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center p-4">
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <p className="text-sm text-muted-foreground">{item.category}</p>
        </CardFooter>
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
          <hr className=" my-3 h-0.5 w-[100px] border-t-0 bg-border "></hr>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {post.items.map((item: GearItem, index: number) => (
          <BlurFade delay={BLUR_FADE_DELAY + index * 0.05} key={index}>
            <GearCard key={index} item={item} />
          </BlurFade>
        ))}
      </div>
      <div className="mt-12">
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
