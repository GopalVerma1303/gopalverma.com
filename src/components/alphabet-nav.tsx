"use client";

import { useCallback } from "react";
import { cn } from "@/lib/utils";

interface AlphabetNavProps {
  activeLetters: Set<string>;
}

export function AlphabetNav({ activeLetters }: AlphabetNavProps) {
  const alphabet = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");

  const scrollToLetter = useCallback((letter: string) => {
    const element = document.getElementById(`section-${letter}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <nav className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-0.5 px-2 py-4 text-xs bg-background/80 backdrop-blur-sm rounded-l-lg z-40">
      {alphabet.map((letter) => (
        <button
          key={letter}
          onClick={() => scrollToLetter(letter)}
          className={cn(
            "w-5 h-5 rounded flex items-center justify-center transition-colors hover:bg-muted",
            activeLetters.has(letter)
              ? "text-foreground font-medium cursor-pointer"
              : "text-muted-foreground/30 cursor-default",
          )}
          disabled={!activeLetters.has(letter)}
          aria-label={`Scroll to section ${letter}`}
        >
          {letter}
        </button>
      ))}
    </nav>
  );
}
