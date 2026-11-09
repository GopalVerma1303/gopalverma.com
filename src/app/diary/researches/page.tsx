//@ts-nocheck

import React from "react";
import { compareDesc } from "date-fns";
import { generatePageMetadata } from "@/lib/metadata";
import GhostLabel from "@/components/GhostLabel";
import BlogRow from "@/components/BlogRow";
import { getAllResearchItems } from "@/lib/ipynb";

export async function generateMetadata() {
  return generatePageMetadata("Researches", "Research posts by me", "researches");
}

export default async function ResearchPage() {
  const allItems = await getAllResearchItems();
  const posts = allItems
    .filter((post) => post.publishedAt)
    .sort((a, b) =>
      compareDesc(new Date(a.publishedAt), new Date(b.publishedAt)),
    );

  const getYear = (date: string) => new Date(date).getFullYear();
  const isSameYear = (a: string, b?: string) =>
    a && b && getYear(a) === getYear(b);

  return (
    <section className="mdx">
      {posts.map((post, idx) => (
        <React.Fragment key={post.id}>
          {idx === 0 ||
          !isSameYear(post.publishedAt, posts[idx - 1].publishedAt) ? (
            <div
              className="relative mt-32 slide-enter"
              style={
                {
                  "--enter-stage": idx - 2,
                } as React.CSSProperties
              }
            >
              <GhostLabel
                text={getYear(post.publishedAt).toString()}
                style={
                  {
                    "--enter-stage": idx - 2,
                  } as React.CSSProperties
                }
              />
            </div>
          ) : null}
          <div
            className="slide-enter"
            style={
              {
                "--enter-stage": idx,
              } as React.CSSProperties
            }
          >
            <BlogRow page={post} index={idx} />
          </div>
        </React.Fragment>
      ))}
    </section>
  );
}
