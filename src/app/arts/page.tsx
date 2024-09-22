//@ts-nocheck
"use client";

import { notFound } from "next/navigation";
import { allArts } from "contentlayer/generated";
import React, { useState, useEffect, useCallback } from "react";
import { Mdx } from "@/components/mdx-components";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import { MdCamera } from "react-icons/md";
import { RiMapPin2Fill } from "react-icons/ri";
import { CalendarIcon } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { FaCalendar } from "react-icons/fa";
import { format, parseISO } from "date-fns";

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  time: Date;
  loc: string;
  gears: string[];
  shotOn: string;
}

interface PostPageProps {
  params: {
    slug: string;
  };
}

async function getPostFromParams(slug: string) {
  const post = allArts.find((post) => post._id === "arts.mdx");
  return post || null;
}

function ArtCard({
  item,
  isActive,
  onClick,
}: {
  item: ArtItem;
  isActive: boolean;
  onClick: () => void;
}) {
  const formattedDate = format(parseISO(item.date), "MMM yyyy");

  return (
    <motion.div
      onClick={onClick}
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
              damping: 20,
            }}
            className="absolute left-1/2 bottom-[0.5rem] transform -translate-x-1/2 rounded-[14px] p-[1rem] w-[95%] flex flex-col gap-[0.5rem] justify-start items-start bg-black bg-opacity-70 backdrop-blur-xl"
          >
            <div className="flex flex-col w-full">
              <h3 className="text-white leading-[0.9] text-md font-bold">
                {item.name}
              </h3>
              <p className="text-sm text-white/70 mt-1">{item.desc}</p>
              <div className="flex flex-col mt-8 gap-1">
                <span className="text-xs text-white/70 flex align-middle items-center gap-1">
                  <RiMapPin2Fill />
                  {item.loc}
                </span>
                <span className="text-xs text-white/70 flex items-center gap-1">
                  <FaCalendar />
                  {formattedDate}
                </span>
                <span className="text-xs text-white/70 flex items-center gap-1">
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

const BLUR_FADE_DELAY = 0.2;

export default function PostPage({ params }: PostPageProps) {
  const [post, setPost] = useState<any>(null);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  useEffect(() => {
    async function fetchPost() {
      const fetchedPost = await getPostFromParams(params.slug);
      if (!fetchedPost) {
        notFound();
      }
      setPost(fetchedPost);
    }
    fetchPost();
  }, [params.slug]);

  const handleItemClick = useCallback((index: number) => {
    setActiveItemIndex((prevIndex) => (prevIndex === index ? null : index));
  }, []);

  const handleOutsideClick = useCallback((e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest(".rounded-none")) {
      setActiveItemIndex(null);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [handleOutsideClick]);

  if (!post) {
    return null; // or a loading spinner
  }

  return (
    <article className="mx-auto h-full min-h-screen">
      <div className="space-y-2 mb-8 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold tracking-tighter">{post.title}</h1>
        {post.description && (
          <p className="text-xl text-muted-foreground text-center">
            {post.description}
          </p>
        )}
      </div>
      <section id="separator">
        <div className="flex justify-center">
          <hr className="my-3 h-0.5 w-[100px] border-t-0 bg-border"></hr>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 mt-12">
        {post.items.map((item: ArtItem, index: number) => (
          <BlurFade key={index} delay={BLUR_FADE_DELAY + index * 0.05}>
            <ArtCard
              item={item}
              isActive={activeItemIndex === index}
              onClick={() => handleItemClick(index)}
            />
          </BlurFade>
        ))}
      </div>
      <div className="mt-12">
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
