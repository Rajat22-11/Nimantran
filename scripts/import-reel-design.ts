/**
 * Turns Instagram Reel design files into website invites for the reel-styles template.
 *   npm run import:reel -- <path/to/designs/27-kolam-chettinad.json> [more files] [--force] [--out <folder>]
 * Writes content/invites/<slug>.json (sample, names first, the design's own style as the palette)
 * and prints each slug. The music file public/music/<slug>.mp3 is made by tools/reel-styles/music.py.
 * Existing files are kept unless --force is given.
 */
import fs from "node:fs";
import path from "node:path";
import { invite } from "../src/lib/schema";

type Design = {
  id: number;
  slug: string;
  style: string;
  event: string;
  theme?: string;
  region?: string;
  names: { a: string; b?: string };
  amp?: string;
  blessing?: string;
  native_line?: string;
  eyebrow: string;
  intro_line: string;
  invite_line: string;
  date_label: string;
  city: string;
  year: string;
  story: { year: string; title: string; text: string; icon: string }[];
  events: { name: string; date: string; time: string; place: string }[];
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const NUM = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Slugs that are a single word read like a style name; add the occasion so the link says what it is. */
function slugFor(d: Design) {
  return d.slug.includes("-") ? d.slug : `${d.slug}-${d.event.replace(/\s+/g, "-")}`;
}

/** City to the region the home page filters by. */
const REGION: Record<string, string> = {
  Udaipur: "North", Jodhpur: "North", Jaisalmer: "North", Jaipur: "North", "New Delhi": "North", Amritsar: "North", Lucknow: "North",
  Varanasi: "North", Srinagar: "North", Indore: "North",
  Mumbai: "West", Pune: "West", Lonavala: "West", Nashik: "West", Vadodara: "West", Ahmedabad: "West", "Bhuj, Kutch": "West", "South Goa": "West",
  Kochi: "South", Madurai: "South", Mysuru: "South", Bengaluru: "South", Karaikudi: "South", Hampi: "South", Thanjavur: "South", Coorg: "South", Hyderabad: "South",
  Patna: "East", Kolkata: "East", Guwahati: "East", Puri: "East",
};

const KIND: Record<string, "wedding" | "engagement" | "baby-shower"> = { "baby shower": "baby-shower", engagement: "engagement", roka: "engagement" };

type Art = "marigold" | "henna" | "equalizer" | "mandap" | "chandelier" | "bangles" | "thali" | "rattle";
/** Function name to the nearest event art, and the line shown above the name. */
function eventArt(name: string, style: string): { art: Art; eyebrow: string } {
  const n = name.toLowerCase();
  /* a nikah, an Anand Karaj or a Muslim wedding gets no fire mandap */
  if (/nikah/.test(n) || (style === "chikan" && n === "wedding")) return { art: "chandelier", eyebrow: "The nikah" };
  if (/anand karaj/.test(n)) return { art: "marigold", eyebrow: "Four laavan, one blessing" };
  if (/haldi|halad|holud|pellikuthuru/.test(n)) return { art: "marigold", eyebrow: "The first colour" };
  if (/holi/.test(n)) return { art: "marigold", eyebrow: "Colours and a long lunch" };
  if (/mehendi|mehndi/.test(n)) return { art: "henna", eyebrow: "Stories in henna" };
  if (/sangeet|garba|dhol|jaago|folk|after party|dancing/.test(n)) return { art: "equalizer", eyebrow: "Music and dancing" };
  if (/cocktail|welcome/.test(n)) return { art: "chandelier", eyebrow: "To begin the evening" };
  if (/roka|engagement|ring/.test(n)) return { art: "bangles", eyebrow: "A promise to begin with" };
  if (/tilak|mandvo|juroon|aiburobhaat|nichayathartham|nischayathartham|sakharpuda|godh/.test(n)) return { art: "thali", eyebrow: "With the families" };
  if (/game|gift/.test(n)) return { art: "rattle", eyebrow: "Games for the little one" };
  if (/reception|walima|dinner|lunch|bonfire/.test(n)) return { art: "chandelier", eyebrow: "One more toast" };
  if (/vows/.test(n)) return { art: "mandap", eyebrow: "As the sun goes down" };
  return { art: "mandap", eyebrow: "The wedding" };
}

function dayOf(label: string, year: number) {
  const m = label.match(/(\d{1,2})\s+([A-Za-z]+)/);
  if (!m) throw new Error(`cannot read the date "${label}"`);
  const mi = MONTHS.findIndex((x) => x.toLowerCase().startsWith(m[2].toLowerCase().slice(0, 3)));
  if (mi < 0) throw new Error(`cannot read the month in "${label}"`);
  return new Date(Date.UTC(year, mi, Number(m[1])));
}

/** "6 PM" -> "18:00"; "After Jumma" -> "14:00"; anything else -> fallback. */
function clock(t: string, fallback: string) {
  if (/jumma/i.test(t)) return "14:00";
  const m = t.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return fallback;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2] ?? "00"}`;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);
const longDay = (d: Date) => `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;

