import type { AtomName } from "./atoms";
import { between, clamp, pick, TAU, type Pose } from "./stage";

/**
 * One signature moment for each festival: a single gesture that plays once, and
 * then the confetti falls.
 *
 * To add one, write a function below and add it to `signatures` at the end.
 * `draw` paints lines on a canvas; `actors` are shapes from the atom library, so
 * they follow the `shapes` prop. Times are in seconds.
 */
export type Scene = {
  duration: number;
  actors?: Actor[];
  draw?: (pen: Pen, t: number) => void;
};

export type Actor = {
  atom: AtomName;
  size: number;
  /** Turns the emoji version to point the same way as the line version. */
  emojiTurn?: number;
  pose: (t: number) => Pose;
};

/** The screen. `left` and `right` are the centres of the two free margins. */
export type Stage = {
  w: number;
  h: number;
  margin: number;
  left: number;
  right: number;
  /** Scale: 1 on a laptop, smaller on a phone. */
  k: number;
};

type Point = [x: number, y: number];
type Path = (t: number) => Point;
type Stroke = {
  color?: string;
  width?: number;
  alpha?: number;
  cap?: CanvasLineCap;
};

/** A small drawing kit, in the text colour unless a stroke names another. */
export function createPen(
  ctx: CanvasRenderingContext2D,
  ink: string,
  tint: string[],
) {
  const set = ({ color = ink, width = 1.5, alpha = 0.7, cap = "round" }: Stroke) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.lineCap = cap;
    ctx.lineJoin = "round";
  };
  const trace = (points: Point[]) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  };

  const pen = {
    ctx,
    ink,
    tint: (i: number) => (tint.length ? tint[i % tint.length] : ink),
    line(points: Point[], stroke: Stroke = {}) {
      if (points.length < 2) return;
      set(stroke);
      trace(points);
      ctx.stroke();
    },
    shape(points: Point[], stroke: Stroke = {}) {
      set(stroke);
      trace(points);
      ctx.closePath();
      ctx.fill();
    },
    dot(x: number, y: number, r: number, stroke: Stroke = {}) {
      set(stroke);
      ctx.beginPath();
      ctx.arc(x, y, Math.max(r, 0), 0, TAU);
      ctx.fill();
    },
    /** An ellipse outline. `part` draws only that much of it, from the top. */
    ring(x: number, y: number, r: number, stroke: Stroke = {}, squash = 1, part = 1) {
      set(stroke);
      ctx.beginPath();
      const top = -TAU / 4;
      ctx.ellipse(x, y, Math.max(r, 0), Math.max(r * squash, 0), 0, top, top + TAU * part);
      ctx.stroke();
    },
    /** A pointed petal or leaf from its base, pointing along `angle`. */
    petal(x: number, y: number, length: number, breadth: number, angle: number, stroke: Stroke = {}, fill = 0) {
      set(stroke);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(length * 0.5, -breadth, length, 0);
      ctx.quadraticCurveTo(length * 0.5, breadth, 0, 0);
      ctx.stroke();
      if (fill) {
        ctx.globalAlpha *= fill;
        ctx.fill();
      }
      ctx.restore();
    },
    /** The part of a path drawn so far: `u` goes from 0 to 1. */
    draw(path: Path, u: number, stroke: Stroke = {}, steps = 120) {
      const n = Math.ceil(steps * clamp(u, 0, 1));
      if (n < 1) return;
      pen.line(
        Array.from({ length: n + 1 }, (_, i) => path(Math.min(i / steps, u))),
        stroke,
      );
    },
    /** A tail behind something moving along `path`, thinning out with age. */
    trail(path: Path, t: number, life: number, until: number, stroke: Stroke = {}) {
      const n = 36;
      const { alpha = 0.7, width = 1.5 } = stroke;
      for (let i = 0; i < n; i++) {
        const a = t - life * (1 - i / n);
        const b = t - life * (1 - (i + 1) / n);
        if (a < 0 || b > until) continue;
        const fresh = (i + 1) / n;
        pen.line([path(a), path(b)], {
          ...stroke,
          // Round ends would overlap and show as beads along the trail.
          cap: "butt",
          alpha: alpha * fresh * fresh,
          width: width * (0.4 + 0.6 * fresh),
        });
      }
    },
    text(text: string, x: number, y: number, size: number, stroke: Stroke = {}) {
      set(stroke);
      ctx.font = `500 ${size}px ${getComputedStyle(ctx.canvas).fontFamily}`;
      ctx.fillText(text, x, y);
    },
  };
  return pen;
}
export type Pen = ReturnType<typeof createPen>;

// Timing

/** How far `t` is between two moments, from 0 to 1. */
const span = (t: number, from: number, to: number) =>
  clamp((t - from) / (to - from), 0, 1);
const easeOut = (u: number) => 1 - (1 - u) ** 3;
const easeInOut = (u: number) => u * u * (3 - 2 * u);
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
/** In at the start, out at the end. */
const fade = (t: number, duration: number, into = 0.5, out = 1) =>
  easeInOut(span(t, 0, into)) * (1 - easeInOut(span(t, duration - out, duration)));
/** Grows a little past full size and settles, like something landing. */
const pop = (u: number) =>
  u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(9 * u);

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const heading = (path: Path, t: number) => {
  const [x0, y0] = path(t - 0.02);
  const [x1, y1] = path(t + 0.02);
  return Math.atan2(y1 - y0, x1 - x0);
};
const degrees = (radians: number) => (radians * 360) / TAU;
const turned = (points: Point[], [x, y]: Point, angle: number, size = 1) =>
  points.map(([px, py]): Point => [
    x + size * (px * Math.cos(angle) - py * Math.sin(angle)),
    y + size * (px * Math.sin(angle) + py * Math.cos(angle)),
  ]);

// Shared pieces

/** A firework opening: rays that shoot out, slow down and droop. */
function burst(pen: Pen, [x, y]: Point, age: number, radius: number, rays: number, color: string) {
  if (age < 0 || age > 2) return;
  const out = (a: number) => radius * (1 - Math.exp(-3.4 * Math.max(a, 0)));
  const alpha = 0.85 * (1 - easeInOut(span(age, 0.7, 2)));
  for (const i of range(rays)) {
    const angle = (TAU * i) / rays;
    const reach = i % 2 ? 0.68 : 1;
    const at = (a: number): Point => [
      x + Math.cos(angle) * out(a) * reach,
      y + Math.sin(angle) * out(a) * reach + 16 * a * a,
    ];
    pen.line([at(age - 0.3), at(age)], { color: i % 2 ? pen.ink : color, alpha });
    pen.dot(...at(age), 1.6, { color, alpha });
  }
}

/** A firework shell: climbs with a thin tail, then opens. */
function shell(from: Point, to: Point, start: number, flight: number, radius: number, rays: number, tint: number) {
  const path: Path = (t) => {
    const u = clamp(t / flight, 0, 1);
    const rise = 1 - (1 - u) ** 2;
    return [mix(from[0], to[0], u), mix(from[1], to[1], rise)];
  };
  const draw = (pen: Pen, t: number) => {
    const age = t - start;
    if (age < 0) return;
    const color = pen.tint(tint);
    // Starts just behind the rocket, at its tail.
    pen.trail(path, age - 0.04, 0.5, flight, { color, width: 2.5, alpha: 0.9 });
    burst(pen, to, age - flight, radius, rays, color);
  };
  /** The rocket itself, gone the moment it opens. */
  const rocket = (size: number): Actor => ({
    atom: "rocket",
    size,
    emojiTurn: -45,
    pose: (t) => {
      const age = t - start;
      const flying = age > 0 && age < flight;
      const nose = heading(path, clamp(age, 0.03, flight - 0.03));
      return { ...toPose(path(age)), rotate: degrees(nose) + 90, opacity: flying ? 0.95 : 0 };
    },
  });
  return { draw, rocket };
}

const ripples = (pen: Pen, x: number, y: number, age: number, size: number, color?: string) => {
  for (const i of range(3)) {
    const u = span(age, i * 0.28, i * 0.28 + 2);
    if (u > 0 && u < 1)
      pen.ring(x, y, size * easeOut(u), { color, alpha: 0.6 * (1 - u) }, 0.26);
  }
};

const JET: Point[] = [
  [15, 0], [5, -2], [-5, -10], [-8, -10], [-4, -2], [-10, -2], [-13, -5], [-14, -5],
  [-13, 0], [-14, 5], [-13, 5], [-10, 2], [-4, 2], [-8, 10], [-5, 10], [5, 2],
];

