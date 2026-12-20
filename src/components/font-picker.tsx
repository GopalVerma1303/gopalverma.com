"use client";

/**
 * Development-only tool for trying fonts across the whole site.
 * It overrides `--font-sans` on <body>; the real font is set in layout.tsx.
 */
import { useEffect, useState } from "react";
import {
  Arimo,
  Carlito,
  EB_Garamond,
  IBM_Plex_Sans,
  IBM_Plex_Serif,
  Inter,
  Libre_Franklin,
  Newsreader,
  STIX_Two_Text,
  Tinos,
} from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  preload: false,
});
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
});
const stix = STIX_Two_Text({
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
});
const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
});
const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  preload: false,
});
const tinos = Tinos({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  preload: false,
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  preload: false,
});
const franklin = Libre_Franklin({
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
});
const arimo = Arimo({
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
});
const carlito = Carlito({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  preload: false,
});

// `family: null` means no override, i.e. the font set in layout.tsx.
const FONTS: { name: string; family: string | null }[] = [
  { name: "Source Serif 4 (current)", family: null },
  { name: "Inter", family: inter.style.fontFamily },
  { name: "Newsreader", family: newsreader.style.fontFamily },
  { name: "STIX Two Text", family: stix.style.fontFamily },
  { name: "EB Garamond", family: garamond.style.fontFamily },
  { name: "IBM Plex Serif", family: plexSerif.style.fontFamily },
  { name: "Tinos", family: tinos.style.fontFamily },
  { name: "IBM Plex Sans", family: plexSans.style.fontFamily },
  { name: "Libre Franklin", family: franklin.style.fontFamily },
  { name: "Arimo", family: arimo.style.fontFamily },
  { name: "Carlito", family: carlito.style.fontFamily },
  // System fonts: not downloaded, so they only show on devices that have them.
  { name: "Times New Roman", family: '"Times New Roman"' },
  { name: "Georgia", family: "Georgia" },
  { name: "Palatino", family: 'Palatino, "Palatino Linotype"' },
  { name: "Baskerville", family: "Baskerville" },
  { name: "Arial", family: "Arial" },
  { name: "Helvetica Neue", family: '"Helvetica Neue"' },
];

const STORAGE_KEY = "site-font-preview";

export function FontPicker({ siteFont }: { siteFont: string }) {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState(FONTS[0].name);

  const choose = (name: string) => {
    const font = FONTS.find((f) => f.name === name) ?? FONTS[0];
    if (font.family) {
      document.body.style.setProperty("--font-sans", font.family);
    } else {
      document.body.style.removeProperty("--font-sans");
    }
    localStorage.setItem(STORAGE_KEY, font.name);
    setSelected(font.name);
  };

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) choose(saved);
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-50 w-52 rounded-md border bg-background text-sm shadow-lg print:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full justify-between px-3 py-2 text-muted-foreground"
      >
        <span>{open ? "Site font" : selected}</span>
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="max-h-[60vh] overflow-y-auto border-t p-1">
          {FONTS.map((font) => (
            <button
              key={font.name}
              type="button"
              onClick={() => choose(font.name)}
              aria-pressed={selected === font.name}
              style={{ fontFamily: font.family ?? siteFont }}
              className={cn(
                "block w-full rounded-sm px-2 py-1 text-left text-muted-foreground hover:text-foreground",
                selected === font.name && "bg-secondary text-foreground",
              )}
            >
              {font.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
