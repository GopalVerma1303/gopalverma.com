"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { festivals } from "@/data/festivals";
import Banner from "./Banner";
import Confetti from "./Confetti";
import type { FestiveOptions } from "./FestiveClient";
import Signature from "./Signature";

const prefersStillness = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Celebration({
  id,
  banner,
  direction,
  shapes,
  signature,
}: { id: string } & FestiveOptions) {
  const festival = festivals.find((f) => f.id === id);
  const isHome = usePathname() === "/";
  // Each play gets a new number, which remounts the confetti. 0 means none.
  const [play, setPlay] = useState(0);
  // The play whose signature is over, which is when its confetti starts.
  const [signed, setSigned] = useState(0);
  const stop = useCallback(() => setPlay(0), []);
  const startConfetti = useCallback(() => setSigned(play), [play]);

  // Every arrival on the home page starts it; leaving stops it.
  useEffect(() => {
    setPlay((n) => (isHome && !prefersStillness() ? n + 1 : 0));
  }, [isHome]);

  if (!festival) return null;
  const hasMotion = Boolean(festival.atoms) || signature === "on";
  const inSignature = signature === "on" && signed !== play;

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
        onReplay={
          hasMotion
            ? () => !prefersStillness() && setPlay(Date.now())
            : undefined
        }
        onDismiss={dismiss}
      />
      {play > 0 && inSignature && (
        <Signature
          key={`signature-${play}`}
          name={festival.signature}
          tint={festival.tint}
          shapes={shapes}
          onDone={festival.atoms ? startConfetti : stop}
        />
      )}
      {play > 0 && festival.atoms && !inSignature && (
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
