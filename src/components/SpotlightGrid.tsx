//@ts-nocheck
"use client";

import React from "react";
import { TweetCard } from "@/components/TweetCard";
import Masonry from "react-masonry-css";

interface SpotlightItem {
  link: string;
}

function SpotlightGrid({ items }: { items: SpotlightItem[] }) {
  const breakpointColumnsObj = {
    default: 3,
    1100: 2,
    700: 1,
  };

  return (
    <Masonry
      breakpointCols={breakpointColumnsObj}
      className="flex w-auto mt-6"
      columnClassName="px-0 md:px-2"
    >
      {items.map((item: SpotlightItem, index: number) => {
        const tweetId = item.split("/").pop();
        return (
          <div
            key={index}
            className="slide-enter"
            style={
              {
                "--enter-stage": index,
                "--enter-step": "60ms",
              } as React.CSSProperties
            }
          >
            <TweetCard id={tweetId} />
          </div>
        );
      })}
    </Masonry>
  );
}

export default SpotlightGrid;
