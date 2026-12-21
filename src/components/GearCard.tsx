"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface GearItem {
  name: string;
  category: string;
  imgUrl: string;
  link: string;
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

export default function GearCard({
  item,
  priority = false,
}: {
  item: GearItem;
  priority?: boolean;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link href={item.link} target="_blank" rel="noopener noreferrer">
      <Card className="overflow-hidden transition-transform duration-300 ease-in-out">
        <CardContent className="p-0">
          <div className="relative w-full pt-[52.63%]">
            {" "}
            {/* 4:3 aspect ratio */}
            <Image
              src={item.imgUrl}
              alt={item.name}
              fill
              priority={priority}
              // Served as-is: Vercel image optimization quota is exhausted, so
              // new images through /_next/image return 402 and never render.
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={`object-cover rounded-lg transition-opacity duration-300 ease-in-out ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              placeholder="blur"
              blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmer(700, 525))}`}
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center pt-4 pb-2">
          <h3 className="text-md text-center">{item.name}</h3>
          {/* <p className="text-sm text-muted-foreground mt-1">{item.category}</p> */}
        </CardFooter>
      </Card>
    </Link>
  );
}
