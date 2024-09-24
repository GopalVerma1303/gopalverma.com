"use client";

import Link from "next/link";
import { format, parseISO } from "date-fns";
import React, { useState, useRef, useLayoutEffect } from "react";

// @ts-ignore
export default function NoteRow({ page }) {
  const [isHovering, setIsHovering] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const hoverContentRef = useRef<HTMLDivElement>(null);

  const formattedDate = format(parseISO(page.publishedAt), "MMM dd, yyyy");

  useLayoutEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (linkRef.current && hoverContentRef.current) {
        const linkRect = linkRef.current.getBoundingClientRect();
        const hoverRect = hoverContentRef.current.getBoundingClientRect();
        setPosition({
          x: e.clientX - linkRect.left,
          y: e.clientY - linkRect.top - hoverRect.height - 10,
        });
      }
    };

    if (isHovering) {
      document.addEventListener("mousemove", handleMouseMove);
      setTimeout(() => setIsVisible(true), 50);
    } else {
      document.removeEventListener("mousemove", handleMouseMove);
      setIsVisible(false);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isHovering]);

  return (
    <Link
      href={`/diary${page.slug}`}
      ref={linkRef}
      style={{ color: "inherit", textDecoration: "none" }}
      className="group flex flex-col md:flex-row items-start md:items-center gap-[4px] md:gap-[12px] w-full opacity-70 hover:opacity-100 transition-opacity duration-300 ease-in-out my-[20px] relative"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="flex gap-[5px] items-center">
        <p className="text-lg ">{page.title}</p>
      </div>
      <div className="flex gap-[8px] items-center flex-shrink-0">
        <p className="opacity-50 text-sm">{formattedDate}</p>
        <p className="opacity-50 text-sm">&middot;</p>
        <p className="opacity-50 text-sm">{page.duration}</p>
      </div>
      <div className="flex md:flex-row flex-row-reverse gap-[8px] items-center flex-shrink-0">
        <p className="opacity-50 text-sm">
          {/* {page.tags?.sort().join(", ") || ""} */}
          {page.tags?.map((tag: any) => (
            <span key={tag}>
              <span className="text-muted-foreground/60">#</span>
              {}{" "}
            </span>
          )) || ""}
        </p>
      </div>
      {false && page.frontMatter?.description && (
        <div
          ref={hoverContentRef}
          className={`absolute dark:bg-[#111111] bg-[#FFFFFF] border-[#e6e6e6] border dark:border-[#333333] p-2 rounded shadow-md z-10 transition-opacity duration-300 ease-in-out ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            width: "300px",
            transform: "translateX(-50%)",
          }}
        >
          <span className="text-sm opacity-50">
            {page.frontMatter.description}
          </span>
        </div>
      )}
    </Link>
  );
}
