"use client";

/**
 * TEMPORARY: a development-only panel for trying festivals.
 * To remove it, delete this file and the FestiveTester lines in app/layout.tsx.
 */
import { useEffect, useState } from "react";
import {
  DIRECTIONS,
  festivalOn,
  festivals,
  type Festival,
} from "@/data/festivals";
import {
  Atom,
  emojiFor,
  tintVars,
  type AtomName,
  type Shapes as ShapeStyle,
} from "./atoms";

const LAYERS = ["signature", "supporting", "filler"] as const;
type Layer = (typeof LAYERS)[number];

const field =
  "h-8 w-full rounded-md border border-input bg-background px-2 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";
const action =
  "h-8 flex-1 rounded-md border border-input px-2 transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-40";

const today = () => new Date().toLocaleDateString("en-CA");

export default function FestiveTester() {
  const [open, setOpen] = useState(false);
  const [id, setId] = useState("");
  const [date, setDate] = useState("");
  const [banner, setBanner] = useState("");
  const [direction, setDirection] = useState("");
  const [shapes, setShapes] = useState("");
  const [signature, setSignature] = useState("");
  const [only, setOnly] = useState<Layer | null>(null);

  useEffect(() => {
    setId(document.documentElement.dataset.festive ?? "");
    setDate(today());
  }, []);

  const festival = festivals.find((f) => f.id === id);

  const show = (next: string) => {
    setId(next);
    if (next) document.documentElement.dataset.festive = next;
    else delete document.documentElement.dataset.festive;
  };

  // An empty choice removes the attribute, which gives control back to the props.
  const override = (
    name: 
      | "festiveDate"
      | "festiveBanner"
      | "festiveDirection"
      | "festiveShapes"
      | "festiveSignatureMode",
    to: string,
  ) => {
    if (to) document.documentElement.dataset[name] = to;
    else delete document.documentElement.dataset[name];
  };

  // The greeting itself is the replay button.
  const replay = () => {
    show(id);
    window.setTimeout(
      () =>
        document
          .querySelector<HTMLButtonElement>("aside[aria-label^=Festival] button")
          ?.click(),
      100,
    );
  };

  const reset = () => {
    localStorage.removeItem("festive-dismissed");
    setBanner("");
    setDirection("");
    override("festiveBanner", "");
    override("festiveDirection", "");
    setShapes("");
    override("festiveShapes", "");
    setSignature("");
    override("festiveSignatureMode", "");
    setDate(today());
    override("festiveDate", "");
    show(festivalOn(today())?.id ?? "");
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-50 h-9 rounded-md bg-secondary px-3 font-mono text-xs text-secondary-foreground"
      >
        festive
      </button>
    );
  }

  return (
    <section
      aria-label="Festival tester"
      className="fixed bottom-4 left-4 z-50 w-64 space-y-3 rounded-lg border bg-background p-3 font-mono text-xs text-muted-foreground"
    >
      <div className="flex items-center justify-between">
        <span>&gt; festive tester</span>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close tester">
          ×
        </button>
      </div>

      <label className="block space-y-1">
        <span>Festival</span>
        <select className={field} value={id} onChange={(e) => show(e.target.value)}>
          <option value="">none</option>
          {festivals.map((f) => (
            <option key={f.id} value={f.id}>
              {f.id}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-1">
        <span>What shows on this date?</span>
        <input
          type="date"
          className={field}
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            override("festiveDate", e.target.value);
            show(festivalOn(e.target.value)?.id ?? "");
          }}
        />
      </label>

      <div className="flex gap-2">
        <label className="block w-1/2 space-y-1">
          <span>Banner</span>
          <select
            className={field}
            value={banner}
            onChange={(e) => {
              setBanner(e.target.value);
              override("festiveBanner", e.target.value);
            }}
          >
            <option value="">as set</option>
            <option value="vibrant">vibrant</option>
            <option value="minimal">minimal</option>
          </select>
        </label>
        <label className="block w-1/2 space-y-1">
          <span>Direction</span>
          <select
            className={field}
            value={direction}
            onChange={(e) => {
              setDirection(e.target.value);
              override("festiveDirection", e.target.value);
            }}
          >
            <option value="">as set</option>
            {DIRECTIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex gap-2">
        <label className="block w-1/2 space-y-1">
          <span>Shapes</span>
          <select
            className={field}
            value={shapes}
            onChange={(e) => {
              setShapes(e.target.value);
              override("festiveShapes", e.target.value);
            }}
          >
            <option value="">as set</option>
            <option value="line">line</option>
            <option value="emoji">emoji</option>
          </select>
        </label>
        <label className="block w-1/2 space-y-1">
          <span>Signature</span>
          <select
            className={field}
            value={signature}
            onChange={(e) => {
              setSignature(e.target.value);
              override("festiveSignatureMode", e.target.value);
            }}
          >
            <option value="">as set</option>
            <option value="on">on</option>
            <option value="off">off</option>
          </select>
        </label>
      </div>

      {festival?.atoms && (
        <Shapes festival={festival} style={shapes === "emoji" ? "emoji" : "line"} only={only} onOnly={setOnly} />
      )}

      <div className="flex gap-2">
        <button type="button" className={action} onClick={replay} disabled={!festival}>
          Replay
        </button>
        <button type="button" className={action} onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  );
}

function Shapes({
  festival,
  style,
  only,
  onOnly,
}: {
  festival: Festival;
  style: ShapeStyle;
  only: Layer | null;
  onOnly: (layer: Layer | null) => void;
}) {
  return (
    <div className="space-y-1" style={tintVars(festival.tint)}>
      {LAYERS.map((layer) => (
        <button
          key={layer}
          type="button"
          aria-pressed={only === layer}
          onClick={() => onOnly(only === layer ? null : layer)}
          className={`flex w-full items-center justify-between rounded-md px-1 py-1 transition-opacity ${
            only && only !== layer ? "opacity-30" : ""
          }`}
        >
          <span>{layer}</span>
          <span className="flex gap-2 text-foreground">
            {festival.atoms?.[layer].map((name: AtomName) => (
              <Atom
                key={name}
                name={name}
                emoji={emojiFor(name, style)[0]}
                size={only === layer ? 56 : layer === "filler" ? 10 : 24}
              />
            ))}
          </span>
        </button>
      ))}
    </div>
  );
}
