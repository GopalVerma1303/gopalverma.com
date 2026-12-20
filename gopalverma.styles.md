# gopalverma.com — Complete Style, Theme & Design System Encyclopedia

> **Purpose:** This document is a complete, implementation-ready design system, style encyclopedia, and agent skill extracted directly from `gopalverma.com`. Feed this file to any coding or design agent so it can build a website that **completely mirrors the fashion, feel, typography, spacing, colors, motion, components, and restraint** of `gopalverma.com` with zero guesswork.

---

## 1. Aesthetic Identity & Design Philosophy ("The Feel")

`gopalverma.com` is an **editorial, monochrome-first personal portfolio and digital garden** (inspired by the restrained developer-writer aesthetic of *antfu.me* paired with *shadcn/ui* `new-york` neutral primitives).

### Core Principles
1. **Near-Pure Monochrome Canvas:** Dark mode is the default (`defaultTheme="dark"`). Backgrounds are near-pure black (`hsl(0 0% 2%)`, `#050505`) in dark mode and pure white (`hsl(0 0% 100%)`, `#FFFFFF`) in light mode.
2. **Hierarchy Through Opacity, Not Color:** Visual depth is achieved almost entirely by stepping foreground opacity (`100%` → `80%` → `70%` → `60%` → `50%` → `40%` → `25%` → `6%`) rather than introducing brand hues or colored card fills.
3. **Flat, Shadow-Free Architecture:** Cards, list rows, buttons, and navigation bars are flat (`1px` hairline borders or borderless opacity shifts). Heavy drop shadows, glow effects, and decorative gradients are avoided.
4. **Editorial Reading Width + Selective Wide Showcases:** Long-form reading, bio, diary lists, gears, and chat live in a tight, comfortable `max-w-2xl` (`672px`) column; visual/grid showcases (`/projects`, `/arts`) expand to `max-w-5xl` (`1024px`).
5. **Restrained Micro-Typography & Brutalist Ghost Watermarks:** Primary UI & prose use `Source Serif 4` (`font-sans`), inline entity pills use condensed `Roboto Condensed` (`font-roboto`), terminal/code accents use `DM Mono` (`font-mono`), and background section markers (years/categories) explode into giant `6%`-opacity `Anton` (`font-anton`) watermarks.
6. **Color as Punctuation Only:** Saturated color only appears in:
   - Syntax highlighting (`vitesse-dark` / `vitesse-light` via Shiki)
   - Subtle hover-only pastel tints on `SponsorButton` pills (`rose`, `blue`, `yellow`, etc.)
   - Project icons transitioning from `grayscale` to full color on hover
   - Callout and Jupyter notebook stderr/error states
7. **Calm, Deliberate Motion:** Content fades upward in staggered `90ms`/`60ms` waves (`slide-enter`), prose link underlines brighten over `500ms`, and theme switching sweeps across the viewport in a `0.7s` top-right radial mask using a custom `linear(...)` ease-out curve.

---

## 2. Tech Stack & Styling Foundation

| Layer | Implementation |
| --- | --- |
| Framework | Next.js 14 (App Router) + React 18 |
| Styling Engine | Tailwind CSS v3.4 (`darkMode: ["class"]`) |
| Component Base | shadcn/ui (`style: "new-york"`, `baseColor: "neutral"`, `cssVariables: true`, `rsc: true`) |
| Tailwind Plugins | `tailwindcss-animate`, `@tailwindcss/typography`, `tailwind-scrollbar` |
| Theme Switching | `next-themes` (`attribute="class"`, `defaultTheme="dark"`) + native View Transitions API |
| Motion | Custom CSS keyframes (`slide-enter`, `smooth-appear`, `reveal-theme`) + `framer-motion` (gallery cards & lightbox modal) |
| Icons | `lucide-react`, `react-icons` (`fa`, `fa6`, `hi`, `hi2`, `md`, `ri`, `fi`, `bs`), `@radix-ui/react-icons` |
| Code Highlighting | `rehype-pretty-code` + `shiki` (`vitesse-dark` & `vitesse-light`) |
| Math Rendering | `remark-math` + `rehype-katex` + `katex/dist/katex.min.css` |
| Top Progress Bar | `nextjs-toploader` (`color="#5f5f5f"`, `height={2}`, `showSpinner={false}`, `crawlSpeed={10}`) |
| PWA / App Chrome | `manifest.webmanifest` (`theme_color: "#000000"`, `background_color: "#000000"`, `display: "standalone"`) |

> **Important Note on CSS & Unused Files:**
> - Active global styles come strictly from `src/app/globals.css` (imported in `src/app/layout.tsx`) and `katex/dist/katex.min.css` (imported in `src/app/diary/layout.tsx`), plus `src/components/TweetCard.module.css` for tweet embeds.
> - `src/app/markdown.css` and `src/app/mdx.css` exist in the repo as unimported legacy reference files (containing `--uno:` comments from UnoCSS). Do **not** treat them as active stylesheets.
> - `src/components/ProjectRow.tsx`, `TOC.tsx`, `hackathon-card.tsx`, `project-card.tsx`, and `resume-card.tsx` are auxiliary/legacy files not mounted on active routes (`projects/page.tsx` uses its own inline `ProjectRow`, and diary detail pages use `MagicToc` + `toc-client.tsx`).

---

## 3. Color System & Design Tokens

### 3.1 Semantic CSS Custom Properties (`src/app/globals.css`)

| Token | Light Mode (`:root`) | Approx. Hex (Light) | Dark Mode (`.dark`) | Approx. Hex (Dark) | Usage |
| --- | --- | --- | --- | --- | --- |
| `--background` | `0 0% 100%` | `#FFFFFF` | `0 0% 2%` | `#050505` | Page canvas, navbar backdrop, default button bg |
| `--foreground` | `0 0% 2%` | `#050505` | `0 0% 100%` | `#FFFFFF` | Primary headings, active text, inline code, links |
| `--card` | `0 0% 100%` | `#FFFFFF` | `210 11.1% 3.53%` | `#08090A` | `Card` surface (`GearCard`, etc.) |
| `--card-foreground` | `210 11.1% 3.53%` | `#08090A` | `0 0% 98%` | `#FAFAFA` | Text inside cards |
| `--popover` | `0 0% 100%` | `#FFFFFF` | `210 11.1% 3.53%` | `#08090A` | Floating popover surfaces |
| `--popover-foreground` | `210 11.1% 3.53%` | `#08090A` | `0 0% 98%` | `#FAFAFA` | Popover text |
| `--primary` | `0 0% 9%` | `#171717` | `0 0% 98%` | `#FAFAFA` | Active tab text, scrollbar thumb, tooltips |
| `--primary-foreground` | `0 0% 98%` | `#FAFAFA` | `0 0% 9%` | `#171717` | Text on primary surface |
| `--secondary` | `0 0% 96.1%` | `#F5F5F5` | `0 0% 14.9%` | `#262626` | Floating FABs (scroll-to-top, toggle notebook code) |
| `--secondary-foreground` | `0 0% 9%` | `#171717` | `0 0% 98%` | `#FAFAFA` | Icon color on secondary FABs |
| `--muted` | `0 0% 96.1%` | `#F5F5F5` | `0 0% 14.9%` | `#262626` | Scrollbar track, hover pills |
| `--muted-foreground` | `0 0% 38%` | `#616161` | `0 0% 70%` | `#B3B3B3` | Body paragraphs, descriptions, nav items, list items |
| `--accent` | `0 0% 96.1%` | `#F5F5F5` | `0 0% 14.9%` | `#262626` | Subtle hover accents |
| `--accent-foreground` | `0 0% 9%` | `#171717` | `0 0% 98%` | `#FAFAFA` | Ghost button hover text |
| `--destructive` | `0 84.2% 60.2%` | `#EF4444` | `0 62.8% 30.6%` | `#7F1D1D` | Destructive states |
| `--destructive-foreground` | `0 0% 98%` | `#FAFAFA` | `0 0% 98%` | `#FAFAFA` | Text on destructive |
| `--border` | `0 0% 89.8%` | `#E5E5E5` | `0 0% 14.9%` | `#262626` | Hairline borders, `<hr>`, table lines, code frames |
| `--input` | `0 0% 89.8%` | `#E5E5E5` | `0 0% 14.9%` | `#262626` | Input / outline button border |
| `--ring` | `0 0% 3.9%` | `#0A0A0A` | `0 0% 83.1%` | `#D4D4D4` | Focus ring |
| `--radius` | `0.5rem` (`8px`) | — | `0.5rem` (`8px`) | — | Base corner radius |

