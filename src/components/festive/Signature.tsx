"use client";

import { useEffect, useRef, useState } from "react";
import { Atom, emojiFor, tintVars, type Shapes } from "./atoms";
import { createPen, createScene, type SignatureName } from "./signatures";
import { animate, clamp, measureMargin, place } from "./stage";

/** How strongly the scene shows where it passes behind the text. */
const BEHIND_TEXT = 0.3;
const NO_TINT: string[] = [];

/** Plays one festival's signature scene, once, behind the page content. */
export default function Signature({
  name,
  tint = NO_TINT,
  shapes,
  onDone,
}: {
  name: SignatureName;
  tint?: string[];
  shapes: Shapes;
  onDone: () => void;
}) {
  const [{ scene, w, h, margin, hasMargins }] = useState(() => {
    const { innerWidth: w, innerHeight: h } = window;
    const { margin, hasMargins } = measureMargin();
    const inset = hasMargins ? margin / 2 : w * 0.2;
    const k = clamp(Math.min(hasMargins ? margin / 230 : 0.72, h / 720), 0.6, 1.25);
    const stage = { w, h, margin, left: inset, right: w - inset, k };
    return { scene: createScene(name, stage), w, h, margin, hasMargins };
  });
  const canvas = useRef<HTMLCanvasElement>(null);
  const actors = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!canvas.current || !ctx) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.current.width = w * ratio;
    canvas.current.height = h * ratio;

    return animate((t) => {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const over = t >= scene.duration;
      if (!over) {
        // Read every frame, so switching the theme mid-scene recolours it.
        const ink = getComputedStyle(ctx.canvas).color;
        scene.draw?.(createPen(ctx, ink, tint), t);
      }
      scene.actors?.forEach(({ size, emojiTurn = 0, atom, pose }, i) => {
        const now = pose(t);
        const turn = emojiFor(atom, shapes).length ? emojiTurn : 0;
        place(actors.current?.children[i] as HTMLElement | undefined, size, {
          ...now,
          rotate: (now.rotate ?? 0) + turn,
          opacity: over ? 0 : now.opacity,
        });
      });
      if (over) onDone();
      return !over;
    });
  }, [scene, w, h, tint, shapes, onDone]);

  const dim = `rgba(0,0,0,${BEHIND_TEXT})`;
  const sides = `linear-gradient(90deg, #000 ${margin - 10}px, ${dim} ${margin + 50}px, ${dim} ${
    w - margin - 50
  }px, #000 ${w - margin + 10}px)`;
  const sky = "linear-gradient(transparent 118px, #000 146px)";

  return (
    <div
      aria-hidden="true"
      data-festive-signature={name}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden font-sans text-foreground"
      style={{ maskImage: sky, WebkitMaskImage: sky }}
    >
      <div
        className="absolute inset-0"
        style={
          hasMargins
            ? { maskImage: sides, WebkitMaskImage: sides }
            : { opacity: 0.5 }
        }
      >
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
        <div ref={actors} style={tintVars(tint)}>
          {scene.actors?.map(({ atom, size }, i) => (
            <span
              key={i}
              className="absolute left-0 top-0 opacity-0 will-change-transform"
            >
              <Atom name={atom} emoji={emojiFor(atom, shapes)[0]} size={size} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