/** Jets crossing from left to right. `leaves` is the one that pulls up and away. */
function flypast(
  { w, h, k }: Stage,
  slots: Point[],
  color: (pen: Pen, i: number) => string,
  { leaves = -1, smoke = 3 }: { leaves?: number; smoke?: number } = {},
): Scene {
  const speed = (w + 260) / 3.6;
  const turn = (w * 0.55) / speed;
  const jets = slots.map(([back, side], i): Path => (t) => {
    const x = -60 - back * k + speed * t;
    const y = h * 0.5 + side * k - h * 0.11 * (t / 3.6);
    if (i !== leaves || t < turn) return [x, y];
    const away = t - turn;
    return [
      x - speed * 0.28 * away * Math.min(away, 1),
      y - h * 0.42 * away * away,
    ];
  });
  return {
    duration: 4.8,
    draw: (pen, t) =>
      jets.forEach((path, i) => {
        pen.trail(path, t, 1.9, 9, { color: color(pen, i), width: smoke * k, alpha: 0.75 });
        pen.shape(turned(JET, path(t), heading(path, t), k), { alpha: 0.9 });
      }),
  };
}

/** Plants that grow along the bottom edge, sway, and sink back. */
function field(
  { w, h, k }: Stage,
  top: (pen: Pen, tip: Point, lean: number, size: number, i: number) => void,
): Scene {
  const count = Math.round(w / (24 * k));
  const stems = range(count).map((i) => ({
    x: ((i + between(0.2, 0.8)) / count) * w,
    height: between(60, 150) * k,
    phase: between(-0.3, 0.3),
  }));
  return {
    duration: 7,
    draw: (pen, t) =>
      stems.forEach(({ x, height, phase }, i) => {
        const start = (x / w) * 1.4;
        const grown =
          easeOut(span(t, start, start + 1.4)) * (1 - easeInOut(span(t, 5.4, 7)));
        if (!grown) return;
        // One breeze that travels across the field.
        const lean = Math.sin(t * 1.7 - x / 170 + phase) * 13 * k * grown;
        const tip: Point = [x + lean, h - height * grown];
        pen.draw(
          (u) => [x + lean * u * u, h - height * grown * u],
          1,
          { color: pen.tint(1), alpha: 0.55, width: 1.3 },
          8,
        );
        top(pen, tip, lean / 40, k * grown, i);
      }),
  };
}

/** Something rising into the sky and resting there. */
const rising = (h: number, t: number, to = 0.36) =>
  mix(h * 1.1, h * to, easeOut(span(t, 0, 2.6)));

// The signatures