### 3.2 Hardcoded & Surface-Specific Colors

| Context | Light Mode | Dark Mode | Notes |
| --- | --- | --- | --- |
| Code Block `<pre>` bg | `#FAFBFB` | `#121212` | Used in `CodeBlock` (`mdx-components.tsx`), copy button bg, & `CodeCellView` (`NotebookRenderer.tsx`) |
| Shiki `<code[data-theme]>` bg | `#fafbfb` | `var(--shiki-dark-bg)` | `rehype-pretty-code` themes: `vitesse-light` / `vitesse-dark` |
| Line Numbers (`data-line-numbers`) | `text-gray-500` | `text-gray-500` | `inline-block w-4 mr-4 text-right` |
| Text Selection `::selection` | `#8884` | `#8884` | Neutral gray with 25% alpha |
| Top Progress Bar (`NextTopLoader`) | `#5f5f5f` | `#5f5f5f` | `2px` height, no spinner, `crawlSpeed={10}` |
| Brand SVG Monogram (`me-icon.svg`) | `#1e2129` | `#ffffff` | Uses `@media (prefers-color-scheme: dark)` inside SVG; `icon.svg` adds `stroke-width: 40px; stroke-linejoin: round` |
| Dynamic OG Image Canvas | — | `#030303` | Title `#ffffff`, author label `gray` |
| Cal.com Modal Branding | — | `#000000` | `theme: "dark"`, `brandColor: "#000000"` |
| Modal Backdrop (`ImageModal`) | `bg-black/80` | `bg-black/80` | Always dark + `backdrop-blur-sm` |
| Navbar Header Backdrop | `bg-background/80` | `bg-background/80` | Translucent + `backdrop-blur-sm` |
| Art Card Info Drawer | `bg-background/70` | `bg-background/70` | Glassmorphic + `backdrop-blur-xl` |
| Image Shimmer Placeholder | `#333` / `#222` | `#333` / `#222` | Inline SVG linear gradient sweep (`1s infinite`) used in `ArtCard` & `GearCard` |
| Notebook Outputs (Forced Light) | `#FAFBFB` / `#ffffff` | `#FAFBFB` / `#ffffff` | Uses `[color-scheme:light]`, border `#e5e5e5`, text `#616161` / `#050505` so matplotlib plots & pandas HTML tables stay readable in dark mode |
| Notebook Stderr Output | `bg-amber-50 border-amber-300 text-amber-700` | same | `[color-scheme:light]` |
| Notebook Error Output | `bg-red-50 border-red-200 text-red-600` | same | Traceback `text-red-500/90` |
| Notebook Copy Success Icon | `text-emerald-500` | `text-emerald-500` | `Check` icon for `2000ms` |
| Callout `warning` | `border-yellow-900 bg-yellow-50` | same | `border border-l-4` |
| Callout `danger` | `border-red-900 bg-red-50` | same | `border border-l-4` |

### 3.3 Opacity Hierarchy Scale (Signature Pattern)
`gopalverma.com` creates visual hierarchy primarily through opacity steps on `foreground` / `muted-foreground`:
- **`100%` (`text-foreground` / `opacity-100`)**: Headings, inline `<strong>`, inline `<a>`, inline `<code>`, active tab, hovered list row.
- **`80%` (`text-muted-foreground/80`)**: `BrandLink` resting text.
- **`70%` (`opacity-70` / `text-muted-foreground/70`)**: Resting `BlogRow` / `NoteRow` / `ProjectRow` / `SponsorButton`, `<em>` italics, notebook `In [N]:` labels.
- **`60%` (`text-muted-foreground/60`)**: Post date/duration `<time>`, `<blockquote>` text, active `MagicToc` trigger icon.
- **`50%` (`opacity-50`)**: `<footer>` wrapper, row date/duration/tech metadata, notebook `Out [N]:` label.
- **`40%` (`text-muted-foreground/40`)**: Inactive `DiaryTabs` (`hover:text-primary/50`), `<del>` strikethrough, resting copy icon, notebook language label.
- **`25%–30%` (`text-foreground/25`, `text-muted-foreground/30`)**: Resting `MagicToc` hamburger icon, disabled letters in `AlphabetNav`.
- **`5%–10%` (`bg-foreground/[6%]`, `hover:bg-foreground/[10%]`, `hover:bg-foreground/[5%]`)**: Subtle inline pill backgrounds (`BrandLink`, `CalCom` button).
- **`6%` (`opacity-[6%]`)**: Giant `Anton` background watermarks (`GhostLabel` years & project categories).

### 3.4 Hover Accent Palette (`SponsorButton`)
Reserved exclusively for interactive action pills (`inline-flex items-center px-4 py-2 rounded-sm bg-background text-muted-foreground/70 border border-border/80`):

| Variant | Hover Background | Hover Text | Hover Border |
| --- | --- | --- | --- |
| `violet` | `hover:bg-violet-400/10` | `hover:text-violet-400` | `hover:border-violet-400/10` |
| `indigo` | `hover:bg-indigo-400/10` | `hover:text-indigo-400` | `hover:border-indigo-400/10` |
| `blue` | `hover:bg-blue-400/10` | `hover:text-blue-400` | `hover:border-blue-400/10` |
| `green` | `hover:bg-green-400/10` | `hover:text-green-400` | `hover:border-green-400/10` |
| `yellow` | `hover:bg-yellow-400/10` | `hover:text-yellow-400` | `hover:border-yellow-400/10` |
| `orange` | `hover:bg-orange-400/10` | `hover:text-orange-400` | `hover:border-orange-400/10` |
| `rose` | `hover:bg-rose-400/10` | `hover:text-rose-400` | `hover:border-rose-400/10` |

---

## 4. Typography Encyclopedia

