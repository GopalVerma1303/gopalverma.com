//@ts-nocheck
"use client";

import React from "react";
import ArtCard from "@/components/ArtCard";
import ArtModal from "@/components/ArtModal";

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  date: string;
  loc: string;
  shotOn: string;
}

function ArtGalleryClient({ items }: { items: ArtItem[] }) {
  const [selectedItem, setSelectedItem] = React.useState<ArtItem | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleItemClick = React.useCallback((item: ArtItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
    setSelectedItem(null);
  }, []);

  return (
    <>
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
            <ArtCard item={item} index={index} onItemClick={handleItemClick} />
          </div>
        ))}
      </div>

      <ArtModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}

export default ArtGalleryClient;
