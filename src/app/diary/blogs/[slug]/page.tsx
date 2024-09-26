import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allBlogs } from "contentlayer/generated";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import { formatDate } from "@/lib/utils";
import { generateMetadata as genMeta } from "@/lib/metadata";
import { TOC } from "@/components/TOC";
import { TableOfContents } from "@/components/MagicToc";
import { getTableOfContents } from "@/lib/toc";
import BlurFade from "@/components/magicui/blur-fade";

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams(slug: string) {
  const post = allBlogs.find((post) => post.slugAsParams === slug);
  return post || null;
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    return {};
  }

  return genMeta(post.title, post.summary, "blogs", post.slugAsParams);
}

export async function generateStaticParams(): Promise<
  PostPageProps["params"][]
> {
  return allBlogs.map((post) => ({
    slug: post.slugAsParams,
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    notFound();
  }

  const toc = await getTableOfContents(post.body.raw);

  return (
    <article className="relative">
      <TableOfContents toc={toc} />

      <div>
        <div className="space-y-2 mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight">
            {post.title}
          </h1>
          {post.publishedAt && (
            <time
              dateTime={post.publishedAt}
              className="block text-muted-foreground/60 font-semibold"
            >
              {formatDate(post.publishedAt)} &middot; {post.duration}
            </time>
          )}
        </div>
      </div>
      {/* <BlurFade> */}
      {/*   <p className="leading-7 text-muted-foreground [&:not(:first-child)]:mt-6"> */}
      {/*     {post.summary} */}
      {/*   </p> */}
      {/* </BlurFade> */}
      {/* <section id="separator"> */}
      {/*   <div className="flex justify-center"> */}
      {/*     <hr className=" my-12 h-[1.5px] w-full border-t-0 bg-foreground/10 "></hr> */}
      {/*   </div> */}
      {/* </section> */}
      <Mdx code={post.body.code} />
    </article>
  );
}
