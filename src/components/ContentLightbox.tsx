"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Lightbox from "@/components/Lightbox";
import { cn } from "@/lib/utils";

interface OpenImage {
  src: string;
  alt: string;
  ratio: number;
  /** Notebook plots are drawn for a white page, whatever the site theme. */
  onWhite: boolean;
}

/** Linked images keep following their link instead of opening full screen. */
function findImage(target: EventTarget): HTMLImageElement | null {
  const img = (target as HTMLElement).closest("img");
  return img && !img.closest("a") ? img : null;
}

/**
 * Lets every image inside `children` open full screen. Events are delegated
 * because notebook images arrive as raw HTML, not as React elements.
 */
export default function ContentLightbox({
  children,
}: {
  children: React.ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [image, setImage] = useState<OpenImage | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => setIsOpen(false), []);

  const open = (img: HTMLImageElement) => {
    // Not loaded yet, or broken
    if (!img.naturalWidth || !img.naturalHeight) return;
    setImage({
      src: img.currentSrc || img.src,
      alt: img.alt,
      ratio: img.naturalWidth / img.naturalHeight,
      onWhite: Boolean(img.closest("[data-white-canvas]")),
    });
    setIsOpen(true);
  };

  // Make the images reachable by keyboard
  useEffect(() => {
    contentRef.current?.querySelectorAll("img").forEach((img) => {
      if (!findImage(img)) return;
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-haspopup", "dialog");
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  return (
    <>
      <div
        ref={contentRef}
        className="[&_img]:cursor-zoom-in [&_a_img]:cursor-pointer"
        onClick={(e) => {
          const img = findImage(e.target);
          if (img) open(img);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          const img = findImage(e.target);
          if (!img) return;
          e.preventDefault();
          open(img);
        }}
      >
        {children}
      </div>

      {/* Portaled: the page's entrance animations leave transforms behind, which
          would trap a fixed overlay. Outside the div above, so that clicks on
          the overlay don't bubble back and reopen it. */}
      {image &&
        createPortal(
          <Lightbox
            isOpen={isOpen}
            onClose={close}
            imageKey={image.src}
            label={image.alt}
          >
            <div className="flex h-full w-full items-center justify-center">
              {/* Sized to the image's own shape, so the backing colour behind
                  transparent diagrams and plots stops at its edges. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                style={{
                  aspectRatio: image.ratio,
                  width: `min(100vw, calc(100vh * ${image.ratio}))`,
                }}
                className={cn(
                  "h-auto max-w-none object-contain",
                  image.onWhite ? "bg-white" : "bg-background",
                )}
              />
            </div>
          </Lightbox>,
          document.body,
        )}
    </>
  );
}
