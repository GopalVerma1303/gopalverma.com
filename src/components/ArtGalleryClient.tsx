//@ts-nocheck
"use client";

import React from "react";
import ArtCard from "@/components/ArtCard";

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  date: string;
  loc: string;
  shotOn: string;
}

function ArtGalleryClient({ items }: { items: ArtItem[] }) {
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
          <ArtCard
            item={item}
            index={index}
            isActive={activeItemIndex === index}
            onItemClick={handleItemClick}
          />
        </div>
      ))}
    </div>
  );
}

export default ArtGalleryClient;
