"use client";

import { useEffect, useRef, useState } from "react";
import type { Direction, Festival } from "@/data/festivals";
import {
  Atom,
  emojiFor,
  feelOf,
  tintVars,
  type AtomName,
  type Feel,
  type Shapes,
} from "./atoms";
import styles from "./Confetti.module.css";

/**
 * Movement follows how light things really travel through air:
 *
 * 1. Air drag. A thrown piece loses speed quickly, then sinks at a steady pace.
 *    Nothing keeps speeding up, and nothing is thrown and dropped at once.
 * 2. Flutter. A piece swings like a pendulum: it tips as it swings out, and sits
 *    a little higher at each end. Tip and swing share one clock.
 * 3. Depth. Bigger pieces look nearer, so they are brighter and move faster.
 * 4. One direction at a time, with one light breeze shared by every piece.
 *
 * Pieces leave by the edge of the screen; only powder fades in the air.
 */

type Atoms = NonNullable<Festival["atoms"]>;
type Layer = keyof Atoms;

/** Where a piece is, `t` seconds after it starts. */
type Pose = {
  x: number;
  y: number;
  rotate?: number;
  /** Width to height ratio of a flipping piece: 1 is face on, 0 is edge on. */
  flip?: number;
  scale?: number;
  opacity?: number;
  done?: boolean;
};

type Piece = {
  atom: AtomName;
  emoji?: string;
  size: number;
  opacity: number;
  tintOffset: number;
  start: number;
  pose: (t: number) => Pose;
};

const LAYERS: Layer[] = ["signature", "supporting", "filler"];
const SIZE: Record<Layer, [number, number]> = {
  signature: [28, 44],
  supporting: [17, 27],
  filler: [5, 9],
};
/** Pieces on each side. */
const COUNT: Record<Layer, number> = { signature: 6, supporting: 8, filler: 14 };

/** Steady speed through still air, in pixels a second. */
const SPEED: Record<Feel, number> = {
  flutter: 92,
  tumble: 112,
  upright: 104,
  puff: 80,
};
/** Seconds over which pieces set off. */
const SPAN = 6;
/** How strongly air slows a throw, per second. */
const DRAG = 2.1;
/** When the side cannons fire, in seconds. */
const SHOTS = [0, 1.6];

const between = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));
const TAU = Math.PI * 2;

/** The swing of one piece around its path. `strength` grows from 0 after a throw. */
function createSwing(feel: Feel, size: number) {
  const phase = between(0, TAU);
  const turn = Math.random() < 0.5 ? -1 : 1;
  const [period, width, tip] = {
    flutter: [between(2.4, 3.6), size * 0.7 + 8, between(20, 32)],
    tumble: [between(1.8, 2.6), 10, 0],
    upright: [between(3.6, 5), 7, 6],
    puff: [between(4, 6), 5, 0],
  }[feel];
  const lean = feel === "flutter" ? between(-30, 30) : 0;
  const spin = feel === "tumble" ? turn * between(50, 120) : 0;
  const flips = between(0.7, 1.2);

  return (t: number, strength = 1) => {
    const angle = phase + (TAU * t) / period;
    const out = Math.sin(angle);
    return {
      dx: width * out * strength,
      dy: -width * 0.3 * out * out * strength,
      rotate: lean - tip * out * strength + spin * t,
      flip: feel === "tumble" ? Math.cos(phase + TAU * flips * t) : 1,
    };
  };
}

