/** What the confetti and the signature effects share. */

/** Where a piece is at one moment. Angles are in degrees. */
export type Pose = {
  x: number;
  y: number;
  rotate?: number;
  /** Width to height ratio of a flipping piece: 1 is face on, 0 is edge on. */
  flip?: number;
  scale?: number;
  opacity?: number;
  done?: boolean;
};

export const TAU = Math.PI * 2;
export const between = (min: number, max: number) =>
  min + Math.random() * (max - min);
export const pick = <T,>(list: T[]) =>
  list[Math.floor(Math.random() * list.length)];
export const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/** The free margin beside the page column, and whether it is wide enough to use. */
export function measureMargin() {
  const column = document
    .querySelector("[data-page-column]")
    ?.getBoundingClientRect();
  const margin = (column?.left ?? 0) - 24;
  return { margin, hasMargins: margin >= 90 };
}

export function place(
  node: HTMLElement | undefined,
  size: number,
  { x, y, rotate = 0, flip = 1, scale = 1, opacity = 1 }: Pose,
) {
  if (!node) return;
  node.style.opacity = `${opacity}`;
  node.style.transform = `translate3d(${x - size / 2}px, ${
    y - size / 2
  }px, 0) rotate(${rotate}deg) scale(${scale}, ${scale * flip})`;
}

/**
 * Calls `draw` every frame with the seconds so far, until it returns false.
 * Time is capped per frame, so it carries on where it was after the tab was in
 * the background. Returns a function that stops it.
 */
export function animate(draw: (t: number) => boolean) {
  let frame = 0;
  let elapsed = 0;
  let last = performance.now();
  const step = (now: number) => {
    elapsed += clamp(now - last, 0, 50) / 1000;
    last = now;
    if (draw(elapsed)) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}
