"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

interface TocItem {
  id: string;
  level: number;
  text: string;
}

export function TOC({ content }: { content: string }) {
  const [toc, setToc] = useState<TocItem[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const headings = content.match(/(#{1,6})\s+(.+)/g) || [];
    const tocItems = headings.map((heading) => {
      const [, hashes, text] = heading.match(/(#{1,6})\s+(.+)/) || [];
      return {
        id: text.toLowerCase().replace(/[^\w]+/g, "-"),
        level: hashes.length,
        text,
      };
    });
    setToc(tocItems);
  }, [content]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsVisible(false);
      history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <div className="relative hidden xl:block">
      <Button
        variant="outline"
        size="icon"
        className="fixed left-4 top-24 z-50 border-none hover:bg-transparent transition-all duration-300 ease-in-out"
        onClick={() => setIsVisible(!isVisible)}
        aria-label="Toggle Table of Contents"
      >
        <HiOutlineMenuAlt1
          className={`h-[23px] w-[23px] transition-all duration-300 ease-in-out ${
            isVisible ? "text-foreground" : "text-foreground/20"
          }`}
        />
      </Button>
      <AnimatePresence>
        {isVisible && (
          <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="text-foreground/60 fixed left-4 top-36 z-50 w-64 p-4 shadow-lg rounded-lg bg-background/50 backdrop-blur-xl"
            aria-label="Table of Contents"
          >
            <ul className="space-y-2 text-xs">
              {toc.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  style={{ paddingLeft: `${(item.level - 1) * 0.5}rem` }}
                >
                  <a
                    href={`#${item.id}`}
                    className="border-b border-transparent no-underline transition-all duration-300 ease-in-out hover:border-current"
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.text}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