### 4.1 Font Families (`next/font/google` + `tailwind.config.ts`)

| Role | Font Family | CSS Variable | Tailwind Class | Weights Loaded | Usage |
| --- | --- | --- | --- | --- | --- |
| **Primary / Body** | `Source Serif 4` | `--font-sans` | `font-sans` | Variable (default) | Body text, headings, nav, timeline, cards, descriptions |
| **Watermark Display** | `Anton` | `--font-anton` | `font-anton` | `400` | Giant `6%`-opacity background labels (`2025`, `Current`, `Websites`, etc.) |
| **Condensed Badge** | `Roboto Condensed` | `--font-roboto` | `font-roboto` | `400` | Inline `BrandLink` pills (e.g., `[logo] ICICI Bank`, `[logo] Doma`) |
| **Monospace** | `DM Mono` | `--font-dm-mono` | `font-mono` | `300`, `400`, `500` | Code blocks, inline code, `> cd ..`, `> Comment on`, notebook `In [1]:` / `Out [1]:` / outputs |

All 4 fonts use `subsets: ["latin"]` and `display: "swap"`. `<body>` applies:
```tsx
"min-h-screen bg-background font-sans antialiased py-14 sm:py-24 px-6"
```

### 4.2 Complete Type Scale, Weight, Leading & Tracking Table

| Element / Context | Classes | Size | Weight | Line Height | Tracking | Color |
| --- | --- | --- | --- | --- | --- | --- |
| **Ghost Year Label** (`GhostLabel`) | `font-anton text-[130px] font-semibold` | `130px` | `600` (Anton 400) | default | default | `foreground` at `opacity-[6%]` |
| **Ghost Project Category** | `font-anton text-[100px] leading-[0.95] font-semibold` | `100px` | `600` (Anton 400) | `0.95` | default | `foreground` at `opacity-[6%]` |
| **Page H1 Title** (`Home`, `Projects`, `Arts`, `Gears`, `Chat`, Post detail) | `text-4xl font-extrabold tracking-tight` | `2.25rem` (`36px`) | `800` | `2.5rem` (`40px`) | `-0.025em` | `text-foreground` |
| **Diary Section Tabs** (`DiaryTabs`: Blogs / Notes / Research) | `font-medium text-3xl tracking-tight` | `1.875rem` (`30px`) | `500` | `2.25rem` (`36px`) | `-0.025em` | Active: `text-primary`; Inactive: `text-muted-foreground/40` |
| **MDX `h1`** & **`SectionAnchorHeading`** | `text-2xl font-extrabold tracking-tight` | `1.5rem` (`24px`) | `800` | `2rem` (`32px`) | `-0.025em` | `text-foreground` |
| **Page Subtitle** (`Projects`, `Arts`, `Gears`) | `text-xl text-muted-foreground` | `1.25rem` (`20px`) | `400` | `1.75rem` (`28px`) | normal | `text-muted-foreground` |
| **MDX `h2`** | `text-xl font-extrabold tracking-tight` | `1.25rem` (`20px`) | `800` | `1.75rem` (`28px`) | `-0.025em` | `text-foreground` |
| **MDX `h3`** | `text-lg font-semibold tracking-tight` | `1.125rem` (`18px`) | `600` | `1.75rem` (`28px`) | `-0.025em` | `text-foreground` |
| **Row Title** (`BlogRow`, `NoteRow`, `ProjectRow`) | `text-lg` (`ProjectRow` name: `text-lg font-bold`) | `1.125rem` (`18px`) | `400` (`700` in Projects) | `1.75rem` (`leading-[0.9]` in Projects) | normal | `text-foreground` (row at `opacity-70`) |
| **Gear Card Title** | `font-semibold text-lg text-center` | `1.125rem` (`18px`) | `600` | `1.75rem` | normal | `text-card-foreground` |
| **Body Paragraph** (`MDX p`, `Notebook p`) | `leading-7 text-muted-foreground` | `1rem` (`16px`) | `400` | `1.75rem` (`28px`) | normal | `text-muted-foreground` |
| **MDX `h4`** | `text-base font-semibold tracking-tight` | `1rem` (`16px`) | `600` | `1.5rem` (`24px`) | `-0.025em` | `text-foreground` |
| **Timeline Year** | `font-sans font-semibold` | `1rem` (`16px`) | `600` | `1.5rem` | normal | `text-foreground` |
| **MDX `h5`** | `text-sm font-semibold tracking-tight` | `0.875rem` (`14px`) | `600` | `1.25rem` (`20px`) | `-0.025em` | `text-foreground` |
| **MDX `h6`** | `text-sm font-medium tracking-tight text-muted-foreground` | `0.875rem` (`14px`) | `500` | `1.25rem` (`20px`) | `-0.025em` | `text-muted-foreground` |
| **Navbar Links** (`buttonVariants({ variant: "ghost" })`) | `text-sm font-medium text-muted-foreground` | `0.875rem` (`14px`) | `500` | `1.25rem` (`20px`) | normal | `text-muted-foreground` |
| **Row Metadata / Footer / Inline Code / Project Desc / Table Cells** | `text-sm` | `0.875rem` (`14px`) | `400` (`700` for `th`) | `1.25rem` (`20px`) | normal | `opacity-50` or `text-muted-foreground` |
| **Code Block `<code>`** | `text-sm md:text-base !leading-normal` (MDX) / `text-xs md:text-sm` (Notebook) | `14px`–`16px` / `12px`–`14px` | `500` inside `<pre>` | `1.5` | normal | Shiki theme vars |
| **ToC Links** (`MagicToc`) | `text-[13px]` | `13px` | `400` | normal | normal | `text-muted-foreground` |
| **Project Tech Stack** | `text-xs opacity-50` | `0.75rem` (`12px`) | `400` | `1rem` | normal | `opacity-50` |
| **Art Card Drawer Title / Desc** | `text-sm font-bold leading-[0.9]` / `text-xs font-medium` | `14px` / `12px` | `700` / `500` | `0.9` / `1rem` | normal | `text-foreground` / `text-muted-foreground` |
| **Art Card Meta / Notebook Language & `Out [N]:`** | `text-[10px]` / `text-[11px]` | `10px` / `11px` | `400` | normal | normal | `text-muted-foreground` / `/40`–`/50` |

> **Typography Quirks to Mirror Exactly:**
> - **Inline Code Auto-Backticks:** In `globals.css`, inline `<code>` renders literal backticks around itself via `::before` and `::after` (`content: "\`"`), while `<pre> code` resets `content: none` and applies `font-medium`.
> - **`h3 code` Scaling:** `h3 code { @apply !text-lg md:!text-xl; }` ensures inline code inside `h3` matches heading scale.
> - **Navbar `text-md`:** `navbar.tsx` includes `text-md` alongside `buttonVariants({ variant: "ghost" })`; since `text-md` is not a Tailwind utility, `buttonVariants`'s `text-sm` (`14px`) `font-medium` (`500`) governs the rendered size.

---

## 5. Layout Architecture, Widths, Breakpoints, Margins & Paddings

