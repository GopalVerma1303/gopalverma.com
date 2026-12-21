"use client";

import type React from "react";
import { useCallback, useState } from "react";
import Image from "@/components/SmartImage";
import { motion, AnimatePresence } from "framer-motion";
import { RiMapPin2Fill } from "react-icons/ri";
import { FaCalendar } from "react-icons/fa";
import { MdCamera, MdFullscreen } from "react-icons/md";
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
  onEnlargeClick: (index: number) => void;
}

const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stopColor="#333" offset="20%" />
      <stop stopColor="#222" offset="50%" />
      <stop stopColor="#333" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#333" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlinkHref="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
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
  onEnlargeClick,
}: ArtCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isFullscreenClicked, setIsFullscreenClicked] = useState(false);
  const formattedDate = format(parseISO(item.date), "MMM dd, yyyy");

  const handleItemClick = useCallback(() => {
    onItemClick(index);
    setIsFullscreenClicked(false);
  }, [index, onItemClick]);

  const handleEnlargeClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setIsFullscreenClicked(true);
      onEnlargeClick(index);
    },
    [index, onEnlargeClick]
  );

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
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={index < 3}
          className={`object-cover transition-all ease-in-out duration-500 ${
            isActive ? "scale-105" : "scale-100"
          } ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImageLoaded(true)}
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${toBase64(
            shimmer(700, 475)
          )}`}
        />
      </div>

      {/* Menu Popup with Enlarge Button as part of it */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ bottom: "-15rem" }}
            animate={{
              bottom: isFullscreenClicked ? "-15rem" : "0.75rem",
            }}
            exit={{ bottom: "-15rem" }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 200,
              damping: 23,
            }}
            className="absolute inset-x-[0.75rem] bottom-[0.75rem]"
          >
            {/* Preload 100vw modal image while card menu is open */}
            <Image
              src={`/arts/${item.imgUrl}.png`}
              alt=""
              fill
              sizes="100vw"
              priority
              className="pointer-events-none opacity-0 -z-10"
              aria-hidden="true"
            />
            {/* Menu Content */}
            <div className="rounded-xl p-[1rem] flex flex-col gap-[0.5rem] justify-start items-start bg-background/70 backdrop-blur-xl relative">
              <div className="flex flex-col w-full">
                <h3 className="text-foreground leading-[0.9] text-sm font-bold">
                  {item.name}
                </h3>
                <p className="text-xs font-medium text-muted-foreground mt-1">
                  {item.desc}
                </p>
                <div className="flex flex-col mt-6 gap-[0.1rem] text-muted-foreground">
                  <span className="text-[10px] flex items-center gap-1">
                    <RiMapPin2Fill />
                    {item.loc}
                  </span>
                  <span className="text-[10px] flex items-center gap-1">
                    <MdCamera />
                    {item.shotOn}
                  </span>
                  <span className="text-[10px] flex items-center gap-1">
                    <FaCalendar />
                    {formattedDate}
                  </span>
                </div>
              </div>

              {/* Fullscreen Button - Absolutely positioned at bottom right */}
              <motion.button
                onClick={handleEnlargeClick}
                className="absolute bottom-4 right-4 p-1 rounded-lg border border-muted-foreground/40 hover:border-muted-foreground/60 transition-all duration-200 group "
              >
                <MdFullscreen className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-all duration-200" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
