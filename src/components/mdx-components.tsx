//@ts-nocheck
"use client";

import * as React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useMDXComponent } from "next-contentlayer/hooks";
import { cn } from "@/lib/utils";
import { Callout } from "@/components/callout";
import { MdxCard } from "@/components/mdx-card";
import { MdxWrapper } from "@/components/mdx-wrapper";
import BrandLink from "@/components/BrandLink";
import Timeline from "@/components/Timeline";
import SocialLink from "@/components/SocialLink";
import { SponsorButton, HomeSponsorButtons } from "@/components/SponsorButtons";
import { Check, Copy } from "lucide-react";

const CalCom = dynamic(() =>
  import("@/components/CalCom").then((mod) => mod.CalCom)
);

const createHeaderComponent = (
  tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6",
  baseClassName: string
) => {
  const HeaderComponent = ({
    className,
    ...props
  }: React.HTMLAttributes<HTMLHeadingElement>) => {
    const [isHovered, setIsHovered] = React.useState(false);
    const Tag = tag;
    const id =
      props.id || props.children?.toString().toLowerCase().replace(/\s+/g, "-");

    const handleClick = (e: React.MouseEvent) => {
      e.preventDefault();
      const element = document.getElementById(id as string);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${id}`);
      }
    };

    return (
      <Tag
        id={id}
        className={cn(
          baseClassName,
          className,
          "group relative"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={() => !isHovered && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsHovered(true)}
        onTouchStart={() => setIsHovered(true)}
        {...props}
      >
        {props.children}
        <a
          href={`#${id}`}
          onClick={handleClick}
          className={cn(
            "text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity no-underline ml-2",
            isHovered && "opacity-100"
          )}
          aria-hidden="true"
        >
          #
        </a>
      </Tag>
    );
  };
  return HeaderComponent;
};

const CodeBlock = ({ className, children, ...props }: React.HTMLAttributes<HTMLPreElement>) => {
  const [isCopied, setIsCopied] = React.useState(false);
  const preRef = React.useRef<HTMLPreElement>(null);

  const copyToClipboard = () => {
    if (preRef.current) {
      navigator.clipboard.writeText(preRef.current.textContent || "");
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="relative group mb-4 mt-6">
      <pre
        ref={preRef}
        className={cn(
          "overflow-x-auto rounded-lg border py-4 px-0 dark:bg-[#121212] bg-[#FAFBFB]",
          className
        )}
        {...props}
      >
        {children}
      </pre>
      <button
        onClick={copyToClipboard}
        className="absolute top-5 right-4 transition-opacity p-1 -m-1 dark:bg-[#121212] bg-[#FAFBFB] rounded"
        aria-label="Copy code"
      >
        {isCopied ? (
          <Check className="h-4 w-4 text-muted-foreground/40 hover:text-muted-foreground/80 transition-colors" />
        ) : (
          <Copy className="h-4 w-4 text-muted-foreground/40 hover:text-muted-foreground/80 transition-colors" />
        )}
      </button>
    </div>
  );
};

const components = {
  h1: createHeaderComponent(
    "h1",
    "mt-12 scroll-m-20 text-2xl font-extrabold tracking-tight first:mt-0"
  ),
  h2: createHeaderComponent(
    "h2",
    "mt-10 scroll-m-20 text-xl font-extrabold tracking-tight first:mt-0"
  ),
  h3: createHeaderComponent(
    "h3",
    "mt-8 scroll-m-20 text-lg font-semibold tracking-tight first:mt-0"
  ),
  h4: createHeaderComponent(
    "h4",
    "mt-6 scroll-m-20 text-base font-semibold tracking-tight first:mt-0"
  ),
  h5: createHeaderComponent(
    "h5",
    "mt-4 scroll-m-20 text-sm font-semibold tracking-tight first:mt-0"
  ),
  h6: createHeaderComponent(
    "h6",
    "mt-4 scroll-m-20 text-sm font-medium tracking-tight text-muted-foreground first:mt-0"
  ),
  a: ({ className, ...props }) => (
    <a
      className={cn(
        "border-b no-underline text-foreground pb-[1px] transition-all duration-500 ease-in-out hover:border-current",
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }) => (
    <p
      className={cn(
        "leading-7 text-muted-foreground [&:not(:first-child)]:mt-6",
        className
      )}
      {...props}
    />
  ),
  strong: ({ className, ...props }) => (
    <strong
      className={cn(
        "font-bold text-foreground [&:not(:first-child)]:mt-6",
        className
      )}
      {...props}
    />
  ),
  em: ({ className, ...props }) => (
    <em
      className={cn(
        "text-muted-foreground/70 [&:not(:first-child)]:mt-6",
        className
      )}
      {...props}
    />
  ),
  del: ({ className, ...props }) => (
    <del
      className={cn(
        "text-muted-foreground/40 [&:not(:first-child)]:mt-6",
        className
      )}
      {...props}
    />
  ),
  br: ({ className, ...props }) => (
    <br className={cn(className, "my-6")} {...props} />
  ),
  ul: ({ className, ...props }) => (
    <ul className={cn("my-6 ml-6 list-disc", className)} {...props} />
  ),
  ol: ({ className, ...props }) => (
    <ol className={cn("my-6 ml-6 list-decimal ", className)} {...props} />
  ),
  li: ({ className, ...props }) => (
    <li
      className={cn(
        "text-muted-foreground [&:not(:first-child)]:mt-3",
        className
      )}
      {...props}
    />
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        "mt-6 border-l-4 pl-6 [&>*]:text-muted-foreground/60",
        className
      )}
      {...props}
    />
  ),
  img: ({
    className,
    alt,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // Spans, not figure/figcaption: MDX wraps images in a <p>, which can't contain a <figure>.
    <span className="my-12 block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={cn("mx-auto rounded-md border", className)}
        alt={alt}
        loading="lazy"
        decoding="async"
        {...props}
      />
      {alt && (
        <span
          aria-hidden="true"
          className="mx-auto mt-4 block max-w-prose text-balance text-center text-sm leading-6 text-gray-500"
        >
          {alt}
        </span>
      )}
    </span>
  ),
  hr: ({ ...props }) => (
    <hr className="my-8 h-px w-[50px] mx-auto border-0 bg-border" {...props} />
  ),
  table: ({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full overflow-y-auto">
      <table className={cn("w-full", className)} {...props} />
    </div>
  ),
  tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr
      className={cn("m-0 border-b last:border-none p-0", className)}
      {...props}
    />
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn(
        "px-4 py-2 border-b text-sm text-foreground text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right",
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }) => (
    <td
      className={cn(
        "px-4 py-2 text-left text-sm text-muted-foreground [&[align=center]]:text-center [&[align=right]]:text-right",
        className
      )}
      {...props}
    />
  ),
  pre: CodeBlock,
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code
      className={cn("relative text-foreground rounded text-sm", className)}
      {...props}
    />
  ),
  CalCom,
  Image,
  Callout,
  Card: MdxCard,
  BrandLink,
  Timeline,
  SocialLink,
  SponsorButton,
  HomeSponsorButtons,
};

interface MdxProps {
  code: string;
}

export function Mdx({ code }: MdxProps) {
  const Component = useMDXComponent(code);

  return (
    <MdxWrapper>
      <Component components={components} />
    </MdxWrapper>
  );
}