const signatures = {
  /** Diwali: a rocket from bottom left to top right, and one in answer. */
  fireworks: ({ w, h, left, right, k }) => {
    const shells = [
      shell([w * 0.02, h], [right, h * 0.36], 0.1, 1.5, 120 * k, 24, 0),
      shell([w * 0.98, h], [left, h * 0.42], 1.5, 1.2, 90 * k, 20, 1),
      shell([w * 0.06, h], [right + 30 * k, h * 0.55], 2.7, 1, 64 * k, 16, 0),
    ];
    return {
      duration: 6,
      actors: [shells[0].rocket(46 * k), shells[1].rocket(36 * k), shells[2].rocket(28 * k)],
      draw: (pen, t) => shells.forEach((fire) => fire.draw(pen, t)),
    };
  },

  /** New Year: the clock reaches twelve, and the sky opens on both sides. */
  midnight: ({ h, left, right, k }) => {
    const clock: Point = [right, h * 0.42];
    const r = 52 * k;
    return {
      duration: 5,
      draw: (pen, t) => {
        const gone = easeOut(span(t, 1.9, 2.5));
        const alpha = 0.75 * easeInOut(span(t, 0, 0.4)) * (1 - gone);
        if (alpha > 0) {
          const size = r * (1 + 0.5 * gone);
          pen.ring(...clock, size, { alpha }, 1, easeInOut(span(t, 0, 0.7)));
          for (const i of range(12)) {
            const a = (TAU * i) / 12;
            const inner = size * (i % 3 ? 0.9 : 0.8);
            pen.line(turned([[inner, 0], [size * 0.96, 0]], clock, a), { alpha });
          }
          const minute = -TAU / 4 - (TAU / 6) * (1 - easeInOut(span(t, 0.4, 1.9)));
          pen.line(turned([[0, 0], [size * 0.68, 0]], clock, minute), { color: pen.tint(0), alpha, width: 2 });
          pen.line(turned([[0, 0], [size * 0.42, 0]], clock, -TAU / 4 + (minute + TAU / 4) / 12), { alpha, width: 2.5 });
        }
        burst(pen, clock, t - 1.95, 125 * k, 24, pen.tint(0));
        burst(pen, [left, h * 0.36], t - 2.4, 105 * k, 22, pen.tint(1));
        burst(pen, [left + 30 * k, h * 0.6], t - 2.95, 62 * k, 16, pen.tint(0));
      },
    };
  },

  /** Republic Day: the flypast, with saffron, white and green smoke. */
  flypast: (stage) =>
    flypast(stage, [[46, -32], [0, 0], [46, 32]], (pen, i) => pen.tint([0, 2, 1][i]), {
      smoke: 7,
    }),

  /** Parakram Diwas: five in a line, one wing behind the next. */
  echelon: (stage) =>
    flypast(stage, range(5).map((i): Point => [i * 42, i * 24 - 48]), (pen, i) => pen.tint(i)),

  /** Kargil: the missing man formation. One pulls up and away. */
  missingMan: (stage) =>
    flypast(stage, [[0, 0], [44, -30], [44, 30], [88, 60]], (pen) => pen.ink, {
      leaves: 1,
      smoke: 2,
    }),

  /** Independence Day: birds set free, spreading as they climb. */
  birds: ({ w, h, k }) => {
    const flock = range(11).map((i) => ({
      start: i * 0.13,
      aim: mix(0.1, 0.72, (i * 0.618) % 1),
      size: between(9, 15) * k,
      beat: between(8.5, 11),
    }));
    return {
      duration: 6,
      draw: (pen, t) =>
        flock.forEach(({ start, aim, size, beat }, i) => {
          const u = (t - start) / 4.4;
          if (u < 0 || u > 1) return;
          const x = mix(-30, w + 40, u);
          const y = mix(h * 0.96, h * aim, easeOut(u)) + Math.sin(t * 1.6 + i) * 10;
          const wing = Math.sin(t * beat) * 0.8;
          const color = [pen.tint(0), pen.ink, pen.tint(1)][i % 3];
          for (const side of [-1, 1])
            pen.draw(
              (v) => [
                x + side * size * 1.3 * v,
                y - size * (Math.sin(v * 2.4) * 0.5 + wing * v * v),
              ],
              1,
              { color, width: 2, alpha: 0.8 },
              8,
            );
        }),
    };
  },

  /** Sankranti: two kites cross strings, and one is cut loose. */
  kites: ({ w, h, left, right, k }) => {
    const size = 58 * k;
    const cut = 2.5;
    const mine: Path = (t) => {
      const u = easeInOut(span(t, 0, 2.6));
      return [
        mix(w * 0.02, right, u) + Math.sin(t * 1.3) * 16,
        mix(h * 0.95, h * 0.36, u) + Math.sin(t * 2.1) * 14 - h * 0.6 * easeInOut(span(t, 5, 6.5)),
      ];
    };
    const rival: Path = (t) => {
      const u = easeInOut(span(t, 0.2, 2.6));
      const loose = Math.max(t - cut, 0);
      return [
        mix(w * 0.98, left, u) + Math.sin(t * 1.5 + 2) * 14 - loose * 26,
        mix(h * 0.9, h * 0.4, u) + Math.cos(t * 1.9) * 12 + loose * loose * 30,
      ];
    };
    const string = (pen: Pen, [x, y]: Point, anchor: number, alpha: number) =>
      pen.draw(
        (u) => [mix(x, anchor, u), mix(y + size * 0.3, h, u) + Math.sin(u * Math.PI) * 46],
        1,
        { alpha, width: 1 },
        30,
      );
    return {
      duration: 6.5,
      actors: [
        { atom: "kite", size, pose: (t) => ({ ...toPose(mine(t)), rotate: 12 + Math.sin(t * 1.7) * 8 }) },
        {
          atom: "paperKite",
          size: size * 0.8,
          pose: (t) => ({
            ...toPose(rival(t)),
            rotate: -12 + Math.sin(t * 2.4) * (t > cut ? 34 : 8),
            opacity: 0.9 * (1 - span(t, 4.8, 6.2)),
          }),
        },
      ],
      draw: (pen, t) => {
        string(pen, mine(t), w * 0.02, 0.5 * (1 - span(t, 5, 6)));
        string(pen, rival(t), w * 0.98, 0.5 * (1 - span(t, cut, cut + 0.25)));
      },
    };
  },

  /** Dussehra: the arrow is drawn, released, and lands in ten sparks. */
  arrow: ({ h, left, right, k }) => {
    const release = 1.1;
    const hit = 1.95;
    const from: Point = [left, h * 0.52];
    const to: Point = [right, h * 0.42];
    const path: Path = (t) => {
      const u = span(t, release, hit);
      return [mix(from[0], to[0], u), mix(from[1], to[1], u) - Math.sin(u * Math.PI) * h * 0.1];
    };
    const r = 62 * k;
    return {
      duration: 4.4,
      draw: (pen, t) => {
        const alpha = 0.8 * easeInOut(span(t, 0, 0.3)) * (1 - span(t, 1.7, 2.6));
        const tilt = -0.25;
        const pull = t < release ? easeInOut(span(t, 0.3, release - 0.1)) : Math.exp(-9 * (t - release)) * Math.cos(50 * (t - release)) * 0.4;
        const arc = range(21).map((i): Point => {
          const a = ((i - 10) / 10) * 1.15;
          return [r * Math.cos(a) - r * 0.4, r * Math.sin(a)];
        });
        pen.line(turned(arc, from, tilt), { color: pen.tint(0), width: 3, alpha });
        pen.line(turned([arc[0], [-r * 0.5 * pull, 0], arc[20]], from, tilt), { alpha, width: 1 });
        if (t < hit) {
          const [x, y] = path(t);
          const angle = t > release ? heading(path, clamp(t, release + 0.03, hit - 0.03)) : tilt;
          const nock = t < release ? -r * 0.5 * pull : 0;
          const shaft = turned([[nock, 0], [nock + r * 1.1, 0]], [x, y], angle);
          pen.line(shaft, { width: 2, alpha: 0.9 * span(t, 0, 0.3) });
          pen.line(turned([[nock + r * 0.95, -6], [nock + r * 1.1, 0], [nock + r * 0.95, 6]], [x, y], angle), { color: pen.tint(1), width: 2, alpha: 0.9 * span(t, 0, 0.3) });
        }
        if (t > release) pen.trail((s) => path(s + release), t - release, 0.35, hit - release, { color: pen.tint(0), alpha: 0.5 });
        burst(pen, to, t - hit, 110 * k, 10, pen.tint(0));
      },
    };
  },

  /** Holi: three throws of colour, from one side and then the other. */
  colours: ({ w, h, left, right, k }) => {
    const throws = [
      { from: 0, to: right, y: 0.4, start: 0.1 },
      { from: w, to: left, y: 0.34, start: 0.9 },
      { from: 0, to: right - 40 * k, y: 0.66, start: 1.7 },
      { from: w, to: left + 30 * k, y: 0.64, start: 2.4 },
    ].map((shot) => ({
      ...shot,
      drops: range(22).map(() => ({ lag: between(0, 0.4), off: between(-16, 16) * k, r: between(1.5, 4.5) * k })),
      blots: range(7).map((i) => ({ a: between(0, TAU), d: i ? between(22, 58) * k : 0, r: i ? between(9, 26) * k : 40 * k })),
    }));
    return {
      duration: 6.4,
      draw: (pen, t) =>
        throws.forEach(({ from, to, y, start, drops, blots }, i) => {
          const color = pen.tint(i);
          const land = start + 0.95;
          for (const { lag, off, r } of drops) {
            const u = (t - start - lag) / 0.95;
            if (u < 0 || u > 1) continue;
            pen.dot(
              mix(from, to, u),
              mix(h * 0.96, h * y, u) - Math.sin(u * Math.PI) * h * 0.16 + off * u,
              r,
              { color, alpha: 0.75 },
            );
          }
          const age = t - land;
          if (age < 0) return;
          const alpha = 0.3 * (1 - easeInOut(span(age, 1.2, 2.8)));
          for (const { a, d, r } of blots) {
            const open = 1 - Math.exp(-5 * age);
            pen.dot(to + Math.cos(a) * d * open, h * y + Math.sin(a) * d * open + 5 * age, r * open, { color, alpha });
          }
        }),
    };
  },

  /** Lohri: embers turning up out of a bonfire. */
  embers: ({ h, left, right, k }) => {
    const size = 74 * k;
    const sparks = range(34).map((i) => ({
      x: i % 2 ? left : right,
      start: between(0.2, 3.4),
      turn: between(2, 3.4) * pick([-1, 1]),
      phase: between(0, TAU),
      r: between(1.2, 2.8),
    }));
    return {
      duration: 6.4,
      actors: [left, right].map((x) => ({
        atom: "bonfire" as const,
        size,
        pose: (t) => ({
          x,
          y: h - size * 0.55,
          scale: pop(t) * (1 + Math.sin(t * 11) * 0.02),
          opacity: 0.9 * fade(t, 6.4, 0.3, 1.2),
        }),
      })),
      draw: (pen, t) =>
        sparks.forEach(({ x, start, turn, phase, r }, i) => {
          const u = (t - start) / 2.6;
          if (u < 0 || u > 1) return;
          const at: Path = (s) => [
            x + Math.cos(phase + turn * s * 2.6) * (10 + 62 * s) * k,
            h - size - h * 0.58 * s,
          ];
          pen.line([at(Math.max(u - 0.03, 0)), at(u)], { color: pen.tint(i), width: r, alpha: 0.9 * (1 - u) });
        }),
    };
  },

  /** Vasant Panchami: a field of mustard comes into flower. */
  mustard: (stage) =>
    field(stage, (pen, [x, y], _lean, size, i) => {
      for (const [dx, dy] of [[0, -5], [-5, 0], [5, 0], [-3, 7], [4, 8]].slice(0, 3 + (i % 3)))
        pen.dot(x + dx * size, y + dy * size, 3 * size, { color: pen.tint(0), alpha: 0.85 });
    }),

  /** Baisakhi: ripe wheat in the wind. */
  wheat: (stage) =>
    field(stage, (pen, [x, y], lean, size) => {
      for (const row of range(4))
        for (const side of [-1, 1])
          pen.petal(x - lean * row * 7, y + row * 7 * size, 11 * size, 4 * size, -TAU / 4 + side * 0.5 + lean, { color: pen.tint(0), alpha: 0.8, width: 1 }, 0.7);
    }),

  /** Shivratri: single drops, and the stillness around them. */
  ripples: ({ h, left, right, k }) => {
    const drops = [
      { x: left, start: 0 },
      { x: right, start: 1.1 },
      { x: left, start: 2.2 },
      { x: right, start: 3.3 },
    ];
    const floor = h * 0.74;
    return {
      duration: 6.6,
      draw: (pen, t) =>
        drops.forEach(({ x, start }) => {
          const age = t - start;
          if (age > 0 && age < 0.8) {
            const y = mix(140, floor, (age / 0.8) ** 2);
            pen.line([[x, y - 14 * k * (age / 0.8)], [x, y]], { color: pen.tint(1), width: 3, alpha: 0.85 });
          }
          ripples(pen, x, floor, age - 0.8, 130 * k, pen.tint(0));
        }),
    };
  },

  /** Hindu New Year: a mango leaf toran is hung across the door. */
  toran: ({ w, k }) => {
    const y0 = 150;
    const swag = w / Math.max(3, Math.round(w / 190));
    const line: Path = (u) => {
      const x = u * w;
      return [x, y0 + Math.sin(((x % swag) / swag) * Math.PI) * 20 * k];
    };
    const count = Math.round(w / (27 * k));
    return {
      duration: 6.6,
      draw: (pen, t) => {
        const hung = easeInOut(span(t, 0, 1.8));
        const alpha = 1 - easeInOut(span(t, 5.4, 6.6));
        pen.draw(line, hung, { alpha: 0.6 * alpha }, 160);
        for (const i of range(count)) {
          const u = (i + 0.5) / count;
          const age = (hung - u) * 1.8;
          if (age <= 0) continue;
          const since = Math.max(t - u * 1.8, 0);
          const swing = Math.exp(-1.1 * since) * Math.cos(since * 6) * 0.7 + Math.sin(t * 1.4 + i * 0.5) * 0.05;
          const [x, y] = line(u);
          if (i % 4 === 3) pen.dot(x, y + 4, 5 * k * Math.min(age * 6, 1), { color: pen.tint(0), alpha: 0.9 * alpha });
          else pen.petal(x, y, 30 * k * Math.min(age * 6, 1), 9 * k, TAU / 4 + swing, { color: pen.tint(1), alpha: 0.85 * alpha }, 0.35);
        }
      },
    };
  },

  /** Ram Navami: floating stones make a bridge, one after another. */
  bridge: ({ w, h, k }) => {
    const gap = 46 * k;
    const stones = range(Math.ceil(w / gap) + 1).map((i) => ({
      x: i * gap,
      wide: between(34, 42) * k,
      tall: between(13, 19) * k,
      tilt: between(-0.08, 0.08),
    }));
    return {
      duration: 6.8,
      draw: (pen, t) => {
        const alpha = 1 - easeInOut(span(t, 5.6, 6.8));
        stones.forEach(({ x, wide, tall, tilt }, i) => {
          const start = (i / stones.length) * 2.8;
          const u = span(t, start, start + 0.5);
          if (!u) return;
          const age = t - start - 0.5;
          const rest = h - 34 * k - Math.sin((x / w) * Math.PI) * 34 * k;
          const bob = age > 0 ? Math.exp(-2.4 * age) * Math.sin(age * 9) * 7 + Math.sin(t * 1.5 + i * 0.6) * 1.5 : 0;
          const y = mix(rest - 170 * k, rest, u * u) + bob;
          const a = wide / 2;
          const b = tall / 2;
          const outline: Point[] = [[-a, 0], [-a * 0.75, -b], [a * 0.7, -b], [a, -b * 0.1], [a * 0.72, b], [-a * 0.7, b], [-a, 0]];
          pen.line(turned(outline, [x, y], tilt), { color: i % 3 ? pen.ink : pen.tint(0), alpha: 0.7 * u * alpha });
          if (age > 0 && age < 1.2) pen.ring(x, rest + b, wide * (0.5 + age * 0.5), { color: pen.tint(1), alpha: 0.4 * (1 - age / 1.2) * alpha, width: 1 }, 0.2);
        });
      },
    };
  },

  /** Hanuman Jayanti: the mountain, carried across the sky. */
  leap: ({ w, h, k }) => {
    const size = 84 * k;
    const path: Path = (t) => {
      const u = t / 3.8;
      return [mix(-size, w + size, u), h * 0.74 - Math.sin(clamp(u, 0, 1) * Math.PI) * h * 0.38];
    };
    return {
      duration: 4.4,
      actors: [
        { atom: "mountain", size, pose: (t) => ({ ...toPose(path(t)), rotate: degrees(heading(path, t)) * 0.45, opacity: 0.95 }) },
      ],
      draw: (pen, t) => {
        for (const i of range(4)) {
          const offset = (i - 1.5) * 18 * k;
          const behind: Path = (s) => {
            const [x, y] = path(s - 0.17 - (i % 2) * 0.06);
            return [x, y + offset];
          };
          pen.trail(behind, t, 0.5 + (i % 2) * 0.25, 9, { color: pen.tint(i), alpha: 0.6 });
        }
      },
    };
  },

  /** Rath Yatra: the chariot, drawn along on its rope. */
  chariot: ({ w, h, k }) => {
    const size = 104 * k;
    const x = (t: number) => mix(-size, w + size * 1.6, easeInOut(span(t, 0, 6.6)) * 0.35 + (t / 6.6) * 0.65);
    const ground = h - 16;
    return {
      duration: 6.6,
      actors: [
        {
          atom: "chariot",
          size,
          pose: (t) => ({ x: x(t), y: ground - size * 0.47 - Math.abs(Math.sin(t * 5)) * 2, rotate: Math.sin(t * 2.5) * 1.2, opacity: 0.95 }),
        },
      ],
      draw: (pen, t) => {
        const alpha = fade(t, 6.6, 0.6, 0.8);
        pen.draw((u) => [u * w, ground], easeOut(span(t, 0, 1.2)), { alpha: 0.35 * alpha, width: 1 }, 2);
        const front = x(t) + size * 0.4;
        for (const side of [0, 1])
          pen.draw(
            (u) => [front + u * 190 * k, ground - 22 * k - side * 7 + Math.sin(u * Math.PI) * 9 - u * 10 + Math.sin(t * 5 + u * 6) * 1.5],
            1,
            { color: pen.tint(1), alpha: 0.75 },
            20,
          );
      },
    };
  },

  /** Guru Purnima: the full moon, and the light it gives. */
  fullMoon: ({ w, h, right, k }) => {
    const r = 54 * k;
    const stars = range(12).map((i) => ({ x: ((i * 0.618) % 1) * w, y: h * between(0.26, 0.7), start: between(1, 3) }));
    return {
      duration: 6.6,
      draw: (pen, t) => {
        const alpha = fade(t, 6.6, 0.8, 1.4);
        const y = rising(h, t, 0.4);
        pen.dot(right, y, r, { color: pen.tint(0), alpha: 0.28 * alpha });
        pen.ring(right, y, r, { color: pen.tint(0), alpha: 0.9 * alpha });
        for (const i of range(3)) {
          const u = ((t * 0.32 + i / 3) % 1);
          pen.ring(right, y, r * (1 + u * 1.1), { color: pen.tint(1), alpha: 0.35 * (1 - u) * alpha, width: 1 });
        }
        for (const [dx, dy, s] of [[-0.3, -0.25, 0.2], [0.25, 0.1, 0.28], [-0.15, 0.4, 0.13]])
          pen.ring(right + dx * r, y + dy * r, r * s, { color: pen.tint(0), alpha: 0.4 * alpha, width: 1 });
        for (const star of stars)
          pen.dot(star.x, star.y, 1.7, { alpha: alpha * 0.8 * span(t, star.start, star.start + 0.5) * (0.7 + 0.3 * Math.sin(t * 3 + star.x)) });
      },
    };
  },

  /** Raksha Bandhan: the thread crosses over and ties itself on. */
  rakhi: ({ w, h, right, k }) => {
    const r = 46 * k;
    const y0 = h * 0.45;
    const path: Path = (u) => {
      const wave = (x: number) => y0 - r + Math.sin(x / 105) * 20 * Math.min(1, (right - x) / 200);
      if (u < 0.72) {
        const x = mix(-20, right, u / 0.72);
        return [x, wave(x)];
      }
      const a = -TAU / 4 + TAU * ((u - 0.72) / 0.28);
      return [right + Math.cos(a) * r, y0 + Math.sin(a) * r * 0.62 - r * 0.38];
    };
    const along = (t: number) => easeInOut(span(t, 0, 3));
    return {
      duration: 6.2,
      actors: [
        {
          atom: "rakhi",
          size: 52 * k,
          pose: (t) => ({ ...toPose(path(along(t))), rotate: 360 * along(t), scale: 1 + 0.25 * Math.sin(Math.PI * span(t, 3, 3.5)), opacity: 0.95 * fade(t, 6.2, 0.2, 1) }),
        },
      ],
      draw: (pen, t) => {
        const alpha = 1 - easeInOut(span(t, 5.2, 6.2));
        const u = along(t);
        pen.draw(path, u, { color: pen.tint(0), width: 2.4, alpha: 0.75 * alpha }, 200);
        pen.draw((v) => { const [x, y] = path(v); return [x, y + 4 + Math.sin(v * 50) * 2]; }, u, { color: pen.tint(1), width: 1.2, alpha: 0.75 * alpha }, 200);
      },
    };
  },

  /** Janmashtami: dahi handi. The pot swings on its rope, and breaks. */
  matki: ({ w, h, right, k }) => {
    const size = 72 * k;
    const broken = 2.3;
    const length = h * 0.22;
    const hook = 150;
    const angle = (t: number) => Math.sin(t * 3.1) * 0.32 * Math.min(1, t) * (1 + t * 0.12);
    const pot: Path = (t) => [right + Math.sin(angle(t)) * length, hook + 14 * k + Math.cos(angle(t)) * length];
    const at = pot(broken);
    const drops = range(26).map(() => ({ vx: between(-130, 130) * k, vy: between(-190, 30) * k, r: between(2, 5) * k }));
    const shards = range(7).map((i) => ({ vx: mix(-150, 150, i / 6) * k, vy: between(-150, -40) * k, spin: between(-6, 6) }));
    return {
      duration: 4.8,
      actors: [
        {
          atom: "matki",
          size,
          pose: (t) => {
            const [x, y] = pot(t);
            return { x, y: y + size * 0.4, rotate: degrees(-angle(t)), opacity: t < broken ? 0.95 * span(t, 0, 0.4) : 0 };
          },
        },
      ],
      draw: (pen, t) => {
        const alpha = easeInOut(span(t, 0, 0.4)) * (1 - span(t, 3.4, 4.6));
        pen.draw((u) => [u * w, hook + Math.sin(u * Math.PI) * 14 * k], easeOut(span(t, 0, 0.8)), { alpha: 0.5 * alpha }, 40);
        if (t < broken) {
          pen.line([[right, hook + 8 * k], pot(t)], { alpha: 0.7 * alpha });
          return;
        }
        const age = t - broken;
        const fall = (vx: number, vy: number): Point => [at[0] + vx * age, at[1] + size * 0.4 + vy * age + 330 * k * age * age];
        for (const { vx, vy, r } of drops) pen.dot(...fall(vx, vy), r, { alpha: 0.7 * (1 - span(age, 1, 2)) });
        for (const { vx, vy, spin } of shards)
          pen.line(turned([[-9, 4], [0, -6], [10, 3]], fall(vx, vy), spin * age, k), { color: pen.tint(1), width: 2, alpha: 0.9 * (1 - span(age, 1, 2)) });
      },
    };
  },

  /** Ganesh Chaturthi: modaks hop across, one behind the other. */
  hop: ({ w, h, k }) => {
    const size = 50 * k;
    const stride = 150 * k;
    const beat = 0.52;
    const ground = h - size * 0.5 - 10;
    const hopper = (lag: number, scale: number): Actor => ({
      atom: "modak",
      size: size * scale,
      pose: (t) => {
        const s = (t - lag) / beat;
        const u = s - Math.floor(s);
        const up = 4 * u * (1 - u);
        const squash = 1 - 0.16 * Math.max(0, 1 - up * 5);
        return {
          x: -size + s * stride,
          y: ground - up * 88 * k * scale + size * (1 - scale) * 0.5 + (1 - squash) * size * 0.5,
          rotate: mix(-7, 7, u),
          flip: squash,
          opacity: s < 0 ? 0 : 0.95,
        };
      },
    });
    return {
      duration: ((w + size * 2) / stride) * beat + 1,
      actors: [hopper(0, 1), hopper(0.45, 0.8), hopper(0.85, 0.64)],
      draw: (pen, t) => {
        for (const i of range(Math.ceil(w / stride) + 1)) {
          const age = t - i * beat;
          if (age > 0 && age < 0.7)
            pen.ring(-size + i * stride, h - 9, (8 + age * 34) * k, { color: pen.tint(0), alpha: 0.5 * (1 - age / 0.7), width: 1 }, 0.22);
        }
      },
    };
  },

  /** Navratri: the garba circle. Nine lamps inside, dandiya meeting outside. */
  garba: ({ h, left, right, k }) => ({
    duration: 6.8,
    draw: (pen, t) => {
      const alpha = fade(t, 6.8, 0.6, 1.2);
      for (const [x, way] of [[left, 1], [right, -1]]) {
        const y = h * 0.52;
        const open = easeOut(span(t, 0, 1.4));
        const inner = 44 * k * open;
        const outer = 92 * k * open;
        pen.ring(x, y, inner, { alpha: 0.2 * alpha, width: 1 });
        pen.dot(x, y, 4 * k, { color: pen.tint(1), alpha: 0.9 * alpha });
        for (const i of range(9)) {
          const a = (TAU * i) / 9 + way * t * 0.7;
          pen.dot(x + Math.cos(a) * inner, y + Math.sin(a) * inner, 3.2 * k, { color: pen.tint(1), alpha: 0.85 * alpha });
          const b = (TAU * i) / 9 - way * t * 0.55;
          const at: Point = [x + Math.cos(b) * outer, y + Math.sin(b) * outer];
          // Sticks open and close together, on the beat.
          const meet = 0.35 + 0.4 * Math.abs(Math.sin(t * 3.4));
          for (const side of [-1, 1])
            pen.line(turned([[-13, 0], [13, 0]], at, b + side * meet, k), { color: side > 0 ? pen.tint(0) : pen.ink, width: 2.2, alpha: 0.85 * alpha });
        }
      }
    },
  }),

  /** Youth Day: the sun comes up. */
  sunrise: ({ w, h, right, k }) => ({
    duration: 6.4,
    draw: (pen, t) => {
      const alpha = fade(t, 6.4, 0.5, 1.2);
      const horizon = h - 46 * k;
      const r = 66 * k;
      const y = mix(horizon + r * 1.3, horizon - r * 0.75, easeOut(span(t, 0.2, 2.6)));
      const { ctx } = pen;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, horizon);
      ctx.clip();
      pen.dot(right, y, r, { color: pen.tint(0), alpha: 0.3 * alpha });
      pen.ring(right, y, r, { color: pen.tint(0), alpha: 0.9 * alpha });
      for (const i of range(24)) {
        const grow = easeOut(span(t, 1 + (i % 2) * 0.3, 2.8));
        pen.line(
          turned([[r * 1.2, 0], [r * (1.2 + (i % 2 ? 0.3 : 0.6) * grow), 0]], [right, y], (TAU * i) / 24 + t * 0.05),
          { color: pen.tint(i % 2), alpha: 0.8 * alpha * grow },
        );
      }
      ctx.restore();
      pen.draw((u) => [u * w, horizon], easeInOut(span(t, 0, 1.4)), { alpha: 0.5 * alpha }, 2);
    },
  }),

  /** Chhath Puja: the low sun over the river, and lamps set afloat. */
  river: ({ w, h, right, k }) => {
    const water = h - 84 * k;
    const r = 58 * k;
    return {
      duration: 7,
      actors: range(3).map((i) => ({
        atom: "diya" as const,
        size: (34 - i * 4) * k,
        pose: (t) => ({
          x: w * (0.04 + i * 0.07) + t * (30 - i * 5) * k,
          y: water + (26 + i * 16) * k + Math.sin(t * 1.8 + i * 2) * 3,
          rotate: Math.sin(t * 1.5 + i) * 4,
          opacity: 0.95 * fade(t - i * 0.3, 6.4, 0.8, 1),
        }),
      })),
      draw: (pen, t) => {
        const alpha = fade(t, 7, 0.8, 1.2);
        const y = mix(water - r * 1.7, water - r * 0.15, easeInOut(span(t, 0, 5)));
        const { ctx } = pen;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, water);
        ctx.clip();
        pen.dot(right, y, r, { color: pen.tint(0), alpha: 0.35 * alpha });
        pen.ring(right, y, r, { color: pen.tint(0), alpha: 0.9 * alpha });
        ctx.restore();
        pen.draw((u) => [u * w, water], easeInOut(span(t, 0, 1.3)), { alpha: 0.45 * alpha, width: 1 }, 2);
        // The sun's path on the water.
        for (const i of range(6)) {
          const half = (r * (1 - i * 0.12) * (0.75 + 0.25 * Math.sin(t * 2.2 + i * 1.3)));
          const row = water + (10 + i * 12) * k;
          pen.line([[right - half, row], [right + half, row]], { color: pen.tint(1), alpha: (0.75 - i * 0.1) * alpha * span(t, 0.5 + i * 0.15, 1.5 + i * 0.15) });
        }
      },
    };
  },

  /** Mahavir Jayanti: a butterfly crosses, harming nothing. */
  butterfly: ({ w, h, k }) => {
    const path: Path = (t) => [
      mix(-40, w + 40, t / 5.6),
      h * 0.5 + Math.sin(t * 1.5) * h * 0.11 + Math.sin(t * 4.1) * 12,
    ];
    return {
      duration: 5.8,
      draw: (pen, t) => {
        const at = path(t);
        const lean = heading(path, t) * 0.5 - 0.2;
        const open = 0.3 + 0.7 * Math.abs(Math.sin(t * 7));
        for (const i of range(7)) {
          const s = t - 0.25 - i * 0.16;
          if (s > 0) pen.dot(...path(s), 1.3, { color: pen.tint(1), alpha: 0.6 * (1 - i / 7) });
        }
        // Seen from above: wings fold towards the body as they beat.
        for (const side of [-1, 1]) {
          pen.petal(...at, 27 * k, 13 * k, lean - TAU / 4 + side * (0.28 + open * 0.75), { color: pen.tint(0), alpha: 0.9 }, 0.35);
          pen.petal(...at, 18 * k, 9 * k, lean + TAU / 4 - side * (0.3 + open * 0.7), { color: pen.tint(1), alpha: 0.9 }, 0.35);
        }
        pen.line(turned([[0, -9], [0, 9]], at, lean, k), { width: 2.4, alpha: 0.9 });
      },
    };
  },

  /** Buddha Purnima: a lotus opens on still water. */
  lotus: ({ h, left, right, k }) => ({
    duration: 7,
    draw: (pen, t) => {
      const alpha = fade(t, 7, 0.8, 1.3);
      [left, right].forEach((x, n) => {
        const age = t - n * 0.5;
        const y = h * 0.66;
        const open = easeInOut(span(age, 0.3, 3));
        for (const i of range(3)) {
          const u = (age * 0.22 + i / 3) % 1;
          if (age > 0) pen.ring(x, y + 4, (30 + 120 * u) * k, { alpha: 0.35 * (1 - u) * alpha, width: 1 }, 0.2);
        }
        // Back petals first, so the front ones sit over them.
        for (const [count, length, spread, fill] of [[7, 78, 1.3, 0.12], [5, 64, 0.85, 0.2], [3, 50, 0.4, 0.3]])
          for (const i of range(count)) {
            const side = (i / (count - 1)) * 2 - 1;
            pen.petal(x, y, length * k * (0.55 + 0.45 * open), 17 * k * (0.5 + 0.5 * open), -TAU / 4 + side * spread * (0.12 + 0.88 * open), { color: pen.tint(0), alpha: 0.85 * alpha * span(age, 0, 0.8), width: 1.3 }, fill);
          }
        pen.dot(x, y - 26 * k * open, 3 * k, { color: pen.tint(1), alpha: alpha * open });
      });
    },
  }),

  /** Onam: the pookalam is laid, ring by ring. */
  pookalam: ({ h, left, right, k }) => ({
    duration: 7,
    draw: (pen, t) => {
      const alpha = 1 - easeInOut(span(t, 5.7, 7));
      [left, right].forEach((x, n) => {
        const y = h * 0.52;
        const age = t - n * 0.35;
        const spin = age * 0.07 * (n ? -1 : 1);
        pen.dot(x, y, 7 * k * pop(age), { color: pen.tint(0), alpha: 0.9 * alpha });
        [[8, 10, 22], [12, 34, 22], [18, 58, 24], [26, 84, 22]].forEach(([count, from, length], ring) => {
          const start = 0.3 + ring * 0.55;
          for (const i of range(count)) {
            const u = easeOut(span(age, start + (i / count) * 0.6, start + (i / count) * 0.6 + 0.45));
            if (!u) continue;
            const a = (TAU * i) / count + spin * (ring % 2 ? -1 : 1);
            pen.petal(x + Math.cos(a) * from * k, y + Math.sin(a) * from * k, length * k * u, 7 * k * u, a, { color: ring % 2 ? pen.tint(1) : pen.tint(0), alpha: 0.85 * alpha, width: 1.2 }, 0.3);
          }
        });
        pen.ring(x, y, 112 * k, { alpha: 0.4 * alpha, width: 1 }, 1, easeInOut(span(age, 2.3, 3.6)));
      });
    },
  }),

  /** Gurpurab: one flame goes down the row, and every lamp is lit. */
  lamps: ({ w, h, k }) => {
    const count = Math.max(4, Math.round(w / (112 * k)));
    const size = 44 * k;
    const x = (i: number) => ((i + 0.5) / count) * w;
    const y = h - size * 0.7;
    const step = 2.9 / count;
    return {
      duration: 6.8,
      actors: range(count).map((i) => ({
        atom: "diya" as const,
        size,
        pose: (t) => {
          const lit = span(t, 0.3 + i * step, 0.3 + i * step + 0.3);
          return { x: x(i), y, scale: 1 + 0.18 * Math.sin(lit * Math.PI), opacity: (0.15 + 0.8 * easeOut(lit)) * fade(t, 6.8, 0.4, 1.2) };
        },
      })),
      draw: (pen, t) => {
        const light: Path = (s) => {
          const at = clamp((s - 0.3) / step, 0, count - 1);
          const u = at - Math.floor(at);
          return [mix(x(Math.floor(at)), x(Math.min(Math.floor(at) + 1, count - 1)), u), y - size * 0.45 - Math.sin(u * Math.PI) * 34 * k];
        };
        const end = 0.3 + (count - 1) * step;
        pen.trail(light, t, 0.3, end, { color: pen.tint(0), width: 3, alpha: 0.9 });
        if (t < end) pen.dot(...light(t), 3, { color: pen.tint(0), alpha: 0.95 });
        for (const i of range(count)) {
          const age = t - 0.3 - i * step;
          if (age > 0 && age < 1.1) pen.ring(x(i), y - size * 0.3, (10 + 34 * easeOut(age / 1.1)) * k, { color: pen.tint(0), alpha: 0.45 * (1 - age / 1.1), width: 1 });
        }
      },
    };
  },

  /** Eid: the new moon is sighted, and the stars come out around it. */
  newMoon: ({ w, h, left, right, k }) => {
    const r = 50 * k;
    const stars = range(14).map((i) => ({ x: ((i * 0.618 + 0.1) % 1) * w, y: h * between(0.25, 0.72), size: between(3, 6) * k, start: 1.4 + i * 0.14 }));
    const lamps: [x: number, drop: number][] = [[left - 46 * k, h * 0.17], [left + 40 * k, h * 0.27]];
    const swing = (t: number, i: number) => Math.sin(t * 1.7 + i * 1.4) * 0.09;
    const down = (t: number) => easeOut(span(t, 0.2, 1.8)) * (1 - easeInOut(span(t, 5.8, 6.8)));
    return {
      duration: 6.8,
      actors: lamps.map(([x, drop], i) => ({
        atom: "lantern" as const,
        size: 46 * k,
        pose: (t) => ({
          x: x + Math.sin(swing(t, i)) * drop,
          y: 130 + drop * down(t) + 20 * k,
          rotate: degrees(-swing(t, i)),
          opacity: 0.95 * down(t),
        }),
      })),
      draw: (pen, t) => {
        const alpha = fade(t, 6.8, 0.8, 1.2);
        lamps.forEach(([x, drop], i) => pen.line([[x, 120], [x + Math.sin(swing(t, i)) * drop, 130 + drop * down(t)]], { alpha: 0.5 * down(t), width: 1 }));
        const y = rising(h, t, 0.4);
        const { ctx } = pen;
        const moon = () => {
          ctx.beginPath();
          ctx.arc(right, y, r, 0.75, TAU - 1.1);
          const end: Point = [right + r * Math.cos(-1.1), y + r * Math.sin(-1.1)];
          const start: Point = [right + r * Math.cos(0.75), y + r * Math.sin(0.75)];
          const inner: Point = [right + r * 0.42, y - r * 0.12];
          const from = Math.atan2(end[1] - inner[1], end[0] - inner[0]);
          const to = Math.atan2(start[1] - inner[1], start[0] - inner[0]);
          ctx.arc(...inner, Math.hypot(end[0] - inner[0], end[1] - inner[1]), from, to, true);
          ctx.closePath();
        };
        // Sets the colour, then draws the crescent with it.
        pen.dot(-99, -99, 0, { color: pen.tint(1), alpha: 0.3 * alpha });
        moon();
        ctx.fill();
        ctx.globalAlpha = 0.9 * alpha;
        ctx.stroke();
        for (const star of stars) {
          const u = pop(t - star.start);
          const glow = alpha * (0.65 + 0.25 * Math.sin(t * 2.6 + star.x));
          for (const a of [0, TAU / 4]) pen.line(turned([[-star.size * u, 0], [star.size * u, 0]], [star.x, star.y], a), { color: pen.tint(star.x > w / 2 ? 1 : 0), alpha: u ? glow : 0 });
        }
      },
    };
  },

  /** Science Day: the Raman effect. One beam goes in, and scatters into colours. */
  raman: ({ h, right, margin, k }) => {
    const at: Point = [right - Math.max(margin, 120) * 0.22, h * 0.48];
    const colours = ["#8f7fc9", "#5f86c9", "#4fa39a", "#8fae5a", "#cfa03f", "#cc6f5a"];
    return {
      duration: 5.6,
      actors: [{ atom: "flask", size: 64 * k, pose: (t) => ({ x: at[0], y: at[1] - 8 * k, scale: 1 + 0.08 * Math.sin(Math.PI * span(t, 1.1, 1.5)), opacity: 0.95 * fade(t, 5.6, 0.4, 1) })}],
      draw: (pen, t) => {
        const alpha = 1 - easeInOut(span(t, 4.4, 5.6));
        pen.draw((u) => [mix(0, at[0] - 20 * k, u), at[1]], easeInOut(span(t, 0.2, 1.2)), { width: 2.4, alpha: 0.75 * alpha }, 2);
        colours.forEach((color, i) => {
          const a = mix(-0.85, 0.85, i / 5);
          const u = easeOut(span(t, 1.15 + i * 0.05, 2.2 + i * 0.05));
          if (!u) return;
          const shimmer = (s: number) => Math.sin(s * 26 - t * 9) * 3.5 * s;
          pen.draw(
            (s) => turned([[24 * k + s * u * 330 * k, shimmer(s)]], at, a)[0],
            1,
            { color, width: 2, alpha: 0.85 * alpha },
            46,
          );
        });
      },
    };
  },

  /** Space Day: a rocket leaves for the moon and goes into orbit. */
  moonshot: ({ w, h, right, k }) => {
    const moon: Point = [right, h * 0.42];
    const r = 40 * k;
    const orbit = r * 2;
    const arrive = 2.7;
    const path: Path = (t) => {
      if (t < arrive) {
        // Meets the orbit at its left, already travelling upwards.
        const u = clamp(easeInOut(clamp(t / arrive, -1, 1)) * 0.5 + (t / arrive) * 0.5, -0.1, 1);
        const a: Point = [-30, h * 0.98];
        const b: Point = [moon[0] - orbit, h * 1.02];
        const c: Point = [moon[0] - orbit, moon[1]];
        return [0, 1].map((n) => (1 - u) ** 2 * a[n] + 2 * u * (1 - u) * b[n] + u * u * c[n]) as Point;
      }
      const a = Math.PI + (t - arrive) * 2.5;
      return [moon[0] + Math.cos(a) * orbit, moon[1] + Math.sin(a) * orbit];
    };
    return {
      duration: 6.6,
      actors: [
        {
          atom: "rocket",
          size: 40 * k,
          emojiTurn: -45,
          pose: (t) => ({ ...toPose(path(t)), rotate: degrees(heading(path, t)) + 90, opacity: 0.95 * (1 - span(t, 5.6, 6.4)) }),
        },
      ],
      draw: (pen, t) => {
        const alpha = fade(t, 6.6, 0.8, 1);
        pen.dot(...moon, r, { color: pen.tint(1), alpha: 0.2 * alpha });
        pen.ring(...moon, r, { alpha: 0.75 * alpha });
        for (const [dx, dy, s] of [[-0.3, -0.3, 0.2], [0.32, 0.05, 0.27], [-0.2, 0.42, 0.14]])
          pen.ring(moon[0] + dx * r, moon[1] + dy * r, r * s, { alpha: 0.45 * alpha, width: 1 });
        for (const i of range(26)) {
          const s = Math.floor(t / 0.07) * 0.07 - 0.14 - i * 0.07;
          if (s > 0) pen.dot(...path(s), 1.5, { color: pen.tint(0), alpha: 0.85 * (1 - i / 26) * alpha });
        }
      },
    };
  },

  /** Teachers' Day: a pencil practises its loops. */
  scribble: ({ w, h, k }) => {
    const size = 46 * k;
    const r = 24 * k;
    const loops = Math.max(4, Math.round(w / (88 * k)));
    const path: Path = (u) => {
      const a = u * loops * TAU;
      return [mix(-30, w + 40, u) + Math.sin(a) * r * 1.15, h * 0.55 - Math.cos(a) * r - Math.sin(u * 5) * 24];
    };
    const u = (t: number) => span(t, 0, 4.6);
    return {
      duration: 6.2,
      actors: [
        {
          atom: "pencil",
          size,
          emojiTurn: 90,
          pose: (t) => {
            const [x, y] = path(u(t));
            return { x: x + size * 0.375, y: y - size * 0.375, rotate: Math.sin(t * 9) * 3, opacity: t > 4.6 ? 0 : 0.95 };
          },
        },
      ],
      draw: (pen, t) => pen.draw(path, u(t), { color: pen.tint(0), width: 2, alpha: 0.75 * (1 - easeInOut(span(t, 4.8, 6.2))) }, 520),
    };
  },

  /** Hindi Diwas: the headline is drawn, and the letters hang from it. */
  letters: ({ w, k }) => {
    const y = 148;
    const size = 38 * k;
    const all = Array.from("अआइईउऊएओकखगचजटडतदनपबमरलवसह");
    const count = Math.min(all.length, Math.round(w / (62 * k)));
    return {
      duration: 6.6,
      draw: (pen, t) => {
        const drawn = easeInOut(span(t, 0, 2.2));
        const alpha = 1 - easeInOut(span(t, 5.3, 6.6));
        pen.draw((u) => [u * w, y], drawn, { color: pen.tint(0), width: 2.6, alpha: 0.85 * alpha }, 2);
        const { ctx } = pen;
        ctx.textAlign = "center";
        // क has nothing above the headline, so its height gives the baseline.
        ctx.font = `500 ${size}px ${getComputedStyle(ctx.canvas).fontFamily}`;
        const rise = ctx.measureText("क").actualBoundingBoxAscent;
        for (const i of range(count)) {
          const at = (i + 0.5) / count;
          const age = (drawn - at) * 2.2;
          if (age <= 0) continue;
          const grow = pop(age * 1.6);
          ctx.save();
          ctx.translate(at * w, y);
          ctx.rotate(Math.exp(-2 * age) * Math.sin(age * 8) * 0.2);
          ctx.scale(1, grow);
          pen.text(all[i], 0, rise, size, { color: i % 5 === 2 ? pen.tint(1) : pen.ink, alpha: 0.75 * alpha });
          ctx.restore();
        }
        ctx.textAlign = "start";
      },
    };
  },

  /** Uttarakhand Day: the Himalaya, in one line. */
  ridge: ({ w, h, right, k }) => {
    const scale = w / 210 / k;
    const peaks = (seed: number, tall: number): Path => (u) => {
      const s = u * scale + seed;
      const n = Math.floor(s);
      const level = (i: number) => (i % 2 ? 0.95 : 0.35) * (0.7 + 0.3 * Math.sin(i * 12.9 + seed * 7));
      const f = s - n;
      // Small straight notches on each slope, so it reads as rock and not waves.
      const jag = (Math.abs(((f * 3) % 1) - 0.5) - 0.5) * 0.06;
      return [u * w, h - 14 - (mix(level(n), level(n + 1), f) + jag) * tall];
    };
    const back = peaks(3, 290 * k);
    // The fold that runs down from each summit, which makes it a mountain.
    const folds = range(Math.ceil(scale) + 1)
      .filter((n) => (n + 3) % 2)
      .map((n) => {
        const [x, y] = back(n / scale);
        const size = (h - y) * 0.2;
        const fold: Point[] = [[x, y], [x + size * 0.35, y + size * 0.7], [x - size * 0.1, y + size * 1.1], [x + size * 0.4, y + size * 2]];
        return { at: n / scale, fold };
      });
    const front = peaks(8.4, 160 * k);
    return {
      duration: 7,
      draw: (pen, t) => {
        const alpha = 1 - easeInOut(span(t, 5.7, 7));
        const r = 34 * k;
        const y = mix(h, h - 330 * k, easeOut(span(t, 1, 3.6)));
        pen.ring(right, y, r, { color: "#c99a3b", alpha: 0.85 * alpha * span(t, 1, 1.8) });
        pen.dot(right, y, r, { color: "#c99a3b", alpha: 0.22 * alpha * span(t, 1, 1.8) });
        pen.draw(back, easeInOut(span(t, 0, 2.6)), { alpha: 0.7 * alpha, width: 1.8 }, 420);
        for (const { at, fold } of folds)
          pen.line(fold, { alpha: 0.45 * alpha * span(t, 0.4 + at * 2, 1.2 + at * 2), width: 1.3 });
        pen.draw(front, easeInOut(span(t, 0.5, 3)), { color: pen.tint(0), alpha: 0.8 * alpha, width: 1.5 }, 420);
      },
    };
  },

  /** Children's Day: a paper plane loops the loop. */
  paperPlane: ({ w, h, right, k }) => {
    const r = 62 * k;
    const total = 4.8;
    const loop = (right - 40 * k) / (w + 80);
    const path: Path = (t) => {
      const u = t / total;
      const a = TAU * easeInOut(span(u, loop - 0.12, loop + 0.12));
      return [
        mix(-40, w + 40, u) + Math.sin(a) * r,
        h * 0.62 - u * h * 0.14 + Math.sin(u * 7) * 20 - (1 - Math.cos(a)) * r,
      ];
    };
    return {
      duration: 6,
      draw: (pen, t) => {
        for (const i of range(46)) {
          const s = Math.floor(t / 0.055) * 0.055 - 0.16 - i * 0.055;
          if (s > 0 && s < total) pen.dot(...path(s), 1.3, { color: pen.tint(0), alpha: 0.8 * (1 - i / 46) });
        }
        if (t > total) return;
        const at = path(t);
        const a = heading(path, t);
        pen.line(turned([[20, 0], [-15, -11], [-8, 0], [-15, 9], [20, 0], [-8, 0]], at, a, k * 1.15), { width: 1.8, alpha: 0.95 });
      },
    };
  },

  /** Constitution Day: its first words, written out. */
  preamble: ({ w, h, margin, left, right, k }) => {
    const narrow = margin < 90;
    const size = narrow ? 16 : clamp(margin / 13.5, 13, 28);
    const lines: [text: string, x: number, y: number, start: number][] = narrow
      ? // No margins here, so one line, in the gap between the navbar and the page.
        [["हम, भारत के लोग", w / 2, 160, 0.2]]
      : [["हम, भारत के लोग", left, h * 0.5, 0.2], ["We, the people of India", right, h * 0.5, 1.3]];
    return {
      duration: 6.6,
      draw: (pen, t) => {
        const alpha = 1 - easeInOut(span(t, 5.4, 6.6));
        const { ctx } = pen;
        lines.forEach(([text, x, y, start], i) => {
          const u = easeInOut(span(t, start, start + 1.7));
          if (!u) return;
          ctx.font = `500 ${size}px ${getComputedStyle(ctx.canvas).fontFamily}`;
          const wide = ctx.measureText(text).width;
          const from = x - wide / 2;
          ctx.save();
          ctx.beginPath();
          ctx.rect(from - 4, y - size * 2, (wide + 8) * u, size * 3);
          ctx.clip();
          pen.text(text, from, y, size, { alpha: 0.85 * alpha });
          ctx.restore();
          pen.draw((v) => [from + v * wide, y + size * 0.6 + Math.sin(v * 9) * 1.5 * k], easeInOut(span(t, start + 0.9, start + 2.3)), { color: pen.tint(i), width: 2.2, alpha: 0.85 * alpha }, 30);
        });
      },
    };
  },

  /** Lunar New Year: a dragon dances through. */
  dragon: ({ w, h, k }) => {
    const length = 1.25;
    const path: Path = (t) => [
      mix(-40, w + 40, t / 4.6),
      h * 0.52 + Math.sin(t * 3.3) * 58 * k * (0.7 + 0.3 * Math.sin(t)),
    ];
    return {
      duration: 6,
      draw: (pen, t) => {
        const n = 44;
        for (const i of range(n)) {
          const u = 1 - i / n; // From the tail to the head.
          const s = t - length * u;
          const at = path(s);
          const a = heading(path, s);
          const r = (3 + 11 * Math.sin((1 - u) * 1.9)) * k;
          pen.line(turned([[0, -r], [5, 0], [0, r]], at, a), { color: pen.tint(0), width: 2, alpha: 0.85 });
          if (i % 3 === 0) pen.line(turned([[-2, -r], [-8, -r - 8 * k]], at, a), { color: pen.tint(1), width: 2, alpha: 0.85 });
        }
        const at = path(t);
        const a = heading(path, t);
        const head = (points: Point[], color: string, width = 2) => pen.line(turned(points, at, a, k), { color, width, alpha: 0.95 });
        head([[0, -13], [16, -12], [30, -5], [30, 1], [14, 3], [27, 9], [12, 13], [0, 12]], pen.tint(0), 2.4);
        head([[4, -13], [-6, -26], [-16, -28]], pen.tint(1));
        head([[10, -13], [4, -24]], pen.tint(1));
        const sway = Math.sin(t * 6) * 5;
        head([[28, -2], [40, -8 + sway], [50, -2 + sway]], pen.tint(1), 1.4);
        pen.dot(...turned([[13, -6]], at, a, k)[0], 2.2 * k, { alpha: 0.95 });
      },
    };
  },

  /** Valentine's Day: one line, and there is a heart in it. */
  heartline: ({ w, h, right, k }) => {
    const y = h * 0.56;
    const size = 4.3 * k;
    const beatAt = 3.1;
    const beat = (t: number) => 1 + 0.12 * (Math.sin(Math.PI * span(t, beatAt, beatAt + 0.3)) + Math.sin(Math.PI * span(t, beatAt + 0.4, beatAt + 0.75)));
    const path = (t: number): Path => (u) => {
      if (u < 0.45) {
        const x = mix(-10, right, u / 0.45);
        return [x, y - Math.sin((x / right) * Math.PI * 3) * 15 * k * (1 - x / right)];
      }
      if (u > 0.9) return [mix(right, w + 10, (u - 0.9) / 0.1), y];
      // From the lower tip, up the left side and back round to the tip.
      const a = Math.PI + ((u - 0.45) / 0.45) * TAU;
      const s = size * beat(t);
      return [
        right + 16 * Math.sin(a) ** 3 * s,
        y - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a) + 17) * s,
      ];
    };
    return {
      duration: 5.8,
      draw: (pen, t) => pen.draw(path(t), easeInOut(span(t, 0.1, 3)), { color: pen.tint(0), width: 2.4, alpha: 0.85 * (1 - easeInOut(span(t, 4.6, 5.8))) }, 320),
    };
  },

  /** Easter: an egg rolls by through the grass. */
  eggRoll: ({ w, h, k }) => {
    const size = 54 * k;
    const x = (t: number) => mix(-size, w + size, t / 5.4);
    const blades = range(Math.round(w / (15 * k))).map((i) => ({ x: i * 15 * k, tall: between(9, 20) * k }));
    return {
      duration: 6.2,
      actors: [
        {
          atom: "egg",
          size,
          pose: (t) => {
            const roll = x(t) / (size * 0.42);
            return { x: x(t), y: h - size * 0.47 - 6 - Math.cos(roll * 2) * 3 * k, rotate: degrees(roll), opacity: 0.95 };
          },
        },
      ],
      draw: (pen, t) => {
        const alpha = fade(t, 6.2, 0.6, 0.9);
        blades.forEach((blade, i) => {
          // Grass bends as the egg passes, then springs back.
          const off = blade.x - x(t);
          const push = Math.exp(-((off / (42 * k)) ** 2)) * 13 * k + Math.sin(t * 2 + i * 0.4) * 1.6;
          pen.line([[blade.x, h], [blade.x + push * 0.4, h - blade.tall * 0.5], [blade.x + push, h - blade.tall]], { color: "#6f9a5f", alpha: 0.6 * alpha });
        });
      },
    };
  },

  /** Halloween: bats cross in front of the moon. */
  bats: ({ w, h, right, k }) => {
    const r = 62 * k;
    const moon: Point = [right, h * 0.4];
    return {
      duration: 6,
      actors: range(9).map((i) => {
        const start = i * 0.17;
        const aim = between(-0.14, 0.2);
        const size = between(24, 46) * k;
        return {
          atom: "bat" as const,
          size,
          pose: (t) => {
            const u = (t - start) / 3.7;
            return {
              x: mix(-50, w + 60, u),
              y: h * (0.66 - 0.24 * easeInOut(clamp(u, 0, 1)) + aim) + Math.sin(t * 3 + i) * 15,
              rotate: Math.sin(t * 3 + i) * 9 - 6,
              flip: 0.72 + 0.28 * Math.sin(t * 15 + i * 2),
              opacity: u < 0 || u > 1 ? 0 : 0.95,
            };
          },
        };
      }),
      draw: (pen, t) => {
        const alpha = fade(t, 6, 0.8, 1.2);
        pen.dot(...moon, r, { color: pen.tint(0), alpha: 0.18 * alpha });
        pen.ring(...moon, r, { color: pen.tint(0), alpha: 0.85 * alpha }, 1, easeInOut(span(t, 0, 1.3)));
      },
    };
  },

  /** Christmas: a star finds the top of the tree, and the tree lights up. */
  starlight: ({ w, h, right, k }) => {
    const tall = 250 * k;
    const wide = 82 * k;
    const base = h - 30;
    const top: Point = [right, base - tall];
    const land = 2.3;
    const star: Path = (t) => {
      const u = easeInOut(clamp(t / land, 0, 1));
      return [mix(-30, top[0], u), mix(h * 0.5, top[1], u) - Math.sin(u * Math.PI) * h * 0.12];
    };
    // One zigzag line from the foot of the tree to its tip.
    const rows = 7;
    const tree: Path = (u) => {
      const s = u * rows;
      const n = Math.min(Math.floor(s), rows - 1);
      const corner = (i: number): Point => [right + (i === rows ? 0 : i % 2 ? 1 : -1) * wide * (1 - i / rows), base - tall * (i / rows)];
      const [a, b] = [corner(n), corner(n + 1)];
      return [mix(a[0], b[0], s - n), mix(a[1], b[1], s - n)];
    };
    return {
      duration: 6.8,
      draw: (pen, t) => {
        const alpha = 1 - easeInOut(span(t, 5.6, 6.8));
        pen.draw(tree, easeInOut(span(t, 0.2, 2.2)), { color: pen.tint(1), width: 2, alpha: 0.85 * alpha }, 210);
        pen.line([[right, base], [right, base + 18 * k]], { alpha: 0.6 * alpha * span(t, 0, 0.4), width: 2.4 });
        pen.trail(star, t, 0.9, land, { color: pen.tint(0), width: 3.5, alpha: 0.9 });
        const pulse = 1 + 0.5 * Math.sin(Math.PI * span(t, land, land + 0.5));
        const spin = t < land ? t * 2 : land * 2;
        for (const i of range(4))
          pen.line(turned([[-(i % 2 ? 7 : 13), 0], [i % 2 ? 7 : 13, 0]], star(t), spin + (TAU * i) / 8, k * pulse), { color: pen.tint(0), width: 2.2, alpha: 0.95 * alpha });
        for (const i of range(rows)) {
          // The lights come on from the top down.
          const u = pop(t - land - 0.1 - (rows - i) * 0.12);
          const [x, y] = tree((i + 0.5) / rows);
          if (u) pen.dot(x, y, 3.6 * k * u, { color: i % 2 ? "#c2554e" : pen.tint(0), alpha: alpha * (0.75 + 0.2 * Math.sin(t * 4 + i * 2)) });
        }
      },
    };
  },
} satisfies Record<string, (stage: Stage) => Scene>;

function toPose([x, y]: Point): Pose {
  return { x, y };
}

export type SignatureName = keyof typeof signatures;

export const createScene = (name: SignatureName, stage: Stage): Scene =>
  signatures[name](stage);
