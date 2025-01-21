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
        "text-2xl font-extrabold mb-8 pb-1 relative z-10 border-b tracking-tight mdx",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      <a
        href={`#${id}`}
        onClick={handleClick}
        className={cn(
          "absolute -left-5 text-muted-foreground opacity-0 transition-opacity no-underline",
          isHovered && "opacity-100",
        )}
        aria-hidden="true"
      >
        #
      </a>
      {children}
    </h2>
  );
}
