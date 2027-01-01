import type { CSSProperties, ReactNode } from "react";

/**
 * The celebration library: small flat shapes on a 32x32 grid.
 *
 * Lines use the site's foreground colour. Accents read --t1 and --t2, which the
 * festival's `tint` sets, so one shape can serve several festivals.
 */
const T1 = "var(--t1, currentColor)";
const T2 = "var(--t2, var(--t1, currentColor))";

const around = (count: number, draw: (angle: number) => ReactNode) =>
  Array.from({ length: count }, (_, i) => draw((360 / count) * i));

const leaf = "M16 3C23 10 23 21 16 29C9 21 9 10 16 3Z";

const shapes = {
  // Light and fire
  diya: (
    <>
      <path d="M16 4c4 5 4 9 0 11c-4-2-4-6 0-11Z" fill={T1} stroke="none" />
      <path d="M3 17c6 3 20 3 26 0c-1 7-6 11-13 11S4 24 3 17Z" />
      <path d="M9 22c4 2 10 2 14 0" stroke={T2} />
    </>
  ),
  sparkler: (
    <>
      <path d="M5 29L18 14" />
      {around(8, (a) => (
        <path key={a} d="M20 9V4" stroke={T1} transform={`rotate(${a} 20 12)`} />
      ))}
    </>
  ),
  bonfire: (
    <>
      <path d="M16 3c7 7 8 12 5 18H11C8 16 11 13 13 10c1 2 2 3 2 3c2-3 2-6 1-10Z" fill={T1} stroke="none" />
      <path d="M6 28l20-5M6 23l20 5" />
    </>
  ),
  flame: (
    <>
      <path d="M16 2c8 8 10 14 7 20c-2 5-12 5-14 0c-2-5 0-8 3-12c1 2 2 3 3 4c2-4 2-8 1-12Z" fill={T1} stroke="none" />
      <path d="M16 17c4 4 4 7 0 9c-4-2-4-5 0-9Z" fill={T2} stroke="none" />
    </>
  ),
  kandil: (
    <>
      <path d="M16 1v4M16 5l8 5v8l-8 5l-8-5v-8Z" />
      <path d="M16 5l8 5v8l-8 5l-8-5v-8Z" fill={T1} fillOpacity=".55" stroke="none" />
      <path d="M8 10l16 8M24 10L8 18M16 5v18" />
      <path d="M11 21v9M16 23v8M21 21v9" stroke={T2} />
    </>
  ),
  sun: (
    <>
      <circle cx="16" cy="16" r="7" fill={T1} stroke="none" />
      {around(12, (a) => (
        <path key={a} d={a % 60 ? "M16 6V4" : "M16 6V1"} stroke={T2} transform={`rotate(${a} 16 16)`} />
      ))}
    </>
  ),
  spark: (
    <>
      {around(8, (a) => (
        <path key={a} d={a % 90 ? "M16 9V6" : "M16 10V2"} stroke={a % 90 ? "currentColor" : T1} transform={`rotate(${a} 16 16)`} />
      ))}
    </>
  ),
  lantern: (
    <>
      <path d="M16 2v4M11 10l5-4l5 4M9 10h14l-2 15H11Z M10 29h12" />
      <path d="M16 13c3 4 3 6 0 8c-3-2-3-4 0-8Z" fill={T2} stroke="none" />
    </>
  ),
  redLantern: (
    <>
      <ellipse cx="16" cy="14" rx="11" ry="8.5" fill={T1} fillOpacity=".8" stroke="none" />
      <path d="M16 2v3M12 5.5h8M12 22.500h8M16 23v7M13 24v4M19 24v4" />
      <path d="M16 5.500v17M11 7c-3 4-3 10 0 14M21 7c3 4 3 10 0 14" stroke={T2} />
    </>
  ),

  // A paper sky lantern, lit from below by its own flame.
  skyLantern: (
    <>
      <path d="M10 25L6 11C5 5 10 2 16 2s11 3 10 9l-4 14Z" fill={T1} fillOpacity=".4" stroke={T1} />
      <path d="M13 25L11.500 11C11 6 13 3 16 2M19 25l1.500-14C21 6 19 3 16 2" stroke={T1} strokeOpacity=".6" />
      <path d="M10 25c3 1.500 9 1.500 12 0" />
      <path d="M16 18c3 3.500 3 6 0 8c-3-2-3-4.500 0-8Z" fill={T2} stroke="none" />
    </>
  ),
  firecracker: (
    <>
      <g transform="rotate(25 16 18)">
        <path d="M11 11h10v18H11Z" fill={T2} fillOpacity=".55" stroke={T2} />
        <path d="M11 15h10M11 25h10" stroke={T1} />
        <path d="M16 11c0-3 1-4 3-5" />
      </g>
      {around(8, (a) => (
        <path key={a} d="M24 3V1" stroke={T1} transform={`rotate(${a} 24 6)`} />
      ))}
    </>
  ),

  // Flowers and leaves
  marigold: (
    <>
      {around(10, (a) => (
        <circle key={a} cx="16" cy="6.5" r="3.6" stroke={T1} transform={`rotate(${a} 16 16)`} />
      ))}
      {around(6, (a) => (
        <circle key={a} cx="16" cy="11.5" r="2.6" stroke={T1} transform={`rotate(${a} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="2.5" fill={T1} stroke="none" />
    </>
  ),
  blossom: (
    <>
      {around(5, (a) => (
        <path key={a} d="M16 14C11 10 12 4 16 4S21 10 16 14Z" transform={`rotate(${a} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="2" fill={T2} stroke="none" />
    </>
  ),
  lotus: (
    <>
      <path d="M16 5c6 6 6 15 0 21c-6-6-6-15 0-21Z" fill={T1} fillOpacity=".5" stroke={T1} />
      <path d="M10 9C6 16 9 23 16 26C23 23 26 16 22 9M4 14c0 8 5 12 12 12s12-4 12-12c-3 0-5 1-7 3M4 14c3 0 5 1 7 3" stroke={T1} />
      <path d="M8 29h16" stroke={T2} />
    </>
  ),
  pipal: (
    <>
      <path d="M16 31c0-4 0-5-1-7C7 22 3 16 5 10c2-5 8-5 11-1c3-4 9-4 11 1c2 6-2 12-10 14" stroke={T2} />
      <path d="M16 9v15M16 15l6-3M16 15l-6-3M16 20l5-3M16 20l-5-3" />
    </>
  ),
  pookalam: (
    <>
      <circle cx="16" cy="16" r="13.5" />
      {around(8, (a) => (
        <path key={a} d="M16 12C12 9 13 4 16 4S20 9 16 12Z" fill={a % 90 ? "none" : T1} stroke={a % 90 ? T2 : T1} transform={`rotate(${a} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="3" fill={T1} stroke="none" />
    </>
  ),
  mangoLeaf: (
    <>
      <path d={leaf} stroke={T2} />
      <path d="M16 6v24M16 13l4-3M16 13l-4-3M16 19l4-3M16 19l-4-3" />
    </>
  ),
  bananaLeaf: (
    <>
      <path d="M16 2C27 9 26 23 16 29C6 23 5 9 16 2Z" stroke={T2} />
      <path d="M16 2v29M16 12l7-4M16 12l-7-4M16 18l8-4M16 18l-8-4M16 24l6-4M16 24l-6-4" />
    </>
  ),
  belLeaf: (
    <>
      <path d="M16 3c5 5 5 11 0 16c-5-5-5-11 0-16Z" fill={T1} fillOpacity=".35" stroke={T1} />
      <path d="M16 19c-7 1-11-2-13-7c7-1 11 2 13 7ZM16 19c7 1 11-2 13-7c-7-1-11 2-13 7Z" stroke={T1} />
      <path d="M16 8v22" />
    </>
  ),
  shamiLeaf: (
    <>
      <path d="M16 3v27" />
      {[7, 12, 17, 22].map((y) => (
        <g key={y} stroke={T1}>
          <ellipse cx="10.5" cy={y} rx="4" ry="1.7" transform={`rotate(20 10.5 ${y})`} />
          <ellipse cx="21.5" cy={y} rx="4" ry="1.7" transform={`rotate(-20 21.5 ${y})`} />
        </g>
      ))}
    </>
  ),
  durva: (
    <>
      <path d="M16 30C16 20 16 12 16 3M16 30C14 20 11 13 5 8M16 30C18 20 21 13 27 8" stroke={T2} />
      <path d="M12 26h8" />
    </>
  ),
  pine: (
    <>
      <path d="M16 3v27" />
      <path d="M16 9l5-4M16 9l-5-4M16 15l7-5M16 15l-7-5M16 21l8-5M16 21l-8-5M16 27l7-5M16 27l-7-5" stroke={T2} />
    </>
  ),
  dryLeaf: (
    <>
      <path d="M16 3l3 6l6-2l-2 7l5 3l-8 6h-8l-8-6l5-3l-2-7l6 2Z" stroke={T1} />
      <path d="M16 10v20M16 20l5-5M16 20l-5-5" />
    </>
  ),
  wheat: (
    <>
      <path d="M16 8v22" />
      <path d="M16 2c3 3 3 5 0 8c-3-3-3-5 0-8Z" fill={T1} stroke="none" />
      {[10, 15, 20].map((y) => (
        <g key={y} fill={T1} stroke="none">
          <path d={`M17 ${y + 4}c0-4 2-6 6-6c0 4-2 6-6 6Z`} />
          <path d={`M15 ${y + 4}c0-4-2-6-6-6c0 4 2 6 6 6Z`} />
        </g>
      ))}
    </>
  ),
  sugarcane: (
    <>
      <path d="M13 30V9h6v21M13 16h6M13 23h6" />
      <path d="M16 9C15 5 11 3 6 4M16 9C17 5 21 3 26 4M16 9V2" stroke={T2} />
    </>
  ),
  rosePetal: <path d="M5 13C8 3 24 3 27 13C25 23 19 27 16 28C13 27 7 23 5 13ZM9 14c4-4 10-4 14 0" stroke={T1} />,

  // Things people play, make and carry
  kite: (
    <>
      <path d="M16 2L27 13L16 25L5 13Z" />
      <path d="M16 2L27 13H5Z" fill={T1} fillOpacity=".75" stroke="none" />
      <path d="M16 2v23M5 13c7-4 15-4 22 0" />
      <path d="M16 25l-3 5h6Z" stroke={T2} />
    </>
  ),
  paperKite: (
    <>
      <path d="M16 2L27 13L16 25L5 13Z" />
      <path d="M16 2v23M5 13c7-4 15-4 22 0M16 25c-4 2 4 3 0 6" />
    </>
  ),
  firki: (
    <>
      <path d="M2 16h5M25 16h5M7 8v16M25 8v16" />
      <path d="M8 11h16v10H8ZM12 11l-3 10M17 11l-3 10M22 11l-3 10" stroke={T2} />
    </>
  ),
  tricolour: (
    <>
      <path d="M3 11c9-9 17 9 26 0" stroke={T1} strokeWidth="3.5" />
      <path d="M3 16c9-9 17 9 26 0" strokeWidth="1.5" />
      <path d="M3 21c9-9 17 9 26 0" stroke={T2} strokeWidth="3.5" />
    </>
  ),
  streamer: (
    <path d="M4 6c6-4 9 2 5 5s-1 9 5 5s9 2 5 5s-1 8 7 6" stroke={T1} strokeWidth="2.2" />
  ),
  gulal: (
    <g fill={T1} stroke="none">
      <circle cx="16" cy="16" r="9" fillOpacity=".45" />
      <circle cx="10" cy="13" r="6" fillOpacity=".35" />
      <circle cx="21" cy="12" r="6.5" fillOpacity=".35" />
      <circle cx="19" cy="21" r="6" fillOpacity=".35" />
      <circle cx="3.5" cy="21" r="1.2" />
      <circle cx="28.5" cy="20" r="1" />
      <circle cx="12" cy="28" r="1.2" />
      <circle cx="15" cy="3" r="1" />
    </g>
  ),
  splash: (
    <>
      <path d="M16 7c2 3 3 1 6 1s2 3 1 5s4 2 4 5s-4 2-5 4s0 4-3 4s-2-3-4-3s-4 2-6 0s1-4 0-6s-4-2-3-5s4-1 5-2s0-5 5-3Z" fill={T1} fillOpacity=".7" stroke="none" />
      <circle cx="27" cy="6" r="1.6" fill={T1} stroke="none" />
      <circle cx="5" cy="27" r="1.6" fill={T1} stroke="none" />
    </>
  ),
  pichkari: (
    <>
      <path d="M8 27L21 14M12 30L25 17M8 27l4 3M21 14l4 3M10 28l-5 3" />
      <path d="M24 15l3-3M27 8l1-4M30 11h1" stroke={T1} />
    </>
  ),
  gada: (
    <>
      <path d="M13 17L4 28M15 19L5 29" />
      <circle cx="19" cy="12" r="8" stroke={T1} />
      <path d="M13 7c5 2 9 6 11 11M17 4c4 2 8 6 10 10M25 6l3-3" stroke={T1} />
    </>
  ),
  chariot: (
    <>
      <path d="M16 2v3M7 20C7 11 11 6 16 5c5 1 9 6 9 15Z" />
      <path d="M12 20C12 12 14 7 16 5c2 2 4 7 4 15" stroke={T1} />
      <path d="M4 20h24v4H4Z" stroke={T2} />
      <circle cx="10" cy="27" r="3" />
      <circle cx="22" cy="27" r="3" />
    </>
  ),
  mountain: (
    <>
      <path d="M1 27L12 8l6 10l4-6l9 15Z" />
      <path d="M8.5 14l3.5-6l4 6.500l-2.5 1.500l-2-2l-1.5 2Z" fill={T1} stroke="none" />
      <path d="M1 30h30" stroke={T2} />
    </>
  ),
  rocket: (
    <>
      <path d="M16 2c6 5 7 12 5 19H11C9 14 10 7 16 2Z" />
      <circle cx="16" cy="11" r="2.5" stroke={T1} />
      <path d="M11 15l-5 7l5-1M21 15l5 7l-5-1" />
      <path d="M13 24c0 3 1 5 3 7c2-2 3-4 3-7Z" fill={T1} stroke="none" />
    </>
  ),
  flask: (
    <>
      <path d="M12 3h8M13 3v9L5 26c-1 2 0 3 2 3h18c2 0 3-1 2-3L19 12V3" />
      <path d="M9 21h14l3 6H6Z" fill={T1} fillOpacity=".7" stroke="none" />
      <circle cx="17" cy="16" r="1.2" fill={T2} stroke="none" />
    </>
  ),
  book: (
    <>
      <path d="M16 8C12 5 7 5 3 6v19c4-1 9-1 13 2c4-3 9-3 13-2V6c-4-1-9-1-13 2ZM16 8v19" />
      <path d="M7 11c2 0 4 0 5 1M7 16c2 0 4 0 5 1M25 11c-2 0-4 0-5 1M25 16c-2 0-4 0-5 1" stroke={T1} />
    </>
  ),
  pencil: (
    <>
      <path d="M4 28l2-8L22 4l6 6L12 26Z" />
      <path d="M19 7l6 6M6 20l6 6" stroke={T1} />
    </>
  ),
  balloon: (
    <>
      <path d="M16 2c6 0 9 5 9 10s-4 10-9 10s-9-5-9-10s3-10 9-10Z" fill={T1} fillOpacity=".6" stroke={T1} />
      <path d="M14 24.500l2-2.500l2 2.500ZM16 25c-3 2 3 4 0 7" />
    </>
  ),
  akshar: (
    <path d="M5 7h22M22 7v21M6 12c2-3 8-2 8 2c0 3-3 3-5 3c3 0 6 1 6 5c0 5-7 6-10 2M15 17h7" stroke={T1} strokeWidth="2.5" />
  ),
  rakhi: (
    <>
      <path d="M1 16c3-3 5 3 8 0M23 16c3-3 5 3 8 0" stroke={T1} />
      {around(8, (a) => (
        <circle key={a} cx="16" cy="10.5" r="2" transform={`rotate(${a} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="4" fill={T1} stroke="none" />
      <circle cx="16" cy="16" r="1.5" fill={T2} stroke="none" />
    </>
  ),
  silkThread: <path d="M3 10c6-5 8 9 13 5s5-9 13-3M3 15c6-5 8 9 13 5s5-9 13-3" stroke={T1} />,
  feather: (
    <>
      <path d="M16 31C17 24 16 20 16 15" />
      <path d="M16 2C25 6 25 17 16 21C7 17 7 6 16 2Z" stroke={T1} />
      <path d="M15 23l-5 2M17 23l5 2M15.5 26l-4 2M16.5 26l4 2" stroke={T1} />
      <circle cx="16" cy="12" r="5" fill={T2} fillOpacity=".8" stroke="none" />
      <circle cx="16" cy="12.5" r="2.7" fill={T1} stroke="none" />
    </>
  ),
  flute: (
    <>
      <path d="M3 27L26 4l2 2L5 29Z" />
      <path d="M11 21h.01M15 17h.01M19 13h.01M23 9h.01" strokeWidth="2" />
      <path d="M8 24c3 1 4 4 2 7M8 24c4 0 6 2 6 5" stroke={T2} />
    </>
  ),
  matki: (
    <>
      <path d="M10 7h12M11 7c0 3-7 5-7 12c0 6 5 10 12 10s12-4 12-10c0-7-7-9-7-12" />
      <path d="M5 17l4 3l3.5-3l3.5 3l3.5-3l3.5 3l4-3" stroke={T2} />
    </>
  ),
  modak: (
    <>
      <path d="M16 3c1 6 12 10 12 18c0 5-5 7-12 7S4 26 4 21C4 13 15 9 16 3Z" />
      <path d="M16 8c-4 6-6 11-5 19M16 8c4 6 6 11 5 19M16 8v20" stroke={T1} />
    </>
  ),
  dandiya: (
    <>
      <path d="M5 4l22 22M27 4L5 26" strokeWidth="2.5" />
      <path d="M8 7l3 3M21 20l3 3" stroke={T1} strokeWidth="2.5" />
      <path d="M24 7l-3 3M11 20l-3 3" stroke={T2} strokeWidth="2.5" />
      <path d="M27 26l2 4M27 26l-1 4M5 26l-2 4M5 26l1 4" stroke={T1} />
    </>
  ),
  bow: (
    <>
      <path d="M9 3C24 6 24 26 9 29" stroke={T1} strokeWidth="2" />
      <path d="M9 3L5 16l4 13M5 16h24M25 12l4 4l-4 4" />
    </>
  ),
  dhol: (
    <>
      <ellipse cx="6" cy="16" rx="3" ry="8" />
      <ellipse cx="26" cy="16" rx="3" ry="8" />
      <path d="M6 8c7-4 13-4 20 0M6 24c7 4 13 4 20 0" />
      <path d="M9 11l4 14l4-20l4 20l3-14" stroke={T2} />
    </>
  ),
  egg: (
    <>
      <path d="M16 3c6 0 10 9 10 15s-4 11-10 11S6 24 6 18S10 3 16 3Z" />
      <path d="M7 14l3 3l3-3l3 3l3-3l3 3l3-3" stroke={T1} />
      <path d="M8 23c5 2 11 2 16 0" stroke={T2} />
    </>
  ),
  pumpkin: (
    <>
      <path d="M16 10c-3-2-6-2-8-1c-4 2-6 6-6 10s2 7 5 8.500c3 1.500 6 1.500 9 .5c3 1 6 1 9-.5c3-1.500 5-4.500 5-8.500s-2-8-6-10c-2-1-5-1-8 1Z" fill={T1} fillOpacity=".25" stroke={T1} />
      <path d="M16 10c-.5-3 1-5 4-6" />
      <path d="M8 18l3-4l2.500 4ZM18.500 18l2.500-4l3 4Z" fill={T1} stroke="none" />
      <path d="M8 21.500l3 1.500l2.500-1.500l2.500 2l2.500-2l2.500 1.500l3-1.500c-2 4-5 5-8 5s-6-1-8-5Z" fill={T1} stroke="none" />
    </>
  ),
  bat: (
    <path d="M16 12l-2-3v4C10 8 5 8 1 11c3 1 4 3 4 6c3-1 5 0 6 3c2-1 4 0 5 3c1-3 3-4 5-3c1-3 3-4 6-3c0-3 1-5 4-6c-4-3-9-3-13 2V9Z" fill="currentColor" fillOpacity=".7" stroke="none" />
  ),

  // Sky
  crescent: <path d="M21 4A13 13 0 1 0 28 22A11 11 0 0 1 21 4Z" fill={T2} fillOpacity=".25" stroke={T2} />,
  star: <path d="M16 3l3.8 8.500l9.2 1l-6.9 6.200l2 9.200L16 23.200l-8.1 4.700l2-9.200L3 12.500l9.2-1Z" stroke={T1} />,
  snowflake: (
    <>
      {around(6, (a) => (
        <path key={a} d="M16 16V3M16 8l3-3M16 8l-3-3" transform={`rotate(${a} 16 16)`} />
      ))}
    </>
  ),
  heart: <path d="M16 28C6 20 3 15 3 10.500C3 3 13 2 16 9C19 2 29 3 29 10.500C29 15 26 20 16 28Z" fill={T1} fillOpacity=".3" stroke={T1} />,

  // Filler: drawn small, so these fill the grid
  dot: <circle cx="16" cy="16" r="12" fill={T1} stroke="none" />,
  ring: <circle cx="16" cy="16" r="11" stroke={T2} strokeWidth="5" />,
  bit: <path d="M5 10l20-5l2 15l-20 6Z" fill={T1} stroke="none" />,
  petal: <path d="M16 2C28 12 26 26 16 30C6 26 4 12 16 2Z" fill={T1} stroke="none" />,
  glint: <path d="M16 0C17 11 21 15 32 16C21 17 17 21 16 32C15 21 11 17 0 16C11 15 15 11 16 0Z" fill={T1} stroke="none" />,
  grain: <ellipse cx="16" cy="16" rx="7" ry="14" fill={T1} stroke="none" />,
  thread: <path d="M2 20C9 4 15 30 30 10" stroke={T2} strokeWidth="4" />,
  mirror: (
    <>
      <circle cx="16" cy="16" r="13" stroke={T2} strokeWidth="4" />
      <circle cx="16" cy="16" r="5" fill="currentColor" stroke="none" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type AtomName = keyof typeof shapes;

/**
 * How a real one would move through air:
 * upright  has weight at the bottom, so it only rocks (a lamp, a pot)
 * flutter  rocks side to side as it sinks (a leaf, a feather)
 * tumble   flips end over end (cut paper)
 * puff     slows at once, spreads and thins out (powder)
 */
export type Feel = "upright" | "flutter" | "tumble" | "puff";

const FEELS: Partial<Record<AtomName, Feel>> = {
  ...Object.fromEntries(
    (
      "marigold blossom pookalam lotus mangoLeaf bananaLeaf belLeaf shamiLeaf pipal durva pine dryLeaf wheat rosePetal petal feather streamer silkThread thread rakhi snowflake star"
    )
      .split(" ")
      .map((name) => [name, "flutter"]),
  ),
  bit: "tumble",
  grain: "tumble",
  ring: "tumble",
  mirror: "tumble",
  gulal: "puff",
  splash: "puff",
};

export const feelOf = (name: AtomName): Feel => FEELS[name] ?? "upright";

/**
 * The same shapes as Google's Noto Emoji, for `shapes="emoji"`. Where Noto has no
 * such thing, this is the nearest in meaning: a dumpling for a modak, a shamrock
 * for the three-part bel leaf, hearts rather than a flag for the tricolour.
 * Filler is not listed, so it stays as small tinted bits.
 *
 * Files: public/festive/noto, Apache License 2.0, github.com/googlefonts/noto-emoji
 */
const EMOJI: Partial<Record<AtomName, string[]>> = {
  diya: ["diya-lamp"],
  sparkler: ["sparkles"],
  bonfire: ["fire"],
  flame: ["fire"],
  kandil: ["red-paper-lantern"],
  sun: ["sun"],
  spark: ["sparkles", "glowing-star"],
  lantern: ["candle"],
  redLantern: ["red-paper-lantern"],
  skyLantern: ["red-paper-lantern"],
  firecracker: ["firecracker"],
  marigold: ["blossom", "rosette"],
  blossom: ["cherry-blossom"],
  lotus: ["lotus"],
  pipal: ["leaf-fluttering-in-wind"],
  pookalam: ["sunflower", "blossom", "hibiscus"],
  mangoLeaf: ["herb"],
  bananaLeaf: ["leaf-fluttering-in-wind"],
  belLeaf: ["shamrock"],
  shamiLeaf: ["herb"],
  durva: ["seedling"],
  pine: ["evergreen-tree"],
  dryLeaf: ["fallen-leaf", "maple-leaf"],
  wheat: ["sheaf-of-rice"],
  sugarcane: ["sheaf-of-rice"],
  rosePetal: ["rose"],
  kite: ["kite"],
  paperKite: ["kite"],
  firki: ["thread"],
  tricolour: ["orange-heart", "white-heart", "green-heart"],
  streamer: ["party-popper", "confetti-ball"],
  gulal: ["artist-palette"],
  splash: ["balloon", "sweat-droplets"],
  pichkari: ["water-pistol"],
  rakhi: ["rosette"],
  silkThread: ["thread", "yarn"],
  feather: ["peacock"],
  flute: ["flute"],
  matki: ["honey-pot"],
  modak: ["dumpling"],
  dandiya: ["long-drum"],
  bow: ["bow-and-arrow"],
  dhol: ["long-drum"],
  gada: ["hibiscus"],
  chariot: ["hindu-temple"],
  mountain: ["snow-capped-mountain"],
  rocket: ["rocket"],
  flask: ["test-tube"],
  book: ["open-book"],
  pencil: ["pencil"],
  balloon: ["balloon"],
  akshar: ["memo"],
  egg: ["hatching-chick"],
  pumpkin: ["jack-o-lantern"],
  bat: ["bat"],
  crescent: ["crescent-moon"],
  star: ["star"],
  snowflake: ["snowflake"],
  heart: ["red-heart"],
};

export type Shapes = "line" | "emoji";

/** The emoji files that can stand in for an atom, if that style is on. */
export const emojiFor = (name: AtomName, shapes: Shapes): string[] =>
  (shapes === "emoji" && EMOJI[name]) || [];

/** Sets the colours that atoms read. */
export const tintVars = (tint: string[] = [], offset = 0) =>
  tint.length
    ? ({
        "--t1": tint[offset % tint.length],
        "--t2": tint[(offset + 1) % tint.length],
      } as CSSProperties)
    : undefined;

export function Atom({
  name,
  size = 32,
  className,
  emoji,
}: {
  name: AtomName;
  size?: number;
  className?: string;
  /** A file from `emojiFor`, drawn in place of the line shape. */
  emoji?: string;
}) {
  if (emoji) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- a small local SVG
      <img
        src={`/festive/noto/${emoji}.svg`}
        width={size}
        height={size}
        alt=""
        draggable={false}
        className={className}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
      aria-hidden="true"
      className={className}
    >
      {shapes[name]}
    </svg>
  );
}