function createPieces(
  atoms: Atoms,
  tint: string[],
  direction: Direction,
  shapes: Shapes,
) {
  const { innerWidth: width, innerHeight: height } = window;

  // The free margins beside the column. Too thin on phones and small tablets, so
  // there a lighter set passes behind the text instead.
  const column = document
    .querySelector("[data-page-column]")
    ?.getBoundingClientRect();
  const margin = (column?.left ?? 0) - 24;
  const hasMargins = margin >= 90;
  const reach = hasMargins ? Math.min(margin, 420) : width / 2;
  const pace = clamp(height / 800, 0.85, 1.35);
  const breeze = between(3, 7) * pick([-1, 1]);
  const pieces: Piece[] = [];

  const add = (
    layer: Layer,
    start: number,
    createPose: (feel: Feel, size: number, speed: number) => Piece["pose"],
  ) => {
    const atom = pick(atoms[layer]);
    const feel = feelOf(atom);
    const depth = Math.random();
    const [small, large] = SIZE[layer];
    const size = (small + (large - small) * depth) * (hasMargins ? 1 : 0.75);
    const speed =
      SPEED[feel] * pace * (0.8 + 0.4 * depth) * between(0.94, 1.06);
    // Powder and paper come in any colour. A marigold or a tricolour does not.
    const anyColour =
      layer === "filler" || feel === "puff" || atom === "streamer";
    pieces.push({
      atom,
      emoji: pick(emojiFor(atom, shapes)),
      size,
      opacity: (0.55 + 0.35 * depth) * (hasMargins ? 1 : 0.55),
      tintOffset: anyColour
        ? Math.floor(Math.random() * Math.max(tint.length, 1))
        : 0,
      start,
      pose: createPose(feel, size, speed),
    });
  };

  for (const layer of LAYERS) {
    const count = hasMargins ? COUNT[layer] : Math.ceil(COUNT[layer] / 2);

    if (direction === "wind") {
      // One stream across the page, unseen while it is behind the column.
      for (let i = 0; i < count * 2; i++) {
        // Half set off from the left edge, half are just leaving the column.
        const fromEdge = i % 2 === 0;
        const start = ((i + Math.random()) / (count * 2)) * SPAN;
        add(layer, start, (feel, size, speed) => {
          const swing = createSwing(feel, size);
          const x0 = fromEdge ? -size : width - margin;
          const y0 = height * between(0.28, 0.95);
          const climb = between(4, 16);
          return (t) => {
            const { dx, dy, rotate, flip } = swing(t);
            const x = x0 + speed * 1.35 * t + dx;
            const gap = Math.max(x - margin, 0);
            const behind = Math.min(gap, Math.max(width - margin - x, 0));
            return {
              x,
              y: y0 - climb * t + dy * 2,
              rotate,
              flip,
              opacity: hasMargins ? clamp(1 - behind / 60, 0, 1) : clamp(t, 0, 1),
              done: x > width + size * 2,
            };
          };
        });
      }
      continue;
    }

    for (const side of [1, -1]) {
      const inward = (distance: number) =>
        side === 1 ? distance : width - distance;

      if (direction === "sides") {
        // A paper cannon low on each side: up to just below the navbar, a moment
        // of hanging there, then down.
        const perShot = Math.ceil(count * 0.35);
        for (const shot of SHOTS) {
          for (let i = 0; i < perShot; i++) {
            add(layer, shot + between(0, 0.3), (feel, size, steady) => {
              const swing = createSwing(feel, size);
              const puff = feel === "puff";
              const speed = puff ? steady * 0.3 : steady * 1.3;
              const y0 = height * 0.94;
              const climb = y0 - (150 + height * 0.3 * Math.random() ** 1.5);
              // The throw that peaks at exactly that height against this drag.
              const power =
                climb + (speed / DRAG) * Math.log(1 + (climb * DRAG) / speed);
              const across = between(0.08, 0.88) * reach;
              const life = between(3.2, 4.8);
              return (t) => {
                const spent = 1 - Math.exp(-DRAG * t);
                const { dx, dy, rotate, flip } = swing(t, spent);
                const y =
                  y0 - power * spent + speed * (t - spent / DRAG) + dy;
                return {
                  x: inward(across * spent - size * (1 - spent)) + dx + breeze * t,
                  y,
                  rotate,
                  flip,
                  scale: puff ? 0.4 + 0.9 * spent + 0.12 * t : 1,
                  opacity: puff ? clamp((life - t) / 2, 0, 1) : 1,
                  done: puff ? t > life : t > 1 && y > height + size,
                };
              };
            });
          }
        }
        continue;
      }

      const up = direction === "rise";
      // One lane each, set off in mixed order, so pieces neither clump nor march.
      const lanes = Array.from({ length: count }, (_, i) => i).sort(
        () => Math.random() - 0.5,
      );
      lanes.forEach((lane, i) => {
        // Denser at the start, thinning out: a shower, not a conveyor belt.
        const start = SPAN * Math.pow((i + Math.random() * 0.8) / count, 1.4);
        add(layer, start, (feel, size, speed) => {
          const swing = createSwing(feel, size);
          const x0 = inward(((lane + between(0.2, 0.8)) / count) * reach);
          // Starts at the edge it comes from: the navbar's fade, or the floor.
          const y0 = up ? height + size : 110 - size;
          return (t) => {
            const { dx, dy, rotate, flip } = swing(t);
            const y = y0 + (up ? -speed : speed) * t + dy;
            return {
              x: x0 + dx + breeze * t,
              y,
              rotate,
              flip,
              done: up ? y < 100 : y > height + size,
            };
          };
        });
      });
    }
  }

  return pieces;
}

/** Decorative: sits behind the page content and never takes a click. */
export default function Confetti({
  atoms,
  tint = [],
  direction,
  shapes,
  onDone,
}: {
  atoms: Atoms;
  tint?: string[];
  direction: Direction;
  shapes: Shapes;
  onDone: () => void;
}) {
  const [pieces] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? []
      : createPieces(atoms, tint, direction, shapes),
  );
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    let elapsed = 0;
    let last = performance.now();

    const draw = (now: number) => {
      // Capped, so it carries on where it was after the tab was in the background.
      elapsed += clamp(now - last, 0, 50) / 1000;
      last = now;
      let moving = false;

      pieces.forEach((piece, i) => {
        const node = stage.current?.children[i] as HTMLElement | undefined;
        const t = elapsed - piece.start;
        if (!node) return;
        if (t < 0) {
          moving = true;
          return;
        }
        const pose = piece.pose(t);
        if (pose.done) {
          node.style.opacity = "0";
          return;
        }
        moving = true;
        const { x, y, rotate = 0, flip = 1, scale = 1, opacity = 1 } = pose;
        node.style.opacity = `${piece.opacity * opacity}`;
        node.style.transform = `translate3d(${x - piece.size / 2}px, ${
          y - piece.size / 2
        }px, 0) rotate(${rotate}deg) scale(${scale}, ${scale * flip})`;
      });

      if (moving) frame = requestAnimationFrame(draw);
      else onDone();
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [pieces, onDone]);

  return (
    <div
      ref={stage}
      aria-hidden="true"
      data-festive-confetti={direction}
      className={`${styles.stage} pointer-events-none fixed inset-0 -z-10 overflow-hidden text-foreground`}
    >
      {pieces.map(({ atom, emoji, size, tintOffset }, i) => (
        <span
          key={i}
          className="absolute left-0 top-0 opacity-0 will-change-transform"
          style={tintVars(tint, tintOffset)}
        >
          <Atom name={atom} emoji={emoji} size={size} />
        </span>
      ))}
    </div>
  );
}