export function convert(d: Design, order: number) {
  const year = Number(d.year);
  const main = dayOf(d.date_label, year);
  const said = d.date_label.split("·")[0].trim();
  const warnings: string[] = [];
  if (said && said !== WEEKDAYS[main.getUTCDay()]) warnings.push(`date label says ${said} but ${iso(main)} is a ${WEEKDAYS[main.getUTCDay()]}; the invite uses the real weekday`);
  const evs = d.events.map((e) => {
    let day = dayOf(e.date, year);
    if (day.getTime() - main.getTime() > 200 * 864e5) day = dayOf(e.date, year - 1); // a December function before a January wedding
    return { ...e, day, ...eventArt(e.name, d.style) };
  });
  const mainEv = evs.find((e) => iso(e.day) === iso(main) && (e.art === "mandap" || /nikah|anand|wedding/i.test(e.eyebrow + e.name))) ?? evs.find((e) => iso(e.day) === iso(main)) ?? evs[evs.length - 1];
  const at = `${iso(main)}T${clock(mainEv.time, "19:00")}:00+05:30`;
  const first = evs.reduce((a, e) => (e.day < a ? e.day : a), main);
  const last = evs.reduce((a, e) => (e.day > a ? e.day : a), main);
  const days = Math.round((last.getTime() - first.getTime()) / 864e5) + 1;
  const sameMonth = first.getUTCMonth() === last.getUTCMonth();
  const range = days === 1 ? `${first.getUTCDate()} ${MONTHS[first.getUTCMonth()]}` : sameMonth ? `${first.getUTCDate()} to ${last.getUTCDate()} ${MONTHS[last.getUTCMonth()]}` : `${first.getUTCDate()} ${MONTHS[first.getUTCMonth()]} to ${last.getUTCDate()} ${MONTHS[last.getUTCMonth()]}`;
  const shortRange = range.replace(/([A-Z][a-z]{2})[a-z]+/g, "$1") + ` ${last.getUTCFullYear()}`;
  const kind = KIND[d.event] ?? "wedding";
  const a = d.names.a, b = d.names.b;
  const pair = b ? `${a} & ${b}` : a;
  const pairAnd = b ? `${a} and ${b}` : a;
  const occasion = d.event === "baby shower" ? "godh bharai" : d.event;
  const hello = d.style === "nikah" || d.style === "chikan" ? "Assalamu alaikum!" : "Namaste!";
  const invocation = d.blessing || d.native_line || undefined;
  const starry = ["nikah", "starry", "lanterns", "neon", "deco", "pastel", "monsoon", "peony"].includes(d.style);
  const places = [...new Set(d.events.map((e) => e.place))];
  const placeText = places.length > 1 ? `${places.slice(0, -1).join(", ")} and ${places[places.length - 1]}.` : `${places[0]}.`;

  const inv = {
    $schema: "../invite.schema.json",
    slug: slugFor(d),
    sample: true,
    order,
    kind,
    region: REGION[d.city] ?? undefined,
    template: "reel-styles",
    palette: d.style,
    namesFirst: true,
    title: `${pair} · ${cap(occasion)} invite`,
    description: `${d.theme ?? cap(d.style)}, in the style of our Instagram Reels. A sample ${occasion} invite with made-up names.`.slice(0, 200),
    tagline: `${d.city} · ${shortRange}`.slice(0, 60),
    music: `/music/${slugFor(d)}.mp3`,
    scenes: [
      { type: "gate", monogram: b ? `${a[0]}|${b[0]}` : a.slice(0, 2).toUpperCase() },
      { type: "blessing", ...(invocation ? { invocation } : {}), lines: [cap(d.intro_line)], art: starry ? "stars" : "diyas" },
      { type: "names", eyebrow: d.eyebrow, first: a, ...(b ? { joiner: d.amp ?? "&", second: b } : {}), line: d.invite_line, backdrop: "none" },
      ...d.story.map((s) => ({ type: "story", year: s.year, title: s.title, text: s.text, icon: s.icon })),
      { type: "date", at, line: days > 1 ? `${NUM[days] ?? days} days of celebration, ${range}` : `One day of celebration, ${range}` },
      ...evs.map((e) => ({ type: "event", art: e.art, eyebrow: e.eyebrow, name: e.name, when: `${longDay(e.day)} · ${e.time}`, where: e.place })),
      { type: "venue", place: d.city, mapUrl: `https://maps.google.com/?q=${encodeURIComponent(d.city)}`, text: `${placeText} Directions and stay details come with your personal invite.` },
      {
        type: "rsvp",
        heading: "Will you join us?",
        text: kind === "baby-shower" ? "Your blessings mean the world to the little one." : "Your blessings would make our day complete.",
        yesMessage: `${hello} {guest} will be at ${pairAnd}'s ${occasion} in ${d.city}.`,
        noMessage: `${hello} {guest} sends love and blessings to ${pairAnd}.`,
      },
    ],
  };
  invite.parse(inv); // throws with the field if anything is off
  return { inv, warnings };
}

if (process.argv[1]?.endsWith("import-reel-design.ts")) {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const oi = args.indexOf("--out");
  const outDir = oi >= 0 ? args[oi + 1] : path.join(process.cwd(), "content", "invites");
  const files = args.filter((x, i) => !x.startsWith("--") && (oi < 0 || i !== oi + 1));
  if (!files.length) {
    console.error("Usage: npm run import:reel -- <design.json> [more] [--force]");
    process.exit(1);
  }
  for (const f of files) {
    const d = JSON.parse(fs.readFileSync(f, "utf8")) as Design;
    const { inv, warnings } = convert(d, 10 + d.id);
    const out = path.join(outDir, `${inv.slug}.json`);
    warnings.forEach((w) => console.warn(`warn ${inv.slug}: ${w}`));
    if (fs.existsSync(out) && !force) {
      console.log(`skip ${inv.slug} (exists; --force to overwrite)`);
      continue;
    }
    fs.writeFileSync(out, JSON.stringify(inv, null, 2) + "\n");
    console.log(inv.slug);
  }
}
