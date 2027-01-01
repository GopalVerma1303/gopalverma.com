import type { AtomName } from "@/components/festive/atoms";
import type { SignatureName } from "@/components/festive/signatures";
import { festivalDates, type Day } from "./festival-dates";

/**
 * Which way the confetti travels. All of it goes one way at a time.
 * fall   from the top down: petals, leaves, snow
 * rise   from the bottom up: lamps, lanterns, balloons
 * sides  shot up from both sides to near the top, then falls: paper, powder
 * wind   blown across from left to right: kites, bats
 */
export const DIRECTIONS = ["fall", "rise", "sides", "wind"] as const;
export type Direction = (typeof DIRECTIONS)[number];

export type Festival = {
  id: string;
  greeting: string;
  /** The festival's name in its own script, shown in brackets. */
  native: { text: string; lang: string };
  region: "hindu" | "indian" | "national" | "international";
  /** The opening scene. All of them are in components/festive/signatures.ts. */
  signature: SignatureName;
  /**
   * MM-DD repeats every year, YYYY-MM-DD happens once, [first, last] is a range.
   * `festivalDates` holds the fetched dates: `bun run festivals 2028` adds a year.
   */
  dates: Day[];
  /** Your own dates, in the same form. They replace `dates` completely. */
  myDates?: Day[];
  /** Omit for a solemn day: the bar and signature show, without confetti. */
  atoms?: {
    signature: AtomName[];
    supporting: AtomName[];
    filler: AtomName[];
  };
  /** Icon on each side of the greeting. */
  icon?: AtomName;
  /**
   * Used when the `direction` prop is "auto". Falls unless set.
   * fall  what is showered from above: paper, colour, snow, petals, leaves
   * rise  what burns, floats, flies or waves: lamps, lanterns, fireworks, kites,
   *       balloons, hearts, flags, so every national day too
   */
  direction?: Direction;
  /** Muted confetti colours. Everything else stays neutral. */
  tint?: string[];
  /** The vibrant bar. `ink` is the text colour, white unless set. */
  bar: { colors: string[]; accents: string[]; ink?: string };
};

/**
 * If festivals share a day, the bar greets them all. The shorter one sets the
 * icon, confetti and signature, then the earlier in this list.
 */
