//@ts-nocheck

import { notFound } from "next/navigation";
import { allBlogs } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";

import { env } from "@/env.mjs";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { cn, formatDate } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/icons";

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams(slug: string) {
  const post = allBlogs.find((post) => post.slugAsParams === slug);

  if (!post) {
    null;
  }

  return post;
}

// export async function generateMetadata({
//   params,
// }: PostPageProps): Promise<Metadata> {
//   const post = await getPostFromParams(params);
//
//   if (!post) {
//     return {};
//   }
//
//   const url = env.NEXT_PUBLIC_APP_URL;
//
//   const ogUrl = new URL(`${url}/api/og`);
//   ogUrl.searchParams.set("heading", post.title);
//   ogUrl.searchParams.set("type", "Blog Post");
//   ogUrl.searchParams.set("mode", "dark");
//
//   return {
//     title: post.title,
//     description: post.summary,
//     // authors: post.authors.map((author) => ({
//     //   name: author,
//     // })),
//     openGraph: {
//       title: post.title,
//       description: post.summary,
//       type: "article",
//       url: absoluteUrl(post.slug),
//       images: [
//         {
//           url: ogUrl.toString(),
//           width: 1200,
//           height: 630,
//           alt: post.title,
//         },
//       ],
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: post.title,
//       description: post.summary,
//       images: [ogUrl.toString()],
//     },
//   };
// }

// export async function generateStaticParams(): Promise<
//   PostPageProps["params"][]
// > {
//   return allBlogs.map((post) => ({
//     slug: post.slugAsParams.split("/"),
//   }));
// }

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  // const authors = post.authors.map((author) =>
  //   allAuthors.find(({ slug }) => slug === `/authors/${author}`),
  // );

  return (
    <article className="">
      {/* <Link */}
      {/*   href="/blog" */}
      {/*   className={cn( */}
      {/*     buttonVariants({ variant: "ghost" }), */}
      {/*     "absolute left-[-200px] top-14 hidden xl:inline-flex", */}
      {/*   )} */}
      {/* > */}
      {/*   <Icons.chevronLeft className="mr-2 h-4 w-4" /> */}
      {/*   See all posts */}
      {/* </Link> */}
      <div>
        <div className="space-y-2 mb-8">
          <h1 className="text-4xl font-bold tracking-tighter">{post.title}</h1>
          {post.publishedAt && (
            <time
              dateTime={post.publishedAt}
              className="block text-muted-foreground/60 font-semibold"
            >
              {formatDate(post.publishedAt)} &middot; {post.duration}
            </time>
          )}
        </div>

        {/* {authors?.length ? ( */}
        {/*   <div className="mt-4 flex space-x-4"> */}
        {/*     {authors.map((author) => */}
        {/*       author ? ( */}
        {/*         <Link */}
        {/*           key={author._id} */}
        {/*           href={`https://twitter.com/${author.twitter}`} */}
        {/*           className="flex items-center space-x-2 text-sm" */}
        {/*         > */}
        {/*           <Image */}
        {/*             src={author.avatar} */}
        {/*             alt={author.title} */}
        {/*             width={42} */}
        {/*             height={42} */}
        {/*             className="rounded-full bg-white" */}
        {/*           /> */}
        {/*           <div className="flex-1 text-left leading-tight"> */}
        {/*             <p className="font-medium">{author.title}</p> */}
        {/*             <p className="text-[12px] text-muted-foreground"> */}
        {/*               @{author.twitter} */}
        {/*             </p> */}
        {/*           </div> */}
        {/*         </Link> */}
        {/*       ) : null, */}
        {/*     )} */}
        {/*   </div> */}
        {/* ) : null} */}
      </div>
      {/* {post.image && ( */}
      {/*   <Image */}
      {/*     src={post.image} */}
      {/*     alt={post.title} */}
      {/*     width={720} */}
      {/*     height={405} */}
      {/*     className="my-8 rounded-md border bg-muted transition-colors" */}
      {/*     priority */}
      {/*   /> */}
      {/* )} */}
      <Mdx code={post.body.code} />
      {/* <div className="flex justify-center py-6 lg:py-10"> */}
      {/*   <Link href="/blog" className={cn(buttonVariants({ variant: "ghost" }))}> */}
      {/*     <Icons.chevronLeft className="mr-2 h-4 w-4" /> */}
      {/*     See all posts */}
      {/*   </Link> */}
      {/* </div> */}
    </article>
  );
}
