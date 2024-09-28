//@ts-nocheck
"use client";

import { useEffect, useRef } from "react";

export function MdxWrapper({ children }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const elements = containerRef.current.children;
      Array.from(elements).forEach((el, index) => {
        (el as HTMLElement).style.setProperty(
          "--animation-order",
          index.toString(),
        );
      });
    }
  }, [children]);

  return (
    <div ref={containerRef} className="mdx">
      {children}
    </div>
  );
}