### 5.1 Root Shell (`src/app/layout.tsx` & `src/components/DynamicWidth.tsx`)
- **`<body>` padding & sizing:**
  - `min-h-screen bg-background font-sans antialiased py-14 sm:py-24 px-6`
  - Top/bottom body padding: `56px` (`py-14`) on mobile, `96px` (`sm:py-24`) on `>=640px`.
  - Horizontal gutter: `24px` (`px-6`) on all screens.
- **`DynamicWidth` container:**
  - Default (Home, Diary list, Blog/Note/Research post, Gears, Chat): `mx-auto max-w-2xl` (`672px`).
  - Wide showcase routes (`/projects`, `/arts`): `mx-auto max-w-5xl` (`1024px`).
- **Main content vertical spacing wrapper:**
  - `<div className="w-full sm:mt-10 my-20">{children}</div>`
  - `my-20` (`80px` top/bottom) on mobile; `sm:mt-10` (`40px` top, `80px` bottom) on `>=640px`.
- **Home Page negative bottom margin:**
  - `<article className="-mb-16">` pulls the footer tighter to the closing paragraph on `/`.
- **Manual Scroll Restoration (`DynamicWidth`):**
  - Sets `window.history.scrollRestoration = "manual"`.
  - Stores `window.scrollY` in an in-memory `Map` for `/diary/blogs`, `/diary/notes`, `/diary/research`, and their `[slug]` detail pages so browser back/forward restores exact scroll position (re-applied over `requestAnimationFrame` + `50ms` + `150ms`), while direct link clicks reset scroll to `(0, 0)`.

### 5.2 Responsive Breakpoint Behavior Matrix

| Breakpoint | Shell & Nav | Diary / Notes | Projects / Arts / Gears | Floating Controls (`MagicToc`) |
| --- | --- | --- | --- | --- |
| `< 640px` (Base) | `py-14 px-6`; `my-20` content; absolute logo; mobile icon nav | `DiaryTabs` stacked (`flex-col`), rows stacked (`flex-col gap-[4px]`), GhostLabel `-inset-x-[24px]` | 1-col grid (`grid-cols-1`) | `MagicToc` inline/click-toggled (`-mt-10`), `grid-rows-[0fr]`/`[1fr]` |
| `sm` (`>= 640px`) | `sm:py-24`; `sm:mt-10` top margin | Same as base | Same as base | Same as base |
| `md` (`>= 768px`) | Desktop text nav + social icons visible (`hidden md:inline-flex`); mobile icon nav hidden | `DiaryTabs` horizontal (`md:flex-row`); rows horizontal (`md:flex-row gap-[12px]`); GhostLabel `md:-inset-x-[45px]` | 2-col grid (`md:grid-cols-2`), Projects `md:gap-12` | Same as base |
| `lg` (`>= 1024px`) | Same as `md` | Same as `md` | Projects & Arts expand to 3-col (`lg:grid-cols-3`); Gears stays 2-col | Same as `md` |
| `xl` (`>= 1280px`) | Brand logo switches to `xl:fixed` at top-left | Same as `md` | Same as `lg` | `MagicToc` becomes `xl:fixed` left rail (`left-[31px] top-24`), hover-activated |

### 5.3 Header / Navbar Geometry (`src/components/navbar.tsx`)
- **Logo mark (`/`):** `xl:fixed absolute top-[26.5px] left-6 z-50`, image `size-12 rounded-full` (`48px × 48px`). `top-[26.5px]` vertically aligns the `48px` mark with the `py-6` (`24px`) + `h-9` (`36px`) nav row.
- **Top header bar:** `absolute top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm`.
- **Nav inner container:** `mx-auto px-6 py-6 flex justify-between items-center`, right-aligned link cluster (`flex items-center w-full justify-end`).
- **Items:**
  - Nav routes (`NAV_ITEMS`): `Diary` (`/diary/blogs`, `Notebook`), `Projects` (`/projects`, `LightbulbIcon`), `Arts` (`/arts`, `Film`), `Gears` (`/gears`, `Cog`), `Chat` (`/chat`, `MessageSquare`).
  - Desktop nav (`hidden md:inline-flex`): `buttonVariants({ variant: "ghost" })` (`h-9 px-3 py-2`), `text-muted-foreground`.
  - Mobile nav (`md:hidden`): `buttonVariants({ variant: "ghost", size: "icon" })` (`h-9 w-9 rounded-full`), `h-5 w-5` (`20px`) Lucide icons.
  - Social icons (`hidden md:inline-flex`): Twitter (`FaXTwitter`), GitHub (`FiGithub`), RSS (`/feed.xml`, `RssIcon`), `h-5 w-5`.
  - `ModeToggle`: `variant="ghost" size="icon"` (`h-9 w-9 rounded-full px-2`), `SunIcon` / `MoonIcon` (`h-[1.2rem] w-[1.2rem]`, `text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200`).

### 5.4 Footer Geometry (`src/components/footer.tsx`)
- Wrapper: `mt-0 mx-auto mb-6 w-full max-w-2xl mdx opacity-50`
- Inner stack: `flex flex-col gap-8 slide-enter` (`32px` vertical gap), `--enter-stage: 20`.
- Action links above copyright:
  1. `<CommentOn />` (renders only on `/diary/blogs/*`, `/diary/research/*`, `/diary/notes/*`): `> Comment on X (Twitter)`
  2. `<GoBack />` (renders on every route except `/`): `> cd ..`
- Copyright: `text-sm text-muted-foreground` with `.prose-like-link` on `CC BY-NC-SA 4.0`.

### 5.5 Page-Specific Layout & Grid Templates

