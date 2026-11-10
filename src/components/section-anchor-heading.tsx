"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionAnchorHeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function SectionAnchorHeading({
  className,
  children,
  ...props
}: SectionAnchorHeadingProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  const id =
    props.id || children?.toString().toLowerCase().replace(/\s+/g, "-");

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id as string);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <h2
      id={id}
      className={cn(
        "group text-2xl font-extrabold mb-8 pb-1 relative z-10 tracking-tight mdx gap-2 flex border-b",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={() => !isHovered && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(true)}
      onTouchStart={() => setIsHovered(true)}
      {...props}
    >
      {children}
      <a
        href={`#${id}`}
        onClick={handleClick}
        className={cn(
          "text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity no-underline",
          isHovered && "opacity-100",
        )}
        aria-hidden="true"
      >
        #
      </a>
    </h2>
  );
}
