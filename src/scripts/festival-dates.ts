/**
 * Fetches the festival dates that move each year and writes them to
 * src/data/festival-dates.ts.
 *
 *   bun run festivals            the current year
 *   bun run festivals 2027 2028  the years you name
 *
 * Main source: drikpanchang.com, for New Delhi. Many festivals have two dates, by
 * tradition or by calendar, so each one covers every date it is given there and
 * in Google's public holiday calendar, plus the customary days set in SOURCES.
 * Years you do not name are kept as they are.
 */
import { existsSync, writeFileSync } from "fs";
import { join } from "path";

type Day = string | [first: string, last: string];

const DRIK = "https://www.drikpanchang.com/calendars";
const NEW_DELHI = "geoname-id=1261481";
const GOOGLE = (calendar: string) =>
  `https://calendar.google.com/calendar/ical/en.${calendar}%23holiday%40group.v.calendar.google.com/public/basic.ics`;
const OUTPUT = join(process.cwd(), "src/data/festival-dates.ts");

type Source = {
  /** The source's name, or [first, last] names. More than one makes more runs. */
  days: (string | [first: string, last: string])[];
  google?: string;
  /** Customary days around it. */
  before?: number;
  after?: number;
  /** MM-DD kept every year, or YYYY-MM-DD for one, whatever the sources say. */
  always?: string[];
  /** The runs are far apart, so they are not joined. */
  separate?: boolean;
};

const SOURCES: Record<string, Source> = {
  lohri: { days: ["Lohri"], always: ["01-13"] },
  // Many keep the 14th even when the sun's change falls on the 15th.
  sankranti: {
    days: ["Makara Sankranti"],
    google: "Makar Sankranti",
    always: ["01-14", "01-15"],
  },
  "vasant-panchami": { days: ["Vasant Panchami"], google: "Vasant Panchami" },
  shivratri: { days: ["Maha Shivaratri"], google: "Maha Shivaratri" },
  // Holika Dahan, Holi, and the day after, when several states play it.
  holi: { days: [["Holika Dahan", "Holi"]], google: "Holi", after: 1 },
  "hindu-new-year": { days: ["Ugadi", "Gudi Padwa"], google: "Ugadi" },
  "ram-navami": { days: ["Rama Navami"], google: "Rama Navami" },
  // Vishu and Bohag Bihu often fall on the 15th, a day after Baisakhi.
  baisakhi: {
    days: ["Baisakhi"],
    google: "Vaisakhi",
    always: ["04-14", "04-15"],
  },
  "mahavir-jayanti": {
    days: ["Mahavir Swami Jayanti"],
    google: "Mahavir Jayanti",
  },
  "hanuman-jayanti": { days: ["Hanuman Jayanti"] },
  "buddha-purnima": { days: ["Buddha Purnima"], google: "Buddha Purnima" },
  "rath-yatra": { days: ["Jagannath Rathyatra"], google: "Rath Yatra" },
  "guru-purnima": { days: ["Guru Purnima"] },
  // In 2029 the full moon lasts past sunrise on the 24th, and calendars differ.
  "raksha-bandhan": {
    days: ["Raksha Bandhan"],
    google: "Raksha Bandhan",
    always: ["2029-08-24"],
  },
  // The day after is Dahi Handi, and Janmashtami for many Vaishnavas. `always` has
  // the years when the eighth lunar day's midnight, which Smartas keep, is a day
  // before the date the sources give.
  janmashtami: {
    days: ["Krishna Janmashtami"],
    google: "Janmashtami",
    after: 1,
    always: ["2027-08-24", "2029-08-31", "2030-08-20"],
  },
  "ganesh-chaturthi": {
    days: ["Ganesh Chaturthi"],
    google: "Ganesh Chaturthi",
  },
  // Kerala's first to fourth Onam.
  onam: { days: ["Onam"], google: "Onam", before: 1, after: 2 },
  // Twice a year: spring, then autumn.
  navratri: {
    days: [
      ["Chaitra Navratri", "Rama Navami"],
      ["Navratri Begins", "Maha Navami"],
    ],
    separate: true,
  },
  dussehra: { days: ["Dussehra"], google: "Dussehra" },
  diwali: { days: [["Dhanteras", "Bhaiya Dooj"]], google: "Diwali/Deepavali" },
  // Nahay Khay to the sunrise offering.
  "chhath-puja": { days: ["Chhath Puja"], before: 2, after: 1 },
  "guru-nanak-jayanti": {
    days: ["Guru Nanak Jayanti"],
    google: "Guru Nanak Jayanti",
  },
  // The moon can move Eid by a day.
  "eid-al-fitr": {
    days: ["Eid al-Fitr"],
    google: "Ramzan Id (tentative)",
    after: 1,
    // The new moon may already be seen on the evening of the 3rd.
    always: ["2030-02-04"],
  },
  "eid-al-adha": {
    days: ["Eid al-Adha"],
    google: "Bakrid (tentative)",
    after: 1,
  },
  easter: { days: ["Easter"] },
};

const addDays = (date: string, days: number) =>
  new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);

const get = async (url: string) => {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return response.text();
};

