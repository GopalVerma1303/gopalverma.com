/**
 * Fetches the festival dates that move each year and writes them to
 * src/data/festival-dates.ts.
 *
 *   bun run festivals            the current year
 *   bun run festivals 2027 2028  the years you name
 *
 * Main source: drikpanchang.com, for New Delhi. Dates that Google's public
 * holiday calendar lists differently are printed, so you can decide.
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

/** Our id: the source's name, [first, last] names for a range, and Google's name. */
const SOURCES: Record<
  string,
  { name?: string; range?: [string, string]; google?: string }
> = {
  lohri: { name: "Lohri" },
  sankranti: { name: "Makara Sankranti", google: "Makar Sankranti" },
  "vasant-panchami": { name: "Vasant Panchami", google: "Vasant Panchami" },
  shivratri: { name: "Maha Shivaratri", google: "Maha Shivaratri" },
  holi: { name: "Holi", google: "Holi" },
  "hindu-new-year": { name: "Ugadi", google: "Ugadi" },
  "ram-navami": { name: "Rama Navami", google: "Rama Navami" },
  baisakhi: { name: "Baisakhi", google: "Vaisakhi" },
  "mahavir-jayanti": {
    name: "Mahavir Swami Jayanti",
    google: "Mahavir Jayanti",
  },
  "hanuman-jayanti": { name: "Hanuman Jayanti" },
  "buddha-purnima": { name: "Buddha Purnima", google: "Buddha Purnima" },
  "rath-yatra": { name: "Jagannath Rathyatra", google: "Rath Yatra" },
  "guru-purnima": { name: "Guru Purnima" },
  "raksha-bandhan": { name: "Raksha Bandhan", google: "Raksha Bandhan" },
  janmashtami: { name: "Krishna Janmashtami", google: "Janmashtami" },
  "ganesh-chaturthi": { name: "Ganesh Chaturthi", google: "Ganesh Chaturthi" },
  onam: { name: "Onam", google: "Onam" },
  navratri: { range: ["Navratri Begins", "Maha Navami"] },
  dussehra: { name: "Dussehra", google: "Dussehra" },
  diwali: { range: ["Dhanteras", "Bhaiya Dooj"] },
  "chhath-puja": {
    name: "Chhath Puja",
    google: "Chhat Puja (Pratihar Sashthi/Surya Sashthi)",
  },
  "guru-nanak-jayanti": {
    name: "Guru Nanak Jayanti",
    google: "Guru Nanak Jayanti",
  },
  "eid-al-fitr": { name: "Eid al-Fitr", google: "Ramzan Id (tentative)" },
  "eid-al-adha": { name: "Eid al-Adha", google: "Bakrid (tentative)" },
  easter: { name: "Easter" },
};

const get = async (url: string) => {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return response.text();
};

/** Event name to YYYY-MM-DD. */
async function readDrik(year: number) {
  const pages = await Promise.all(
    ["indian/indiancalendar", "hindu/hinducalendar"].map((page) =>
      get(`${DRIK}/${page}.html?year=${year}&${NEW_DELHI}`),
    ),
  );
  const events = new Map<string, string>();
  const pattern =
    /class="dpEventName[^"]*">([^<]+)<\/div><div class="dpEventGregDate">([A-Z][a-z]+ \d+, \d{4})/g;
  for (const [, name, text] of Array.from(
    pages.join("").matchAll(pattern),
  )) {
    const date = new Date(`${text} UTC`).toISOString().slice(0, 10);
    // "Rama Navami *Smarta" and "*ISKCON": the first listed is the common one.
    const key = name.replace(/\s*\*.*$/, "").trim();
    if (date.startsWith(`${year}`) && !events.has(key)) events.set(key, date);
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
  const put = (id: string, year: number, day: Day) => {
    result[id] = [
      ...(result[id] ?? []).filter((d) => !startOf(d).startsWith(`${year}`)),
      day,
    ].sort((a, b) => startOf(a).localeCompare(startOf(b)));
  };

  const [india, china, ...drik] = await Promise.all([
    readGoogle("indian"),
    readGoogle("china"),
    ...years.map(readDrik),
  ]);

  years.forEach((year, i) => {
    const events = drik[i];
    for (const [id, { name, range, google }] of Object.entries(SOURCES)) {
      const [first, last] = range ?? [name!, name!];
      const from = events.get(first);
      const to = events.get(last);
      if (!from || !to || to < from) {
        console.warn(`${year} ${id}: not found, left as it was`);
        continue;
      }
      put(id, year, range ? [from, to] : from);

      const other = google && india.get(`${year} ${google}`);
      if (other && other !== from)
        console.warn(`${year} ${id}: using ${from}, but Google says ${other}`);
    }

    const lunar = china.get(`${year} Chinese New Year`);
    if (lunar) put("lunar-new-year", year, lunar);
    else console.warn(`${year} lunar-new-year: not found, left as it was`);
  });

  const lines = Object.entries(result).map(
    ([id, days]) =>
      `  ${JSON.stringify(id)}: [\n${days
        .map((d) => `    ${JSON.stringify(d).replace(",", ", ")},\n`)
        .join("")}  ],`,
  );
  writeFileSync(
    OUTPUT,
    `// Written by \`bun run festivals\`. Do not edit: the next run replaces it.
// To choose dates yourself, set \`myDates\` on the festival in festivals.ts.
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