| Route | Container | Header Pattern | Body / Grid Pattern |
| --- | --- | --- | --- |
| `/` (Home) | `max-w-2xl` | Left-aligned `h1` + `mb-8`, `-mb-16` on `<article>` | MDX prose flow (`mt-6` paragraphs, `my-8` 50px `<hr>`, `<Timeline />`, `<SocialLink />` flex-wrap `gap-2`) |
| `/diary/blogs` & `/diary/research` | `max-w-2xl` | `DiaryTabs` (`flex md:flex-row flex-col gap-x-4 mb-16`) | Year markers (`relative mt-32`) + `<GhostLabel />` (`-inset-y-[105px] -inset-x-[24px] md:-inset-x-[45px]`) + `<BlogRow />` (`mb-4`, `gap-[4px] md:gap-[12px]`) |
| `/diary/notes` | `max-w-2xl` | `DiaryTabs` (`mb-16`) | Subject sections (`relative mt-16`) + `<SectionAnchorHeading />` (`mb-8 pb-1 border-b`) + `<NoteRow />` (`mb-4`) |
| `/diary/*/[slug]` (Post Detail) | `max-w-2xl` | `space-y-2 mb-12`, `h1` + `<time className="block text-muted-foreground/60">` (Notes append `&middot; {note.subject}`) | Floating `MagicToc` + `<Mdx />` or `<NotebookRenderer />` (`defaultShowCode` is `true` on Notes, `false` on Research) |
| `/projects` | `max-w-5xl` | Centered `h1` + `text-xl` desc (`space-y-2 mb-8`) + centered `100px` `<hr>` | Category blocks (`relative mt-40`) + `100px` Anton watermark (`-inset-y-[130px] -inset-x-[24px]`) + `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12` |
| `/arts` | `max-w-5xl` | Centered `h1` + `text-xl` desc (`space-y-2 mb-8`) + centered `100px` `<hr>` | Square photo grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 mt-12` (`4px` tight gap) |
| `/gears` | `max-w-2xl` | Centered `h1` + `text-xl` desc (`space-y-2 mb-8`) + centered `100px` `<hr>` | `grid grid-cols-1 md:grid-cols-2 gap-6 mt-12`, followed by `mt-12` MDX body |
| `/chat` | `max-w-2xl` | Left-aligned `h1` (`space-y-2 mb-8`) | MDX prose + `<CalCom />` buttons (`my-5`) + `>` blockquote |

### 5.6 MDX & Notebook Markdown Rhythm (`mdx-components.tsx` & `NotebookRenderer.tsx`)
- `h1`: `mt-12 scroll-m-20 text-2xl font-extrabold tracking-tight first:mt-0` (`48px` top)
- `h2`: `mt-10 scroll-m-20 text-xl font-extrabold tracking-tight first:mt-0` (`40px` top)
- `h3`: `mt-8 scroll-m-20 text-lg font-semibold tracking-tight first:mt-0` (`32px` top)
- `h4`: `mt-6 scroll-m-20 text-base font-semibold tracking-tight first:mt-0` (`24px` top)
- `h5`: `mt-4 scroll-m-20 text-sm font-semibold tracking-tight first:mt-0` (`16px` top)
- `h6`: `mt-4 scroll-m-20 text-sm font-medium tracking-tight text-muted-foreground first:mt-0` (`16px` top)
- `p`: `leading-7 text-muted-foreground [&:not(:first-child)]:mt-6` (`24px` top)
- `strong`: `font-bold text-foreground [&:not(:first-child)]:mt-6`
- `em`: `text-muted-foreground/70 [&:not(:first-child)]:mt-6`
- `del`: `text-muted-foreground/40 [&:not(:first-child)]:mt-6`
- `br`: `my-6`
- `ul` / `ol`: `my-6 ml-6 list-disc` / `list-decimal`; `li`: `text-muted-foreground [&:not(:first-child)]:mt-3`
- `blockquote`: `mt-6 border-l-4 pl-6 [&>*]:text-muted-foreground/60`
- `img`: `rounded-md border` (`loading="lazy" decoding="async"`)
- `hr`: `my-8 h-px w-[50px] mx-auto border-0 bg-border` (`50px × 1px` centered divider)
- `pre`: wrapper `relative group mb-4 mt-6`; `<pre>` `overflow-x-auto rounded-lg border py-4 px-0 dark:bg-[#121212] bg-[#FAFBFB]`
- `table`: wrapper `my-6 w-full overflow-y-auto`; `th`: `px-4 py-2 border-b text-sm text-foreground text-left font-bold`; `td`: `px-4 py-2 text-left text-sm text-muted-foreground`; `tr`: `m-0 border-b last:border-none p-0`
- `.katex-display` (in Notebook): `my-6 overflow-x-auto py-1`

---

## 6. Borders, Radii, Shadows & Scrollbars

### 6.1 Border Radius Conventions
- **`rounded-none` (`0px`):** `ArtCard` tiles (`4px`-gapped photo mosaic), `MagicToc` trigger button hit-area.
- **`rounded-sm` (`calc(var(--radius) - 4px)` = `4px`):** `BrandLink` pills, `BrandLink` `18px` inner icon, `SponsorButton`, `CalCom` button.
- **`rounded` (`4px`):** Inline `<code>`, copy button, `AlphabetNav` letter buttons, notebook output images.
- **`rounded-md` (`calc(var(--radius) - 2px)` = `6px`):** `ProjectRow` `56px` icon, `Button` (`default`, `sm`, `lg`), `Badge`, `Callout`, MDX `<img>`, notebook stream/error/raw output boxes.
- **`rounded-lg` (`var(--radius)` = `8px`):** `Card` (`GearCard`), `GearCard` image, `CodeBlock` `<pre>`, `CodeCellView` container, `MdxCard`, `MagicToc` nav panel, notebook rich output boxes.
- **`rounded-xl` (`12px`):** `ArtCard` floating glassmorphic caption drawer.
- **`rounded-full` (`9999px`):** Navbar logo (`size-12`), `Button` (`size="icon"`), `Avatar`.

### 6.2 Border Language
- Global base rule (`globals.css`): `* { @apply border-border; }`
- Hairline `1px` borders:
  - Code blocks & notebook cells: `border border-border` (cell header bar `border-b border-border/60`)
  - `SponsorButton`: `border border-border/80` (shifts to `*-400/10` on hover)
  - `ArtCard` fullscreen trigger: `border border-muted-foreground/40 hover:border-muted-foreground/60`
  - `SectionAnchorHeading`: `border-b` full-width underline under subject headings
  - `prose a` / `.prose-like-link`: `border-b pb-[1px]` (uses default `--border` color, transitions to `border-current` on hover)
- Thick accent border: `blockquote` (`border-l-4 pl-6`), `Callout` (`border border-l-4`).
- Dividers:
  - Page section divider (Projects, Arts, Gears): `h-0.5 w-[100px] border-t-0 bg-border` (`100px × 2px`)
  - Prose divider (`<hr>`): `h-px w-[50px] mx-auto border-0 bg-border` (`50px × 1px`)

### 6.3 Shadows
- Almost completely flat UI (`shadow-none` on `MagicToc` trigger).
- Minimal elevation only on shadcn `Button` (`shadow` / `shadow-sm`) and `MdxCard` (`shadow-md hover:shadow-lg`).

### 6.4 Scrollbars
- Firefox: `scrollbar-width: thin; scrollbar-color: hsl(var(--border)) transparent;`
- WebKit (Chrome/Safari): `width: 4px; height: 4px;`, track `hsl(var(--muted))`, thumb `hsl(var(--primary))` with `border-radius: 2px`.

---

## 7. Effects, Animations & Interactive Behaviors

### 7.1 Radial Top-Right Theme Toggle View Transition (`globals.css` + `mode-toggle.tsx`)
Clicking `ModeToggle` invokes `document.startViewTransition(() => flushSync(() => setTheme(nextTheme)))` (falling back to immediate `setTheme` if unsupported):
- **Duration:** `0.7s`
- **Easing (`--expo-out`):** 16-stop `linear(...)` exponential ease-out curve.
- **Mask Reveal:** Inline SVG `<radialGradient>` (`70%` solid white → `100%` transparent) anchored at `top right`, animating `mask-size` from `0` to `150vmax` (`@keyframes reveal-theme`). Old root sits at `z-index: -1`.

### 7.2 Staggered Content Entrance (`slide-enter` / `slide-enter-content`)
Wrapped in `@media (prefers-reduced-motion: no-preference)`:
- `@keyframes slide-enter`: `translateY(10px); opacity: 0;` → `translateY(0); opacity: 100;`
- **Timing:** `animation: slide-enter 1s both 1;`
- **Delay formula:** `calc(var(--enter-initial) + var(--enter-stage) * var(--enter-step))`
- **Defaults:** `--enter-stage: 0`, `--enter-step: 90ms`, `--enter-initial: 0ms`.
- **Automatic Child Stagger (`.slide-enter-content > *`):** `MdxWrapper` and `NotebookRenderer` wrap content in `.slide-enter-content`, assigning `--enter-stage: 1` through `20` via `:nth-child(1..20)`.
- **Explicit Overrides:** `Projects`, `Arts`, `Gears`, and `SpotlightGrid` override `--enter-step: 60ms` inline; `Footer` uses `--enter-stage: 20`.

### 7.3 Smooth Fade Appear (`.smooth-appear`)
- `@keyframes smooth-appear`: `opacity: 0` → `opacity: 1` over `0.5s ease-in-out`.

### 7.4 Interactive Hover, Click & Floating Micro-Effects

| Component | Resting State | Active / Hover State | Transition |
| --- | --- | --- | --- |
| **Prose Links (`a`, `.prose-like-link`)** | `border-b` (`--border`), `pb-[1px]`, `no-underline` | `border-current` | `transition-all duration-500 ease-in-out` |
| **List Rows (`BlogRow`, `NoteRow`, `ProjectRow`)** | `opacity-70` | `opacity-100` | `transition-opacity duration-300 ease-in-out` |
| **Project Icons** | `filter grayscale` | `group-hover:grayscale-0` | `transition-all duration-300` |
| **Heading `#` Anchors** | `opacity-0` | `group-hover:opacity-100` (also on click/touch; smooth scrolls & updates URL hash) | `transition-opacity` |
| **Sponsor Buttons** | `bg-background text-muted-foreground/70 border-border/80` + outline icon | Pastel `*-400/10` bg/border, `*-400` text + filled icon swap (`group-hover:hidden` / `group-hover:inline`) | Instant icon swap |
| **`BrandLink` Pills** | `bg-foreground/[6%] text-muted-foreground/80` | `bg-foreground/[10%] text-muted-foreground` | Default |
| **`CalCom` Trigger** | `border text-muted-foreground` | `hover:text-foreground hover:bg-foreground/[5%]` | `transition-all duration-300` |
| **`DiaryTabs`** | Inactive: `text-muted-foreground/40`; Active: `text-primary` | Inactive hover: `hover:text-primary/50` | `transition-colors duration-200` |
| **`ArtCard` Photo** | `scale-100`, SVG shimmer blur until `onLoad` (`opacity-0` → `100`) | On click (`isActive`): `scale-105` + spring drawer slides from `bottom: -15rem` to `0.75rem` (`stiffness: 200, damping: 23, duration: 0.3`) + preloads `100vw` modal image | `duration-500 ease-in-out` |
| **`ImageModal` Lightbox** | Closed (`Escape` or backdrop click closes) | Backdrop `bg-black/80 backdrop-blur-sm` (`0.25s easeOut`), image `scale: 0.9, y: 12` → `scale: 1, y: 0` (`0.35s`, `[0.16, 1, 0.3, 1]`); dual-layer cached + `100vw` fade (`duration-300`) | Framer Motion `AnimatePresence` |
| **Floating `MagicToc`** | Icon `text-foreground/25`, nav `grid-rows-[0fr] opacity-0` | Desktop (`>=1280px`) hover or click opens `grid-rows-[1fr] opacity-100` (`backdrop-blur-xl`), icon `text-foreground/60`; `IntersectionObserver` (`rootMargin: 0% 0% -80% 0%`) | `transition-[grid-template-rows,opacity] duration-500 ease-in-out` |
| **Scroll-to-Top FAB** | `opacity-0 pointer-events-none` | Appears when `window.scrollY > 300`: `opacity-100`, `fixed right-4 bottom-4 z-50` | `transition-opacity duration-300` |
| **Notebook Code Toggle FAB** | `fixed right-4 z-50` (`bottom-4`) | Shifts up to `bottom-16` when `scrollY > 300` to stack above Scroll-to-Top FAB | `transition-all duration-300` |

---

## 8. Component Catalog & Exact Patterns

### 8.1 Core UI Primitives (`src/components/ui/`)
- **`Button` (`button.tsx`):** `inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50`
  - Variants: `default` (`bg-primary text-primary-foreground shadow hover:bg-primary/90`), `destructive`, `outline` (`border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground`), `secondary` (`bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80`), `ghost` (`hover:text-accent-foreground`), `link` (`text-primary underline-offset-4 hover:underline`).
  - Sizes: `default` (`h-9 px-3 py-2`), `sm` (`h-8 rounded-md px-3 text-xs`), `lg` (`h-10 rounded-md px-8`), `icon` (`h-9 w-9 rounded-full`).
- **`Badge` (`badge.tsx`):** `inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors`.
- **`Card` (`card.tsx`):** `rounded-lg bg-card text-card-foreground` (no default border or shadow — consumers opt in).
- **`Separator` (`separator.tsx`):** `shrink-0 bg-border` (`h-[1px] w-full` or `h-full w-[1px]`).
- **`Tooltip` (`tooltip.tsx`):** `TooltipProvider delayDuration={0}`, `TooltipContent` `z-50 rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95`.
- **`Avatar` (`avatar.tsx`):** `relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full`.

### 8.2 Portfolio & Editorial Components
- **`BrandLink` (`BrandLink.tsx`):**
  ```tsx
  className="inline-flex items-center align-middle gap-[5px] font-roboto rounded-sm px-[6px] text-muted-foreground/80 hover:text-muted-foreground !border-none bg-foreground/[6%] hover:bg-foreground/[10%] my-[2px]"
  ```
  - Inner icon: `size-[18px] shrink-0 overflow-hidden rounded-sm`, `Image` `18×18 object-cover`.
- **`SocialLink` (`SocialLink.tsx`):**
  ```tsx
  className="flex items-center space-x-1 prose-like-link w-fit"
  ```
  - Renders `react-icons/fa` / `fa6` icon + `capitalize` label (`twitter`, `github`, `linkedin`, etc.).
- **`Timeline` (`Timeline.tsx`):**
  ```tsx
  <div className="space-y-2">
    <div className="flex items-start">
      <div className="w-[75px] flex-shrink-0 font-sans font-semibold">{year}</div>
      <div className="flex-grow max-w-full font-sans text-muted-foreground"><p>{description}</p></div>
    </div>
  </div>
  ```
- **`GhostLabel` (`GhostLabel.tsx` & `projects/page.tsx`):**
  - Diary years: `mdx absolute -inset-y-[105px] -inset-x-[24px] md:-inset-x-[45px] flex text-[130px] font-semibold -z-0 opacity-[6%] font-anton pointer-events-none select-none`
  - Project categories: `mdx overflow-hidden text-[100px] leading-[0.95] font-semibold font-anton opacity-[6%] absolute -inset-y-[130px] -inset-x-[24px] pointer-events-none select-none`
- **`SectionAnchorHeading` (`section-anchor-heading.tsx`):**
  - `group text-2xl font-extrabold mb-8 pb-1 relative z-10 tracking-tight mdx gap-2 flex border-b`
- **`BlogRow` & `NoteRow`:**
  - `group flex flex-col md:flex-row items-start md:items-center gap-[4px] md:gap-[12px] w-full opacity-70 hover:opacity-100 transition-opacity duration-300 ease-in-out mb-4`
  - Date formats: `MMM dd` in `BlogRow`, `MMM dd, yyyy` in `NoteRow`.
- **`ProjectRow` (inline in `src/app/projects/page.tsx`):**
  - `group flex items-center space-x-[18px] w-full opacity-70 hover:opacity-100 transition-opacity duration-300 relative`
  - `size-14 rounded-md` icon (`grayscale` → `grayscale-0`), `leading-[0.9]` title + `—` + `text-sm` description, `opacity-50 text-xs my-[5px]` dot-separated sorted tech list.
- **`GearCard` (`GearCard.tsx`):**
  - `<Card className="overflow-hidden transition-transform duration-300 ease-in-out">`, `pt-[52.63%]` image container (`rounded-lg`, SVG shimmer blur), centered `CardFooter` (`p-4`, `font-semibold text-lg`, `text-sm text-muted-foreground mt-1`).
- **`ArtCard` & `ImageModal` (`ArtCard.tsx`, `ArtGalleryClient.tsx`, `ImageModal.tsx`):**
  - Square (`pt-[100%]`) `rounded-none` cards inside `gap-1` (`4px`) 3-col grid; clicking toggles the `rounded-xl p-[1rem] bg-background/70 backdrop-blur-xl` drawer with `RiMapPin2Fill` location, `MdCamera` device, `FaCalendar` date (`text-[10px]`), and `MdFullscreen` button (`bottom-4 right-4 p-1 rounded-lg border border-muted-foreground/40`).
- **`CalCom` (`CalCom.tsx`):**
  - `flex w-fit items-center gap-1.5 border rounded-sm px-3 py-2 my-5 text-muted-foreground hover:text-foreground transition-all duration-300 hover:bg-foreground/[5%] text-sm` with `Calendar` (`h-4 w-4`).
- **`MdxCard` (`mdx-card.tsx`):**
  - `group relative rounded-lg border p-6 shadow-md transition-shadow hover:shadow-lg` (`disabled` adds `cursor-not-allowed opacity-60`).
- **`Callout` (`callout.tsx`):**
  - `my-6 flex items-start rounded-md border border-l-4 p-4`, `icon && <span className="mr-4 text-2xl">{icon}</span>`.
- **`TweetCard` & `SpotlightGrid` (`TweetCard.tsx`, `TweetCard.module.css`, `SpotlightGrid.tsx`):**
  - `react-masonry-css` (`default: 3, 1100: 2, 700: 1`, `flex w-auto mt-6`, `px-0 sm:px-2` columns); `.customTweet` sets `--tweet-body-font-size: 0.9rem`, `--tweet-header-font-size: 0.95rem`, and video `max-height: 300px; object-fit: contain`.
- **`AlphabetNav` (`alphabet-nav.tsx`):**
  - `top-0 w-full flex justify-evenly gap-0.5 py-2 text-xs mb-16`, `w-5 h-5 rounded flex items-center justify-center transition-colors hover:bg-muted`.
- **`Footer` Terminal Prompts (`CommentOn` & `GoBack`):**
  - `CommentOn`: `> Comment on X (Twitter)` (`>` in `font-mono`, `Comment on` in `text-muted-foreground`, `X (Twitter)` with `.prose-like-link`).
  - `GoBack`: `> cd ..` (`font-medium font-mono gap-2`, `>` in `text-muted-foreground`, `cd ..` with `.prose-like-link`).
- **`CodeBlock` & `NotebookRenderer` (`mdx-components.tsx` & `NotebookRenderer.tsx`):**
  - MDX `CodeBlock`: `rounded-lg border py-4 px-0 dark:bg-[#121212] bg-[#FAFBFB]`, copy button `top-5 right-4`.
  - Notebook `CodeCellView`: `rounded-lg border border-border overflow-hidden dark:bg-[#121212] bg-[#FAFBFB]`, header bar `px-3.5 py-1.5 border-b border-border/60 bg-muted/30 text-xs`, collapsible `In [N]:` + lowercase language + copy button (`h-3.5 w-3.5`).
  - Notebook `NotebookOutputView`: handles `stream` (`stdout` neutral light box vs `stderr` amber box), `error` (red box + traceback), `imageData` (PNG/JPEG/WEBP in white card), `svg` (white card), `html` (pandas DataFrame table with `[&_style]:hidden`, `border-[#e5e5e5] bg-[#FAFBFB]`), `markdownHtml` (`NOTEBOOK_MARKDOWN_CLASSES`), `json`, plain `text`, and `raw` cells (`font-mono text-xs text-muted-foreground`).
- **Brand Mark & Dynamic OG (`me-icon.svg`, `icon.svg`, `api/og/route.tsx`):**
  - Calligraphic `"gv"` path on `115 × 115` viewBox (`scale(0.072, -0.072)`).
  - OG card: `1200 × 630`, `#030303` solid bg, `80px` padding, `130 × 130` white monogram, `40px` gap, author (`40px`, `gray`), title (`50px`, `lineHeight: 1.2`, `letterSpacing: "-3px"`, `white`, `Inter`).

---

## 9. Implementation Guardrails for Replicating Agents

### Do This (Signature DNA)
- **Always** default to dark mode (`0 0% 2%` / `#050505`) with a pure white light mode (`0 0% 100%` / `#FFFFFF`) and the `0.7s` top-right radial View Transitions theme reveal.
- **Always** pair `Source Serif 4` (UI/prose), `Anton` (`opacity-[6%]` background watermarks), `Roboto Condensed` (inline brand pills), and `DM Mono` (code & terminal controls `> cd ..`).
- **Always** constrain reading views to `max-w-2xl` (`672px`) and expand only visual grids (`/projects`, `/arts`) to `max-w-5xl` (`1024px`).
- **Always** build hierarchy via opacity steps (`opacity-70 hover:opacity-100`, `text-muted-foreground`, `opacity-50`, `/40`, `/60`) and `1px` hairline borders.
- **Always** animate content blocks in with `slide-enter` / `slide-enter-content` (`10px` upward fade, `90ms` or `60ms` stagger, honoring `prefers-reduced-motion`).
- **Always** style prose links with subtle bottom borders (`border-b pb-[1px]`) that brighten to `border-current` over `500ms`.

### Avoid This (Anti-Patterns)
- **Never** add hero gradient blobs, glassmorphism cards on main reading pages, neon glow shadows, or colorful primary CTA buttons.
- **Never** put heavy drop shadows (`shadow-xl`, `shadow-2xl`) on list items, cards, or navbars.
- **Never** use colored text for body copy or headings; keep typography neutral (`foreground` & `muted-foreground`).
- **Never** use large pill radii (`rounded-2xl`, `rounded-3xl`) on standard cards or buttons — keep radii tight (`rounded-sm` `4px`, `rounded-md` `6px`, `rounded-lg` `8px`, or `rounded-none` `0px` for photo grids).
- **Never** wrap standard pages in multi-column dashboards; keep the single-column editorial rhythm with generous vertical breathing room (`py-14 sm:py-24`, `my-20`, `mt-32`/`mt-40` section breaks).

---

## 10. Ready-to-Copy Core Reference Configs

Use these verbatim starter configs to bootstrap a matching site immediately.

### 10.1 `tailwind.config.ts`
```ts
import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      scrollbar: {
        thin: "4px",
        thumb: "hsl(var(--background))",
        track: "hsl(var(--background))",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.serif],
        anton: ["var(--font-anton)", ...fontFamily.sans],
        roboto: ["var(--font-roboto)", ...fontFamily.sans],
        mono: ["var(--font-dm-mono)", ...fontFamily.mono],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;

export default config;
```

### 10.2 `src/app/globals.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 2%;
    --card: 0 0% 100%;
    --card-foreground: 210 11.1% 3.53%;
    --popover: 0 0% 100%;
    --popover-foreground: 210 11.1% 3.53%;
    --primary: 0 0% 9%;
    --primary-foreground: 0 0% 98%;
    --secondary: 0 0% 96.1%;
    --secondary-foreground: 0 0% 9%;
    --muted: 0 0% 96.1%;
    --muted-foreground: 0 0% 38%;
    --accent: 0 0% 96.1%;
    --accent-foreground: 0 0% 9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 89.8%;
    --input: 0 0% 89.8%;
    --ring: 0 0% 3.9%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 0 0% 2%;
    --foreground: 0 0% 100%;
    --card: 210 11.1% 3.53%;
    --card-foreground: 0 0% 98%;
    --popover: 210 11.1% 3.53%;
    --popover-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 0 0% 9%;
    --secondary: 0 0% 14.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 70%;
    --accent: 0 0% 14.9%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
    --ring: 0 0% 83.1%;
  }
}