export const festivals: Festival[] = [
  // Hindu, and the harvest
  {
    id: "lohri",
    greeting: "Happy Lohri",
    native: { text: "ਲੋਹੜੀ", lang: "pa" },
    region: "indian",
    signature: "embers",
    dates: festivalDates.lohri,
    atoms: {
      signature: ["flame"],
      supporting: ["spark"],
      filler: ["glint", "dot"],
    },
    icon: "bonfire",
    direction: "rise",
    tint: ["#cf7f3a", "#c99a3b"],
    bar: { colors: ["#9a3412", "#c2410c"], accents: ["#fde047", "#fed7aa"] },
  },
  {
    id: "sankranti",
    greeting: "Happy Sankranti & Pongal",
    native: { text: "मकर संक्रांति", lang: "hi" },
    region: "hindu",
    signature: "kites",
    dates: festivalDates.sankranti,
    atoms: {
      signature: ["kite"],
      supporting: ["paperKite"],
      filler: ["thread", "bit"],
    },
    icon: "kite",
    direction: "rise",
    tint: ["#c99a3b", "#5f93ad"],
    bar: { colors: ["#0369a1", "#1d4ed8"], accents: ["#fde047", "#fdba74"] },
  },
  {
    id: "vasant-panchami",
    greeting: "Happy Vasant Panchami",
    native: { text: "वसंत पंचमी", lang: "hi" },
    region: "hindu",
    signature: "mustard",
    dates: festivalDates["vasant-panchami"],
    atoms: {
      signature: ["kite", "marigold"],
      supporting: ["blossom"],
      filler: ["petal"],
    },
    icon: "marigold",
    direction: "rise",
    tint: ["#cfa036", "#6f9a5f"],
    bar: { colors: ["#facc15", "#fbbf24"], accents: ["#9a3412", "#15803d"], ink: "#2b1a00" },
  },
  {
    id: "shivratri",
    greeting: "Happy Maha Shivratri",
    native: { text: "महाशिवरात्रि", lang: "hi" },
    region: "hindu",
    signature: "ripples",
    dates: festivalDates.shivratri,
    atoms: {
      signature: ["belLeaf"],
      supporting: ["blossom"],
      filler: ["petal"],
    },
    icon: "belLeaf",
    tint: ["#6f9a78", "#8f9499"],
    bar: { colors: ["#1e3a5f", "#155e75"], accents: ["#a7f3d0", "#e2e8f0"] },
  },
  {
    // Gulal is thrown, so it is the one powder burst.
    id: "holi",
    greeting: "Happy Holi",
    native: { text: "होली", lang: "hi" },
    region: "hindu",
    signature: "colours",
    dates: festivalDates.holi,
    atoms: {
      signature: ["gulal"],
      supporting: ["splash", "pichkari"],
      filler: ["dot"],
    },
    icon: "splash",
    tint: ["#cf6a8f", "#d0a03f", "#5b9f86", "#7d79bd"],
    bar: { colors: ["#be185d", "#c2410c", "#7e22ce", "#0f766e"], accents: ["#fde047", "#fbcfe8"] },
  },
  {
    // Chaitra Shukla Pratipada: Nav Samvatsar, Ugadi and Gudi Padwa are all this day.
    id: "hindu-new-year",
    greeting: "Happy Hindu New Year",
    native: { text: "गुढी पाडवा · ఉగాది", lang: "mr" },
    region: "hindu",
    signature: "toran",
    dates: festivalDates["hindu-new-year"],
    atoms: {
      signature: ["mangoLeaf"],
      supporting: ["blossom", "marigold"],
      filler: ["petal"],
    },
    icon: "mangoLeaf",
    tint: ["#cf9438", "#6f9a5f"],
    bar: { colors: ["#c2410c", "#b45309"], accents: ["#fde047", "#bbf7d0"] },
  },
  {
    id: "ram-navami",
    greeting: "Happy Ram Navami",
    native: { text: "राम नवमी", lang: "hi" },
    region: "hindu",
    signature: "bridge",
    dates: festivalDates["ram-navami"],
    atoms: {
      signature: ["marigold"],
      supporting: ["mangoLeaf"],
      filler: ["petal"],
    },
    icon: "marigold",
    tint: ["#cf8438", "#6f9a5f"],
    bar: { colors: ["#c2410c", "#9a3412"], accents: ["#fde047", "#bbf7d0"] },
  },
  {
    id: "hanuman-jayanti",
    greeting: "Happy Hanuman Jayanti",
    native: { text: "हनुमान जयंती", lang: "hi" },
    region: "hindu",
    signature: "leap",
    dates: festivalDates["hanuman-jayanti"],
    atoms: {
      signature: ["marigold"],
      supporting: ["pipal"],
      filler: ["petal"],
    },
    icon: "gada",
    tint: ["#c9703a", "#6f9a5f"],
    bar: { colors: ["#c2410c", "#b91c1c"], accents: ["#fde047", "#fed7aa"] },
  },
  {
    id: "rath-yatra",
    greeting: "Happy Rath Yatra",
    native: { text: "रथ यात्रा", lang: "hi" },
    region: "hindu",
    signature: "chariot",
    dates: festivalDates["rath-yatra"],
    atoms: {
      signature: ["lotus"],
      supporting: ["marigold"],
      filler: ["petal"],
    },
    icon: "chariot",
    tint: ["#c2604e", "#c99a3b"],
    bar: { colors: ["#b91c1c", "#b45309"], accents: ["#fde047", "#fecaca"] },
  },
  {
    id: "guru-purnima",
    greeting: "Happy Guru Purnima",
    native: { text: "गुरु पूर्णिमा", lang: "hi" },
    region: "hindu",
    signature: "fullMoon",
    dates: festivalDates["guru-purnima"],
    atoms: {
      signature: ["lotus"],
      supporting: ["blossom"],
      filler: ["petal"],
    },
    icon: "book",
    tint: ["#c99a3b", "#8f86bd"],
    bar: { colors: ["#854d0e", "#9a3412"], accents: ["#fde68a", "#fed7aa"] },
  },
  {
    id: "raksha-bandhan",
    greeting: "Happy Raksha Bandhan",
    native: { text: "रक्षाबंधन", lang: "hi" },
    region: "hindu",
    signature: "rakhi",
    dates: festivalDates["raksha-bandhan"],
    atoms: {
      signature: ["rakhi"],
      supporting: ["silkThread"],
      filler: ["ring", "petal"],
    },
    icon: "rakhi",
    tint: ["#c05f5f", "#c99a3b"],
    bar: { colors: ["#be123c", "#a21caf"], accents: ["#fde047", "#fbcfe8"] },
  },
  {
    id: "janmashtami",
    greeting: "Happy Janmashtami",
    native: { text: "जन्माष्टमी", lang: "hi" },
    region: "hindu",
    signature: "matki",
    dates: festivalDates.janmashtami,
    atoms: {
      signature: ["feather"],
      supporting: ["flute", "matki"],
      filler: ["ring", "petal"],
    },
    icon: "feather",
    tint: ["#3f8f8c", "#c99a3b"],
    bar: { colors: ["#1e3a8a", "#0f766e"], accents: ["#5eead4", "#fde047"] },
  },
  {
    id: "ganesh-chaturthi",
    greeting: "Happy Ganesh Chaturthi",
    native: { text: "गणेश चतुर्थी", lang: "mr" },
    region: "hindu",
    signature: "hop",
    dates: festivalDates["ganesh-chaturthi"],
    atoms: {
      signature: ["modak"],
      supporting: ["marigold", "durva"],
      filler: ["petal"],
    },
    icon: "modak",
    tint: ["#c25b4e", "#6f9a5f"],
    bar: { colors: ["#b91c1c", "#c2410c"], accents: ["#fde047", "#bbf7d0"] },
  },
  {
    id: "navratri",
    greeting: "Happy Navratri",
    native: { text: "नवरात्रि", lang: "hi" },
    region: "hindu",
    signature: "garba",
    dates: festivalDates.navratri,
    atoms: {
      signature: ["dandiya"],
      supporting: ["marigold", "mangoLeaf"],
      filler: ["mirror", "ring"],
    },
    icon: "dandiya",
    tint: ["#c25b6a", "#c99a3b"],
    bar: { colors: ["#be123c", "#7e22ce"], accents: ["#fde047", "#f9a8d4"] },
  },
  {
    id: "dussehra",
    greeting: "Happy Dussehra",
    native: { text: "दशहरा", lang: "hi" },
    region: "hindu",
    signature: "arrow",
    dates: festivalDates.dussehra,
    atoms: {
      signature: ["bow"],
      supporting: ["shamiLeaf", "marigold"],
      filler: ["petal"],
    },
    icon: "bow",
    tint: ["#c99a3b", "#b9653a"],
    bar: { colors: ["#9a3412", "#b45309"], accents: ["#fde047", "#fed7aa"] },
  },
  {
    // Dhanteras to Bhai Dooj.
    id: "diwali",
    greeting: "Happy Diwali",
    native: { text: "दीपावली", lang: "hi" },
    region: "hindu",
    signature: "fireworks",
    dates: festivalDates.diwali,
    atoms: {
      signature: ["diya", "skyLantern"],
      supporting: ["firecracker", "kandil", "sparkler"],
      filler: ["glint", "dot"],
    },
    icon: "diya",
    direction: "rise",
    tint: ["#d19a3c", "#c9703a"],
    bar: { colors: ["#581c87", "#9d174d"], accents: ["#fbbf24", "#fb923c"] },
  },
  {
    id: "chhath-puja",
    greeting: "Happy Chhath Puja",
    native: { text: "छठ पूजा", lang: "hi" },
    region: "hindu",
    signature: "river",
    dates: festivalDates["chhath-puja"],
    atoms: {
      signature: ["diya"],
      supporting: ["sun"],
      filler: ["glint", "dot"],
    },
    icon: "sun",
    direction: "rise",
    tint: ["#cf8438", "#c99a3b"],
    bar: { colors: ["#9d174d", "#c2410c"], accents: ["#fde047", "#fed7aa"] },
  },

  // Across India
  {
    // The solar new year: also Vishu, Puthandu and Bohag Bihu.
    id: "baisakhi",
    greeting: "Happy Baisakhi & Vishu",
    native: { text: "ਵਿਸਾਖੀ", lang: "pa" },
    region: "indian",
    signature: "wheat",
    dates: festivalDates.baisakhi,
    atoms: {
      signature: ["wheat"],
      supporting: ["marigold"],
      filler: ["grain"],
    },
    icon: "wheat",
    tint: ["#c99a3b", "#b9653a"],
    bar: { colors: ["#b45309", "#a16207"], accents: ["#fde047", "#fef3c7"] },
  },
  {
    id: "mahavir-jayanti",
    greeting: "Happy Mahavir Jayanti",
    native: { text: "महावीर जयंती", lang: "hi" },
    region: "indian",
    signature: "butterfly",
    dates: festivalDates["mahavir-jayanti"],
    atoms: {
      signature: ["lotus"],
      supporting: ["blossom"],
      filler: ["petal"],
    },
    icon: "lotus",
    tint: ["#c9a04f", "#b9816a"],
    bar: { colors: ["#9a3412", "#854d0e"], accents: ["#fde68a", "#fecdd3"] },
  },
  {
    id: "buddha-purnima",
    greeting: "Happy Buddha Purnima",
    native: { text: "बुद्ध पूर्णिमा", lang: "hi" },
    region: "indian",
    signature: "lotus",
    dates: festivalDates["buddha-purnima"],
    atoms: {
      signature: ["lotus"],
      supporting: ["pipal"],
      filler: ["petal"],
    },
    icon: "lotus",
    tint: ["#b9819a", "#6f9a78"],
    bar: { colors: ["#9f1239", "#854d0e"], accents: ["#fecdd3", "#bbf7d0"] },
  },
  {
    id: "onam",
    greeting: "Happy Onam",
    native: { text: "ഓണം", lang: "ml" },
    region: "indian",
    signature: "pookalam",
    dates: festivalDates.onam,
    atoms: {
      signature: ["pookalam"],
      supporting: ["bananaLeaf"],
      filler: ["petal"],
    },
    icon: "pookalam",
    tint: ["#cf9438", "#6f9a5f"],
    bar: { colors: ["#a16207", "#15803d"], accents: ["#fde047", "#bbf7d0"] },
  },
  {
    id: "guru-nanak-jayanti",
    greeting: "Happy Gurpurab",
    native: { text: "ਗੁਰਪੁਰਬ", lang: "pa" },
    region: "indian",
    signature: "lamps",
    dates: festivalDates["guru-nanak-jayanti"],
    atoms: {
      signature: ["diya"],
      supporting: ["sparkler"],
      filler: ["glint", "dot"],
    },
    icon: "diya",
    direction: "rise",
    tint: ["#cf9438", "#5f86ad"],
    bar: { colors: ["#1e3a8a", "#1d4ed8"], accents: ["#fdba74", "#fde047"] },
  },
  {
    // Both Eids depend on the moon: set myDates once the day is announced.
    id: "eid-al-fitr",
    greeting: "Eid Mubarak",
    native: { text: "عید مبارک", lang: "ur" },
    region: "indian",
    signature: "newMoon",
    dates: festivalDates["eid-al-fitr"],
    atoms: {
      signature: ["lantern"],
      supporting: ["star", "crescent"],
      filler: ["dot", "glint"],
    },
    icon: "crescent",
    direction: "rise",
    tint: ["#5f9a80", "#c99a3b"],
    bar: { colors: ["#065f46", "#0f766e"], accents: ["#fde68a", "#a7f3d0"] },
  },
  {
    id: "eid-al-adha",
    greeting: "Eid Mubarak",
    native: { text: "عید مبارک", lang: "ur" },
    region: "indian",
    signature: "newMoon",
    dates: festivalDates["eid-al-adha"],
    atoms: {
      signature: ["lantern"],
      supporting: ["star", "crescent"],
      filler: ["dot", "glint"],
    },
    icon: "crescent",
    direction: "rise",
    tint: ["#5f9a80", "#c99a3b"],
    bar: { colors: ["#065f46", "#0f766e"], accents: ["#fde68a", "#a7f3d0"] },
  },

  // National days
  {
    // Swami Vivekananda's birthday.
    id: "youth-day",
    greeting: "Happy Youth Day",
    native: { text: "राष्ट्रीय युवा दिवस", lang: "hi" },
    region: "national",
    signature: "sunrise",
    dates: ["01-12"],
    atoms: {
      signature: ["streamer"],
      supporting: ["blossom"],
      filler: ["bit"],
    },
    icon: "sun",
    direction: "rise",
    tint: ["#cf8438", "#c99a3b"],
    bar: { colors: ["#c2410c", "#9a3412"], accents: ["#fde047", "#fed7aa"] },
  },
  {
    // Netaji Subhas Chandra Bose's birthday.
    id: "parakram-diwas",
    greeting: "Happy Parakram Diwas",
    native: { text: "पराक्रम दिवस", lang: "hi" },
    region: "national",
    signature: "echelon",
    dates: ["01-23"],
    atoms: {
      signature: ["tricolour"],
      supporting: ["marigold"],
      filler: ["bit", "petal"],
    },
    icon: "tricolour",
    direction: "rise",
    tint: ["#d98a43", "#5b9467", "#c9c9c9"],
    bar: { colors: ["#14532d", "#166534"], accents: ["#fdba74", "#fde047"] },
  },
  {
    // Navy, not tricolour bands: words are never printed on the flag.
    id: "republic-day",
    greeting: "Happy Republic Day",
    native: { text: "गणतंत्र दिवस", lang: "hi" },
    region: "national",
    signature: "flypast",
    dates: ["01-26"],
    atoms: {
      signature: ["tricolour"],
      supporting: ["marigold"],
      filler: ["bit", "petal"],
    },
    icon: "tricolour",
    direction: "rise",
    tint: ["#d98a43", "#5b9467", "#c9c9c9"],
    bar: { colors: ["#172554", "#1e3a8a"], accents: ["#fb923c", "#4ade80"] },
  },
  {
    id: "science-day",
    greeting: "Happy Science Day",
    native: { text: "राष्ट्रीय विज्ञान दिवस", lang: "hi" },
    region: "national",
    signature: "raman",
    dates: ["02-28"],
    atoms: {
      signature: ["flask"],
      supporting: ["spark"],
      filler: ["dot", "ring"],
    },
    icon: "flask",
    direction: "rise",
    tint: ["#5f86ad", "#c99a3b"],
    bar: { colors: ["#1e1b4b", "#1d4ed8"], accents: ["#67e8f9", "#fde047"] },
  },
  {
    id: "kargil-vijay-diwas",
    greeting: "Remembering Kargil",
    native: { text: "कारगिल विजय दिवस", lang: "hi" },
    region: "national",
    signature: "missingMan",
    dates: ["07-26"],
    atoms: {
      signature: ["tricolour"],
      supporting: ["blossom"],
      filler: ["bit", "petal"],
    },
    icon: "tricolour",
    direction: "rise",
    tint: ["#d98a43", "#5b9467", "#c9c9c9"],
    bar: { colors: ["#3f4a35", "#4d5a3c"], accents: ["#fdba74", "#bbf7d0"] },
  },
  {
    id: "independence-day",
    greeting: "Happy Independence Day",
    native: { text: "स्वतंत्रता दिवस", lang: "hi" },
    region: "national",
    signature: "birds",
    dates: ["08-15"],
    atoms: {
      signature: ["tricolour"],
      supporting: ["paperKite"],
      filler: ["bit"],
    },
    icon: "tricolour",
    direction: "rise",
    tint: ["#d98a43", "#5b9467", "#c9c9c9"],
    bar: { colors: ["#172554", "#1e3a8a"], accents: ["#fb923c", "#4ade80"] },
  },
  {
    // Chandrayaan-3 landed on this day in 2023.
    id: "space-day",
    greeting: "Happy Space Day",
    native: { text: "राष्ट्रीय अंतरिक्ष दिवस", lang: "hi" },
    region: "national",
    signature: "moonshot",
    dates: ["08-23"],
    atoms: {
      signature: ["rocket"],
      supporting: ["star"],
      filler: ["dot", "glint"],
    },
    icon: "rocket",
    direction: "rise",
    tint: ["#c9703a", "#7f93ad"],
    bar: { colors: ["#0f172a", "#4338ca"], accents: ["#fdba74", "#a5b4fc"] },
  },
  {
    id: "teachers-day",
    greeting: "Happy Teachers' Day",
    native: { text: "शिक्षक दिवस", lang: "hi" },
    region: "national",
    signature: "scribble",
    dates: ["09-05"],
    atoms: {
      signature: ["book"],
      supporting: ["pencil"],
      filler: ["bit"],
    },
    icon: "book",
    direction: "rise",
    tint: ["#5f9a80", "#c99a3b"],
    bar: { colors: ["#0f766e", "#1d4ed8"], accents: ["#fde047", "#a7f3d0"] },
  },
  {
    id: "hindi-diwas",
    greeting: "Happy Hindi Diwas",
    native: { text: "हिन्दी दिवस", lang: "hi" },
    region: "national",
    signature: "letters",
    dates: ["09-14"],
    atoms: {
      signature: ["akshar"],
      supporting: ["book"],
      filler: ["bit"],
    },
    icon: "akshar",
    direction: "rise",
    tint: ["#cf8438", "#c05f7a"],
    bar: { colors: ["#c2410c", "#be123c"], accents: ["#fde047", "#fecdd3"] },
  },
  {
    id: "uttarakhand-day",
    greeting: "Happy Uttarakhand Day",
    native: { text: "उत्तराखंड दिवस", lang: "hi" },
    region: "national",
    signature: "ridge",
    dates: ["11-09"],
    atoms: {
      signature: ["lotus"],
      supporting: ["pine"],
      filler: ["petal"],
    },
    icon: "mountain",
    direction: "rise",
    tint: ["#6f9a78", "#7f93ad"],
    bar: { colors: ["#166534", "#0f766e"], accents: ["#e2e8f0", "#bbf7d0"] },
  },
  {
    id: "childrens-day",
    greeting: "Happy Children's Day",
    native: { text: "बाल दिवस", lang: "hi" },
    region: "national",
    signature: "paperPlane",
    dates: ["11-14"],
    atoms: {
      signature: ["balloon"],
      supporting: ["star"],
      filler: ["dot"],
    },
    icon: "balloon",
    direction: "rise",
    tint: ["#c9657a", "#c99a3b"],
    bar: { colors: ["#0369a1", "#7e22ce"], accents: ["#fde047", "#f9a8d4"] },
  },
  {
    id: "constitution-day",
    greeting: "Happy Constitution Day",
    native: { text: "संविधान दिवस", lang: "hi" },
    region: "national",
    signature: "preamble",
    dates: ["11-26"],
    atoms: {
      signature: ["book"],
      supporting: ["tricolour"],
      filler: ["bit"],
    },
    icon: "book",
    direction: "rise",
    tint: ["#d98a43", "#5b9467", "#c9c9c9"],
    bar: { colors: ["#172554", "#1e3a8a"], accents: ["#fb923c", "#4ade80"] },
  },

  // Around the world
  {
    id: "new-year",
    greeting: "Happy New Year",
    native: { text: "नव वर्ष", lang: "hi" },
    region: "international",
    signature: "midnight",
    dates: ["12-31", "01-01"],
    atoms: {
      signature: ["streamer"],
      supporting: ["spark"],
      filler: ["bit", "glint"],
    },
    icon: "spark",
    tint: ["#c99a3b", "#7f93ad"],
    bar: { colors: ["#1e1b4b", "#7e22ce", "#be185d"], accents: ["#fde047", "#a5f3fc"] },
  },
  {
    id: "lunar-new-year",
    greeting: "Happy Lunar New Year",
    native: { text: "春节", lang: "zh" },
    region: "international",
    signature: "dragon",
    dates: festivalDates["lunar-new-year"],
    atoms: {
      signature: ["redLantern"],
      supporting: ["spark"],
      filler: ["dot", "glint"],
    },
    icon: "redLantern",
    direction: "rise",
    tint: ["#c2554e", "#c99a3b"],
    bar: { colors: ["#b91c1c", "#991b1b"], accents: ["#fbbf24", "#fde047"] },
  },
  {
    id: "valentines",
    greeting: "Happy Valentine's Day",
    native: { text: "प्रेम दिवस", lang: "hi" },
    region: "international",
    signature: "heartline",
    dates: ["02-14"],
    atoms: {
      signature: ["heart"],
      supporting: ["heart"],
      filler: ["dot"],
    },
    icon: "heart",
    direction: "rise",
    tint: ["#c9657a"],
    bar: { colors: ["#be123c", "#be185d"], accents: ["#fecdd3", "#fda4af"] },
  },
  {
    id: "easter",
    greeting: "Happy Easter",
    native: { text: "ईस्टर", lang: "hi" },
    region: "international",
    signature: "eggRoll",
    dates: festivalDates.easter,
    atoms: {
      signature: ["egg"],
      supporting: ["blossom"],
      filler: ["petal"],
    },
    icon: "egg",
    tint: ["#8f86bd", "#c9a04f"],
    bar: { colors: ["#6d28d9", "#7e22ce"], accents: ["#fde047", "#bbf7d0"] },
  },
  {
    id: "halloween",
    greeting: "Happy Halloween",
    native: { text: "हैलोवीन", lang: "hi" },
    region: "international",
    signature: "bats",
    dates: ["10-31"],
    atoms: {
      signature: ["pumpkin"],
      supporting: ["bat", "dryLeaf"],
      filler: ["dot"],
    },
    icon: "pumpkin",
    direction: "rise",
    tint: ["#cc7a38"],
    bar: { colors: ["#1c1917", "#9a3412"], accents: ["#fb923c", "#fdba74"] },
  },
  {
    id: "christmas",
    greeting: "Merry Christmas",
    native: { text: "क्रिसमस", lang: "hi" },
    region: "international",
    signature: "starlight",
    dates: [["12-24", "12-25"]],
    atoms: {
      signature: ["snowflake"],
      supporting: ["star", "pine"],
      filler: ["dot"],
    },
    icon: "snowflake",
    tint: ["#c99a3b", "#5f8f6f"],
    bar: { colors: ["#14532d", "#166534"], accents: ["#fde047", "#fca5a5"] },
  },
];

