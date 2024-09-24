"use client";

import React, { useCallback } from "react";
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
  gears: string[];
  shotOn: string;
}

interface ArtCardProps {
  item: ArtItem;
  index: number;
  isActive: boolean;
  onItemClick: (index: number) => void;
}

export default function ArtCard({
  item,
  index,
  isActive,
  onItemClick,
}: ArtCardProps) {
  const formattedDate = format(parseISO(item.date), "MMM yyyy");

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
          className={`object-cover transition-transform ease-in-out duration-500 ${
            isActive ? "scale-105" : "scale-100"
          }`}
        />
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ bottom: "-15rem" }}
            animate={{ bottom: "0.55rem" }}
            exit={{ bottom: "-15rem" }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 200,
              damping: 23,
            }}
            className="absolute left-1/2 bottom-[0.5rem] transform -translate-x-1/2 rounded-[14px] p-[1rem] w-[95%] flex flex-col gap-[0.5rem] justify-start items-start bg-background/70 bg-opacity-70 backdrop-blur-xl"
          >
            <div className="flex flex-col w-full">
              <h3 className="text-foreground leading-[0.9] text-md font-bold">
                {item.name}
              </h3>
              <p className="text-sm font-semibold text-muted-foreground mt-1">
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