@layer base {
  * {
    @apply border-border;
    scrollbar-width: thin;
    scrollbar-color: hsl(var(--border)) transparent;
  }
  body {
    @apply bg-background text-foreground font-normal;
  }
  .prose a,
  .prose-like-link {
    @apply border-b no-underline pb-[1px] transition-all duration-500 ease-in-out;
  }
  .prose a:hover,
  .prose-like-link:hover {
    @apply border-current;
  }

  *::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
  *::-webkit-scrollbar-track {
    background: hsl(var(--muted));
  }
  *::-webkit-scrollbar-thumb {
    background-color: hsl(var(--primary));
    border-radius: 2px;
  }
}

table {
  @apply border-collapse;
}

h3 code {
  @apply !text-lg md:!text-xl;
}
pre {
  @apply !px-0 rounded-lg overflow-x-auto py-4;
}
pre [data-line] {
  @apply px-4;
}
code {
  @apply text-sm md:text-base !leading-normal rounded px-1 break-words;
  &::before,
  &::after {
    content: "`";
  }
}
pre code {
  @apply border-0 px-0 font-medium;
  &::before,
  &::after {
    content: none;
  }
}
pre > code {
  counter-reset: line;
}
code[data-theme*=" "],
code[data-theme*=" "] span {
  color: var(--shiki-light);
  background-color: #fafbfb;
}
.dark code[data-theme*=" "],
.dark code[data-theme*=" "] span {
  color: var(--shiki-dark);
  background-color: var(--shiki-dark-bg);
}
code[data-line-numbers] {
  counter-reset: line;
}
code[data-line-numbers] > [data-line]::before {
  counter-increment: line;
  content: counter(line);
  @apply inline-block w-4 mr-4 text-right text-gray-500;
}
code {
  counter-reset: line;
}