/** [id, first, last], shortest festival first. Dates are MM-DD or YYYY-MM-DD. */
export type CalendarEntry = [id: string, first: string, last: string];

const lengthInDays = ([, first, last]: CalendarEntry) => {
  const toTime = (day: string) =>
    Date.parse(day.length === 5 ? `2028-${day}` : day);
  return (toTime(last) - toTime(first)) / 86_400_000;
};

export const calendar: CalendarEntry[] = festivals
  .flatMap(({ id, dates, myDates }) =>
    (myDates ?? dates).map(
      (day): CalendarEntry =>
        typeof day === "string" ? [id, day, day] : [id, day[0], day[1]],
    ),
  )
  .sort((a, b) => lengthInDays(a) - lengthInDays(b));

/** Every festival on a given YYYY-MM-DD. The first one sets the look. */
export function festivalsOn(date: string): Festival[] {
  const ids = calendar
    .filter(([, first, last]) => {
      const day = date.slice(-first.length);
      return day >= first && day <= last;
    })
    .map(([id]) => id);
  return Array.from(new Set(ids)).map(
    (id) => festivals.find((festival) => festival.id === id)!,
  );
}

export const festivalOn = (date: string): Festival | undefined =>
  festivalsOn(date)[0];

/** One greeting for all of them: "Happy Lohri, Sankranti & Pongal". */
export function greetingFor(list: Festival[]) {
  const greetings = list.map(({ greeting }) => greeting);
  const names = greetings
    .filter((greeting) => greeting.startsWith("Happy "))
    .flatMap((greeting) => greeting.slice(6).split(" & "));
  const last = names.pop();
  const happy =
    last && `Happy ${names.length ? `${names.join(", ")} & ${last}` : last}`;
  const others = greetings.filter((greeting) => !greeting.startsWith("Happy "));
  const parts = happy ? [happy, ...others] : others;
  return (greetings[0].startsWith("Happy ") ? parts : [...others, happy])
    .filter(Boolean)
    .join(" · ");
}
