"use client";

import { useEffect, useState } from "react";
import type { TableOfContents } from "@/lib/toc";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { HiOutlineMenuAlt1 } from "react-icons/hi";

interface TocClientProps {
  toc: TableOfContents;
  itemIds: string[];
}

export function TableOfContentsClient({ toc, itemIds }: TocClientProps) {
  const activeHeading = useActiveItem(itemIds);
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => window.innerWidth >= 1280 && setIsVisible(true)}
      onMouseLeave={() => window.innerWidth >= 1280 && setIsVisible(false)}
    >
      <Button
        size="icon"
        className="xl:fixed absolute -mt-10 xl:mt-0 xl:left-[31px] xl:top-[calc(6rem+var(--festive-h))] z-50 border-none bg-transparent hover:bg-transparent transition-all duration-300 ease-in-out xl:mb-0 p-0 flex justify-start shadow-none xl:w-[300px] xl:h-full items-start rounded-none cursor-default"
        onClick={() => setIsVisible((prev) => !prev)}
        aria-label="Toggle Table of Contents"
      >
        <HiOutlineMenuAlt1
          className={`-ml-[2.5px] h-[23px] w-[23px] transition-all duration-300 ease-in-out hover:cursor-pointer ${
            !isVisible ? "text-foreground/25" : "text-foreground/60"
          }`}
        />
      </Button>
      <nav
        aria-label="Table of Contents"
        aria-hidden={!isVisible}
        className={cn(
          "xl:fixed xl:left-[18px] xl:top-[calc(116px+var(--festive-h))] z-50 w-full xl:w-64 xl:p-3 rounded-lg bg-transparent backdrop-blur-xl xl:mb-0 overflow-hidden grid xl:block transition-[grid-template-rows,opacity] duration-500 ease-in-out",
          isVisible
            ? "grid-rows-[1fr] opacity-100 pointer-events-auto"
            : "grid-rows-[0fr] opacity-0 pointer-events-none",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="xl:max-h-[calc(100vh-9rem-var(--festive-h))] xl:pb-4 pb-5 overflow-y-auto">
            <Tree tree={toc} activeItem={activeHeading} />
          </div>
        </div>
      </nav>
    </div>
  );
}

function useActiveItem(itemIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: `0% 0% -80% 0%` },
    );

    itemIds?.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      itemIds?.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [itemIds]);

  return activeId;
}

interface TreeProps {
  tree: TableOfContents;
  level?: number;
  activeItem?: string | null;
}

function Tree({ tree, level = 1, activeItem }: TreeProps) {
  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.split("#")[1];
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
      // Update the URL without causing a page refresh
      window.history.pushState(null, "", href);
    }
  };

  return tree?.items?.length && level < 3 ? (
    <ul className={cn("list-none ml-0", { "pl-4": level !== 1 })}>
      {tree.items.map((item, index) => {
        return (
          <li key={index} className={cn("mt-0 pb-[2px]")}>
            <a
              href={item.url}
              className="border-b text-[13px] no-underline text-muted-foreground pb-[0px] transition-all duration-500 ease-in-out hover:border-current"
              onClick={(e) => handleClick(e, item.url)}
            >
              {item.title}
            </a>
            {item.items?.length ? (
              <Tree tree={item} level={level + 1} activeItem={activeItem} />
            ) : null}
          </li>
        );
      })}
    </ul>
  ) : null;
}
