import { notFound } from "next/navigation";
import { allHomes } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...generatePageMetadata("Gopal Verma", "Gopal Verma's Portfolio", "home"),
    openGraph: {
      images: [
        {
          url: "/og.jpg", // This is the static image for the root page
          width: 1200,
          height: 630,
          alt: "Gopal Verma",
        },
      ],
    },
    twitter: {
      images: ["/og.jpg"], // Also update Twitter card image
    },
  };
}

async function getPostFromParams() {
  const post = allHomes.find((post) => post.slug === "/home");

  if (!post) {
    null;
  }

  return post;
}

export default async function PostPage() {
  const post = await getPostFromParams();

  if (!post) {
    notFound();
  }

  return (
    <article className="-mb-12">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight">{post.title}</h1>
      </div>
      <Mdx code={post.body.code} />
    </article>
  );
}
