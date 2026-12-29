"use client";
import { useEffect, useState } from "react";
import Image from "@/components/SmartImage";
import Lightbox from "@/components/Lightbox";

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  date: string;
  loc: string;
  shotOn: string;
}

interface ImageModalProps {
  item: ArtItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageModal({ item, isOpen, onClose }: ImageModalProps) {
  const [highResLoaded, setHighResLoaded] = useState(false);

  useEffect(() => {
    setHighResLoaded(false);
  }, [item?.imgUrl]);

  return (
    <Lightbox
      isOpen={isOpen && item !== null}
      onClose={onClose}
      imageKey={item?.imgUrl}
      label={item?.name}
    >
      {item && (
        <>
          {/* Instant layer: uses the exact same responsive sizes as ArtCard so it renders in 0ms from browser memory cache */}
          <Image
            src={`/arts/${item.imgUrl}.png`}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain"
            priority
          />
          {/* High-res full-viewport layer: smoothly fades in on top once decoded */}
          <Image
            src={`/arts/${item.imgUrl}.png`}
            alt={item.name}
            fill
            sizes="100vw"
            className={`object-contain transition-opacity duration-300 ease-out ${
              highResLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setHighResLoaded(true)}
            priority
          />
        </>
      )}
    </Lightbox>
  );
}
