import { allChats } from "contentlayer/generated";
import { notFound } from "next/navigation";
import React from "react";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams(): Promise<PageProps["params"][]> {
  return allChats.map((chat) => ({
    slug: chat.slugAsParams,
  }));
}

export default function Page({ params }: PageProps) {
  const chat = allChats.find((chat) => chat.slugAsParams === params.slug);

  if (!chat) {
    notFound();
  }

  return (
    <article className="container relative max-w-3xl py-6 lg:py-10">
      <h1 className="mt-2 inline-block font-heading text-4xl leading-tight lg:text-5xl">
        {chat.title}
      </h1>
      <div
        className="prose dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: chat.body.html }}
      />
    </article>
  );
}