::selection {
  background: #8884;
}

@keyframes slide-enter {
  0% {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 100;
  }
}

@media (prefers-reduced-motion: no-preference) {
  [slide-enter],
  .slide-enter,
  .slide-enter-content > * {
    --enter-stage: 0;
    --enter-step: 90ms;
    --enter-initial: 0ms;
    animation: slide-enter 1s both 1;
    animation-delay: calc(
      var(--enter-initial) + var(--enter-stage) * var(--enter-step)
    );
  }
  /* Repeat :nth-child(1) through :nth-child(20) setting --enter-stage: 1 .. 20 */
}

@keyframes smooth-appear {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
.smooth-appear {
  animation: smooth-appear 0.5s ease-in-out;
}

:root {
  --expo-out: linear(
    0 0%, 0.1684 2.66%, 0.3165 5.49%,
    0.446 8.52%, 0.5581 11.78%,
    0.6535 15.29%, 0.7341 19.11%,
    0.8011 23.3%, 0.8557 27.93%,
    0.8962 32.68%, 0.9283 38.01%,
    0.9529 44.08%, 0.9711 51.14%,
    0.9833 59.06%, 0.9915 68.74%, 1 100%
  );
}

::view-transition-group(root) {
  animation-duration: 0.7s;
  animation-timing-function: var(--expo-out);
}

::view-transition-new(root) {
  mask: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><radialGradient id="g" cx="0.5" cy="0.5" r="0.5"><stop offset="70%" stop-color="white" stop-opacity="1"/><stop offset="100%" stop-color="white" stop-opacity="0"/></radialGradient></defs><circle cx="40" cy="0" r="40" fill="url(%23g)"/></svg>') top right / 0 no-repeat;
  mask-origin: content-box;
  animation: reveal-theme 0.7s both;
  transform-origin: top right;
  -webkit-mask: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><radialGradient id="g" cx="0.5" cy="0.5" r="0.5"><stop offset="70%" stop-color="white" stop-opacity="1"/><stop offset="100%" stop-color="white" stop-opacity="0"/></radialGradient></defs><circle cx="40" cy="0" r="40" fill="url(%23g)"/></svg>') top right / 0 no-repeat;
  -webkit-mask-origin: content-box;
}

::view-transition-old(root),
.dark::view-transition-old(root) {
  animation: reveal-theme 0.7s both;
  transform-origin: top right;
  z-index: -1;
}

@keyframes reveal-theme {
  from {
    mask-size: 0;
    -webkit-mask-size: 0;
  }
  to {
    mask-size: 150vmax;
    -webkit-mask-size: 150vmax;
  }
}
```

### 10.3 Root Font & Layout Shell (`src/app/layout.tsx`)
```tsx
import {
  Source_Serif_4 as FontSans,
  Roboto_Condensed,
  DM_Mono,
  Anton,
} from "next/font/google";

const fontAnton = Anton({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const fontRoboto = Roboto_Condensed({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

const fontSans = FontSans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-sans",
});

const fontDMMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-dm-mono",
});

// <body>:
// className={cn(
//   "min-h-screen bg-background font-sans antialiased py-14 sm:py-24 px-6",
//   fontSans.variable,
//   fontAnton.variable,
//   fontRoboto.variable,
//   fontDMMono.variable,
// )}
// <ThemeProvider attribute="class" defaultTheme="dark">
//   <TooltipProvider delayDuration={0}>
//     <NextTopLoader showSpinner={false} crawlSpeed={10} color="#5f5f5f" height={2} />
//     <Navbar />
//     <DynamicWidth>
//       <div className="w-full sm:mt-10 my-20">{children}</div>
//     </DynamicWidth>
//     <Footer />
//   </TooltipProvider>
// </ThemeProvider>
```