/** Event name to every YYYY-MM-DD it is listed on. */
async function readDrik(year: number) {
  const pages = await Promise.all(
    ["indian/indiancalendar", "hindu/hinducalendar"].map((page) =>
      get(`${DRIK}/${page}.html?year=${year}&${NEW_DELHI}`),
    ),
  );
  const events = new Map<string, string[]>();
  const pattern =
    /class="dpEventName[^"]*">([^<]+)<\/div><div class="dpEventGregDate">([A-Z][a-z]+ \d+, \d{4})/g;
  for (const [, name, text] of Array.from(
    pages.join("").matchAll(pattern),
  )) {
    const date = new Date(`${text} UTC`).toISOString().slice(0, 10);
    // "Rama Navami *Smarta" and "*ISKCON" are two dates of one festival.
    const key = name.replace(/\s*\*.*$/, "").trim();
    if (date.startsWith(`${year}`))
      events.set(key, [...(events.get(key) ?? []), date].sort());
  }
  return events;
}

async function readGoogle(calendar: string) {
  const text = await get(GOOGLE(calendar));
  const events = new Map<string, string>();
  for (const block of text.split("BEGIN:VEVENT").slice(1)) {
    const day = block.match(/DTSTART;VALUE=DATE:(\d{4})(\d\d)(\d\d)/);
    const name = block.match(/SUMMARY:(.*)/)?.[1].trim();
    if (day && name)
      events.set(`${day[1]} ${name}`, `${day[1]}-${day[2]}-${day[3]}`);
  }
  return events;
}

/** Spells out a range longer than two days, so no day in it looks missing. */
const daysIn = (day: Day) => {
  if (typeof day === "string") return "";
  const all: string[] = [];
  for (let d = day[0]; d <= day[1]; d = addDays(d, 1)) all.push(d.slice(5));
  return all.length > 2 ? ` // ${all.join(", ")}` : "";
};

async function main() {
  const years = process.argv.slice(2).map(Number);
  if (!years.length) years.push(new Date().getFullYear());
  if (years.some((year) => !(year >= 2000 && year <= 2100)))
    throw new Error("Give years as numbers, such as: bun run festivals 2027");

  const saved: Record<string, Day[]> = existsSync(OUTPUT)
    ? (await import(OUTPUT)).festivalDates
    : {};
  const startOf = (day: Day) => (typeof day === "string" ? day : day[0]);
  const result: Record<string, Day[]> = Object.fromEntries(
    Object.entries(saved).map(([id, days]) => [id, [...days]]),
  );
  const put = (id: string, year: number, ...days: Day[]) => {
    result[id] = [
      ...(result[id] ?? []).filter((d) => !startOf(d).startsWith(`${year}`)),
      ...days,
    ].sort((a, b) => startOf(a).localeCompare(startOf(b)));
  };

  const [india, china, ...drik] = await Promise.all([
    readGoogle("indian"),
    readGoogle("china"),
    ...years.map(readDrik),
  ]);

  years.forEach((year, i) => {
    const events = drik[i];
    for (const [id, source] of Object.entries(SOURCES)) {
      const { days, google, before = 0, after = 0, always = [] } = source;
      const runs = days.map((day): [first?: string, last?: string] => {
        const [first, last] = typeof day === "string" ? [day, day] : day;
        return [events.get(first)?.[0], events.get(last)?.at(-1)];
      });
      if (runs.some(([from, to]) => !from || !to || to < from)) {
        console.warn(`${year} ${id}: not found, left as it was`);
        continue;
      }
      let spans = runs.map(([from, to]): [string, string] => [
        addDays(from!, -before),
        addDays(to!, after),
      ]);

      // Names for the same day, and other calendars' dates, join into one run.
      const other = google && india.get(`${year} ${google}`);
      const extra = always
        .map((day) => (day.length === 5 ? `${year}-${day}` : day))
        .filter((day) => day.startsWith(`${year}`));
      if (other) {
        const near = spans.some(
          ([from, to]) => other >= addDays(from, -2) && other <= addDays(to, 2),
        );
        if (near) extra.push(other);
        else console.warn(`${year} ${id}: ignored Google's ${other}, too far off`);
      }
      if (!source.separate) {
        const all = [...spans.flat(), ...extra].sort();
        spans = [[all[0], all.at(-1)!]];
      }
      put(
        id,
        year,
        ...spans.map(([from, to]): Day => (from === to ? from : [from, to])),
      );
    }

    const lunar = china.get(`${year} Chinese New Year`);
    if (lunar) put("lunar-new-year", year, lunar);
    else console.warn(`${year} lunar-new-year: not found, left as it was`);
  });

  const lines = Object.entries(result).map(
    ([id, days]) =>
      `  ${JSON.stringify(id)}: [\n${days
        .map((d) => `    ${JSON.stringify(d).replace(",", ", ")},${daysIn(d)}\n`)
        .join("")}  ],`,
  );
  writeFileSync(
    OUTPUT,
    `// Written by \`bun run festivals\`. Do not edit: the next run replaces it.
// To choose dates yourself, set \`myDates\` on the festival in festivals.ts.
// A pair is the first and last day, and the days between count too. Longer runs
// list every day beside them, as MM-DD.
// Sources: drikpanchang.com (New Delhi); Google's calendar for Lunar New Year.

export type Day = string | [first: string, last: string];

export const festivalDates = {
${lines.join("\n")}
} satisfies Record<string, Day[]>;
`,
  );
  console.log(`Wrote ${years.join(", ")} to src/data/festival-dates.ts`);
}

main();
