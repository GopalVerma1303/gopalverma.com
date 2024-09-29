"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { TableOfContents } from "@/lib/toc";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import BlurFade from "@/components/magicui/blur-fade";

interface TocClientProps {
  toc: TableOfContents;
  itemIds: string[];
}

export function TableOfContentsClient({ toc, itemIds }: TocClientProps) {
  const activeHeading = useActiveItem(itemIds);
  const mounted = useMounted();
  const [isVisible, setIsVisible] = useState(false);

  if (!mounted) {
    return null;
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => window.innerWidth >= 1280 && setIsVisible(true)}
      onMouseLeave={() => window.innerWidth >= 1280 && setIsVisible(false)}
    >
      <Button
        size="icon"
        className="xl:fixed absolute -mt-10 xl:mt-0 xl:left-[31px] xl:top-20 z-50 border-none bg-transparent hover:bg-transparent transition-all duration-300 ease-in-out xl:mb-0 p-0 flex  justify-start shadow-none xl:w-[300px] xl:h-full items-start rounded-none cursor-default"
        onClick={() => setIsVisible(!isVisible)}
        aria-label="Toggle Table of Contents"
      >
        <BlurFade delay={0} yOffset={0} className="hover:cursor-pointer">
          <HiOutlineMenuAlt1
            className={`-ml-[2.5px] h-[23px] w-[23px] transition-all duration-300 ease-in-out ${
              !isVisible ? "text-foreground/25" : "text-foreground/60"
            }`}
          />
        </BlurFade>
      </Button>
      <AnimatePresence>
        {isVisible && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="xl:fixed xl:left-[18px] xl:top-[100px] z-50 w-full xl:w-64 xl:p-3 rounded-lg bg-transparent backdrop-blur-xl xl:mb-0 overflow-hidden "
            aria-label="Table of Contents"
          >
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="xl:!h-auto"
            >
              <div className="xl:max-h-[calc(100vh-9rem)] xl:pb-4 pb-5 overflow-y-auto ">
                <Tree tree={toc} activeItem={activeHeading} />
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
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
  const router = useRouter();

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.split("#")[1];
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
      router.push(href, { scroll: false });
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
