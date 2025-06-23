"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { format, parseISO } from "date-fns";

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  date: string;
  loc: string;
  shotOn: string;
}

interface ArtCardProps {
  item: ArtItem;
  index: number;
  onItemClick: (item: ArtItem) => void;
}

const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#333" offset="20%" />
      <stop stop-color="#222" offset="50%" />
      <stop stop-color="#333" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#333" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`;

const toBase64 = (str: string) =>
  typeof window === "undefined"
    ? Buffer.from(str).toString("base64")
    : window.btoa(str);

export default function ArtCard({ item, index, onItemClick }: ArtCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleItemClick = useCallback(() => {
    onItemClick(item);
  }, [item, onItemClick]);

  return (
    <motion.div
      onClick={handleItemClick}
      className="relative rounded-none overflow-hidden cursor-pointer group"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative w-full pt-[100%]">
        <Image
          src={`/arts/${item.imgUrl}.png`}
          alt={item.name}
          fill
          className={`object-cover transition-all ease-in-out duration-300 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          } group-hover:brightness-110`}
          onLoadingComplete={() => setImageLoaded(true)}
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${toBase64(
            shimmer(700, 475)
          )}`}
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>
    </motion.div>
  );
}
