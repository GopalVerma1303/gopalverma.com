"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import type { Direction } from "@/data/festivals";
import type { Shapes } from "./atoms";

export type FestiveOptions = {
  banner: "vibrant" | "minimal";
  direction: "auto" | Direction;
  shapes: Shapes;
  signature: "on" | "off";
};

// Loaded only when there is something to celebrate.
const Celebration = dynamic(() => import("./Celebration"), { ssr: false });

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: [
      "data-festive",
      "data-festive-date",
      "data-festive-banner",
      "data-festive-direction",
      "data-festive-shapes",
      "data-festive-signature-mode",
    ],
  });
  return () => observer.disconnect();
};

const useRootData = (name: string) =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset[name],
    () => undefined,
  );

/**
 * Shows whichever festival <html data-festive> names. The other attributes,
 * when present, win over the props: the tester uses them.
 */
export default function FestiveClient(props: FestiveOptions) {
  const id = useRootData("festive");
  const date = useRootData("festiveDate");
  const banner = (useRootData("festiveBanner") ??
    props.banner) as FestiveOptions["banner"];
  const direction = (useRootData("festiveDirection") ??
    props.direction) as FestiveOptions["direction"];
  const shapes = (useRootData("festiveShapes") ??
    props.shapes) as FestiveOptions["shapes"];
  const signature = (useRootData("festiveSignatureMode") ??
    props.signature) as FestiveOptions["signature"];

  return id ? (
    <Celebration
      key={[id, date, direction, shapes, signature].join()}
      id={id}
      banner={banner}
      direction={direction}
      shapes={shapes}
      signature={signature}
    />
  ) : null;
}
