import type { CSSProperties } from "react";
import { X } from "lucide-react";
import type { Festival } from "@/data/festivals";
import { cn } from "@/lib/utils";
import { Atom, emojiFor, tintVars, type Shapes } from "./atoms";
import type { FestiveOptions } from "./FestiveClient";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-current";

export default function Banner({
  festival,
  greeting,
  variant,
  shapes,
  onReplay,
  onDismiss,
}: {
  festival: Festival;
  greeting: string;
  variant: FestiveOptions["banner"];
  shapes: Shapes;
  onReplay?: () => void;
  onDismiss: () => void;
}) {
  const { /* native, */ icon, tint, bar } = festival;
  const vibrant = variant === "vibrant";
  const iconEmoji = icon && emojiFor(icon, shapes)[0];
  const iconSize = vibrant ? 20 : 15;

  const style: CSSProperties = vibrant
    ? {
        ...tintVars(bar.accents),
        color: bar.ink ?? "#fff",
        backgroundImage: `linear-gradient(90deg, ${bar.colors.join(", ")})`,
      }
    : { ...tintVars(tint) };

  const message = (
    <>
      {icon && (
        <Atom
          name={icon}
          emoji={iconEmoji}
          size={iconSize}
          className="shrink-0"
        />
      )}
      <span className="truncate">
        <span className={vibrant ? "font-semibold" : "text-foreground"}>
          {greeting}
        </span>
        {/* The name in its own script. To show it, also uncomment `native` above.
        {" "}
        <span lang={native.lang}>({native.text})</span> */}
      </span>
      {icon && (
        <Atom
          name={icon}
          emoji={iconEmoji}
          size={iconSize}
          className="shrink-0"
        />
      )}
    </>
  );
  const messageClass =
    "flex h-full min-w-0 items-center gap-2.5 px-1 smooth-appear";

  return (
    <aside
      aria-label="Festival greeting"
      style={style}
      className={cn(
        "absolute inset-x-0 top-0 z-50 grid h-[var(--festive-h)] grid-cols-[minmax(0.25rem,1fr)_auto_minmax(2.25rem,1fr)] items-center gap-1 text-xs sm:gap-5 sm:text-[13px]",
        !vibrant && "border-b bg-background text-muted-foreground",
      )}
    >
      {vibrant ? <Garland festival={festival} shapes={shapes} side="left" /> : <span />}
      {onReplay ? (
        <button
          type="button"
          onClick={onReplay}
          title="Play the confetti again"
          className={cn(messageClass, focusRing)}
        >
          {message}
        </button>
      ) : (
        <p className={messageClass}>{message}</p>
      )}
      {vibrant ? <Garland festival={festival} shapes={shapes} side="right" /> : <span />}
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Hide festival greeting"
        className={cn(
          "absolute inset-y-0 right-0 flex w-10 items-center justify-center opacity-70 transition-opacity hover:opacity-100",
          focusRing,
        )}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </aside>
  );
}

/** The festival's shapes strung from the greeting out to the edge. */
function Garland({
  festival: { atoms },
  shapes,
  side,
}: {
  festival: Festival;
  shapes: Shapes;
  side: "left" | "right";
}) {
  if (!atoms) return <span />;

  // Large, tiny, medium, tiny: enough repeats for a very wide screen.
  const string = Array.from({ length: 48 }, (_, i) => {
    const list = [atoms.signature, atoms.filler, atoms.supporting, atoms.filler][
      i % 4
    ];
    const turn = Math.floor(i / 4);
    const name = list[turn % list.length];
    const emoji = emojiFor(name, shapes);
    return {
      name,
      emoji: emoji[turn % emoji.length],
      size: [22, 5, 17, 5][i % 4],
    };
  });

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-full items-center gap-4 overflow-hidden opacity-90",
        side === "left"
          ? "flex-row-reverse [mask-image:linear-gradient(to_right,transparent,#000_5rem)]"
          : "[mask-image:linear-gradient(to_left,transparent_2.5rem,#000_7rem)]",
      )}
    >
      {string.map(({ name, emoji, size }, i) => (
        <Atom
          key={i}
          name={name}
          emoji={emoji}
          size={size}
          className="shrink-0"
        />
      ))}
    </span>
  );
}
