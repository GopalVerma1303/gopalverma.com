import { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";
import { Mdx } from "@/components/mdx-components";
import NotebookRenderer from "@/components/NotebookRenderer";
import { formatDate } from "@/lib/utils";
import { generateMetadata as genMeta } from "@/lib/metadata";
import ContentLightbox from "@/components/ContentLightbox";
import { TableOfContents } from "@/components/MagicToc";
import { getTableOfContents } from "@/lib/toc";
import { getAllResearchItems, getResearchBySlug } from "@/lib/ipynb";

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const post = await getResearchBySlug(params.slug, false);

  if (!post) {
    return {};
  }

  return genMeta(post.title, post.summary, "research", post.slugAsParams);
}

export async function generateStaticParams(): Promise<
  PostPageProps["params"][]
> {
  const posts = await getAllResearchItems();
  return posts.map((post) => ({
    slug: post.slugAsParams,
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getResearchBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const toc = await getTableOfContents(post.rawMarkdownForToc);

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
              className="block text-muted-foreground/60"
            >
              {formatDate(post.publishedAt)} &middot; {post.duration}
            </time>
          )}
        </div>
      </div>

      <ContentLightbox>
        {post.format === "ipynb" && post.cells ? (
          <NotebookRenderer
            cells={post.cells}
            language={post.language}
            kernelName={post.kernelName}
          />
        ) : post.mdxCode ? (
          <Mdx code={post.mdxCode} />
        ) : null}
      </ContentLightbox>
    </article>
  );
}
