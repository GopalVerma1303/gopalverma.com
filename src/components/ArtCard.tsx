"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { RiMapPin2Fill } from "react-icons/ri";
import { FaCalendar } from "react-icons/fa";
import { MdCamera } from "react-icons/md";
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
  isActive: boolean;
  onItemClick: (index: number) => void;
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

export default function ArtCard({
  item,
  index,
  isActive,
  onItemClick,
}: ArtCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const formattedDate = format(parseISO(item.date), "MMM dd, yyyy");

  const handleItemClick = useCallback(() => {
    onItemClick(index);
  }, [index, onItemClick]);

  return (
    <motion.div
      onClick={handleItemClick}
      className="relative rounded-none overflow-hidden cursor-pointer"
    >
      <div className="relative w-full pt-[100%]">
        <Image
          src={`/arts/${item.imgUrl}.png`}
          alt={item.name}
          fill
          // className={`object-cover transition-all ease-in-out duration-500 ${
          //   isActive ? "scale-105 blur-[2px]" : "scale-100 blur-0"
          // } ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          className={`object-cover transition-all ease-in-out duration-500 ${
            isActive ? "scale-105" : "scale-100"
          } ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          onLoadingComplete={() => setImageLoaded(true)}
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${toBase64(
            shimmer(700, 475)
          )}`}
        />
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ bottom: "-15rem" }}
            animate={{ bottom: "0.75rem" }}
            exit={{ bottom: "-15rem" }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 200,
              damping: 23,
            }}
            className="absolute inset-x-[0.75rem] bottom-[0.75rem] rounded-[14px] p-[1rem] flex flex-col gap-[0.5rem] justify-start items-start bg-background/70 backdrop-blur-xl"
          >
            <div className="flex flex-col w-full">
              <h3 className="text-foreground leading-[0.9] text-md font-bold">
                {item.name}
              </h3>
              <p className="text-sm font-medium text-muted-foreground mt-1">
                {item.desc}
              </p>
              <div className="flex flex-col mt-8 gap-1 text-muted-foreground">
                <span className="text-xs flex align-middle items-center gap-1">
                  <RiMapPin2Fill />
                  {item.loc}
                </span>
                <span className="text-xs flex items-center gap-1">
                  <FaCalendar />
                  {formattedDate}
                </span>
                <span className="text-xs flex items-center gap-1">
                  <MdCamera />
                  {item.shotOn}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
