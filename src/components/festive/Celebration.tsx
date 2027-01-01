"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { festivals } from "@/data/festivals";
import Banner from "./Banner";
import Confetti from "./Confetti";
import type { FestiveOptions } from "./FestiveClient";

export default function Celebration({
  id,
  banner,
  direction,
  shapes,
}: { id: string } & FestiveOptions) {
  const festival = festivals.find((f) => f.id === id);
  const isHome = usePathname() === "/";
  // Each play gets a new number, which remounts the confetti. 0 means none.
  const [play, setPlay] = useState(0);
  const stop = useCallback(() => setPlay(0), []);

  // Every arrival on the home page starts it; leaving stops it.
  useEffect(() => {
    setPlay((n) => (isHome ? n + 1 : 0));
  }, [isHome]);

  if (!festival) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(
        "festive-dismissed",
        `${id}@${new Date().getFullYear()}`,
      );
    } catch {
      // Storage is blocked: it stays hidden until the next load.
    }
    delete document.documentElement.dataset.festive;
  };

  return (
    <>
      <Banner
        festival={festival}
        variant={banner}
        shapes={shapes}
        onReplay={festival.atoms && (() => setPlay(Date.now()))}
        onDismiss={dismiss}
      />
      {play > 0 && festival.atoms && (
        <Confetti
          key={play}
          atoms={festival.atoms}
          tint={festival.tint}
          shapes={shapes}
          direction={
            direction === "auto" ? festival.direction ?? "fall" : direction
          }
          onDone={stop}
        />
      )}
    </>
  );
}
