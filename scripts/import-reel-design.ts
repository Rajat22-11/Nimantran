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

type Art = "marigold" | "henna" | "equalizer" | "mandap" | "chandelier" | "bangles" | "thali" | "rattle" | "toast" | "bonfire" | "phulkari" | "lamp" | "dandiya" | "rings" | "lantern" | "crescent" | "arch" | "garland";
/** A different eyebrow per design for the same kind of function, so the samples do not all read the same. */
const pickFor = (id: number, lines: string[]) => lines[id % lines.length];
/** Function name to the nearest event art, and the line shown above the name (spec: invite-content, Event and blessing art). */
function eventArt(name: string, style: string, id = 0): { art: Art; eyebrow: string } {
  const n = name.toLowerCase();
  const e = (art: Art, ...lines: string[]) => ({ art, eyebrow: pickFor(id, lines) });
  /* a nikah, an Anand Karaj or a Muslim wedding gets no fire mandap */
  if (/nikah/.test(n) || (style === "chikan" && n === "wedding")) return e("arch", "Qubool hai", "Vows under the arch", "Three words, one promise");
  /* a walima is a feast: a lantern, never toast glasses */
  if (/walima/.test(n)) return e("lantern", "The walima feast", "Dinner with the families", "A feast in your honour");
  if (/anand karaj/.test(n)) return e("phulkari", "Four laavan, one blessing", "At the gurdwara");
  if (/haldi|halad|holud|pellikuthuru/.test(n)) return e("marigold", "The first colour", "Turmeric and laughter", "Get ready to turn yellow");
  if (/holi/.test(n)) return e("marigold", "Colours and a long lunch");
  if (/mehendi|mehndi/.test(n)) return e("henna", "Stories in henna", "Henna and songs", "An evening of mehendi");
  if (/garba|raas|dandiya/.test(n)) return e("dandiya", "Dandiya in hand", "Round and round");
  if (/jaago/.test(n)) return e("lamp", "Lamps held high", "Wake the neighbourhood");
  if (/bonfire/.test(n)) return e("bonfire", "Around the fire", "Stories by the fire");
  if (/sangeet|dhol|folk|after party|dancing/.test(n)) return e("equalizer", "Music and dancing", "Dance like family", "Turn it up");
  if (/cocktail|welcome|drinks/.test(n)) return e("toast", "To begin the evening", "Raise a glass", "Welcome, everyone");
  if (/roka|engagement|ring/.test(n)) return e("rings", "A promise to begin with", "Two rings, one promise", "The families say yes");
  if (/godh/.test(n)) return e("thali", "Blessings for the mother", "With the families");
  if (/tilak|mandvo|juroon|aiburobhaat|nichayathartham|nischayathartham|sakharpuda/.test(n)) return e("thali", "With the families", "Blessings first", "The families meet");
  if (/game|gift/.test(n)) return e("rattle", "Games for the little one");
  if (/lunch/.test(n)) return e("thali", "A long lunch", "Lunch with the family");
  if (/dinner/.test(n)) return e("toast", "Dinner and stories", "A table for everyone", "Raise a glass");
  if (/reception/.test(n)) return e("chandelier", "One more toast", "An evening in your honour", "Dinner and dancing");
  if (/vows/.test(n)) return e("mandap", "As the sun goes down");
  if (/muhurtham|lagna|biye|biya|vivah/.test(n)) return e("mandap", "The wedding", "The sacred moment", "Seven steps together");
  return e("mandap", "The wedding", "The sacred moment", "Seven steps together");
}

/** A function's place that is really a note ("Same venue", "wear white", "Till the DJ stops") is not a place. */
const NOTE = /same (venue|lawns|place)|^wear |till the|bring your|^dress code/i;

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
    return { ...e, day, ...eventArt(e.name, d.style, d.id) };
  });
  const mainEv = evs.find((e) => iso(e.day) === iso(main) && (e.art === "mandap" || /nikah|anand|wedding/i.test(e.eyebrow + e.name))) ?? evs.find((e) => iso(e.day) === iso(main)) ?? evs[evs.length - 1];
  const at = `${iso(main)}T${clock(mainEv.time, "19:00")}:00+05:30`;
  const first = evs.reduce((a, e) => (e.day < a ? e.day : a), main);
  const last = evs.reduce((a, e) => (e.day > a ? e.day : a), main);
  const days = Math.round((last.getTime() - first.getTime()) / 864e5) + 1;
  const sameMonth = first.getUTCMonth() === last.getUTCMonth();
  const range = days === 1 ? `${first.getUTCDate()} ${MONTHS[first.getUTCMonth()]}` : sameMonth ? `${first.getUTCDate()} to ${last.getUTCDate()} ${MONTHS[last.getUTCMonth()]}` : `${first.getUTCDate()} ${MONTHS[first.getUTCMonth()]} to ${last.getUTCDate()} ${MONTHS[last.getUTCMonth()]}`;
  const shortRange = range.replace(/([A-Z][a-z]{2})[a-z]+/g, "$1") + ` ${last.getUTCFullYear()}`;
  /* a "wedding" design whose functions are only a roka, an engagement and a dinner is an engagement */
  const engagementOnly = evs.some((e) => e.art === "rings") && !evs.some((e) => e.art === "mandap" || e.art === "phulkari" || /nikah/i.test(e.name));
  const kind = KIND[d.event] ?? (engagementOnly ? "engagement" : "wedding");
  const a = d.names.a, b = d.names.b;
  const pair = b ? `${a} & ${b}` : a;
  const pairAnd = b ? `${a} and ${b}` : a;
  const occasion = d.event === "baby shower" ? "godh bharai" : kind === "engagement" && d.event === "wedding" ? "engagement" : d.event;
  const hello = d.style === "nikah" || d.style === "chikan" ? "Assalamu alaikum!" : "Namaste!";
  const invocation = d.blessing || d.native_line || undefined;
  const starry = ["nikah", "starry", "lanterns", "neon", "deco", "pastel", "monsoon", "peony"].includes(d.style);
  /* notes are not places; "Awadh Lawns" is the same place as "Awadh Lawns, Gomti Nagar" */
  let lastPlace = "";
  for (const e of evs) {
    if (NOTE.test(e.place)) e.place = lastPlace || d.city;
    lastPlace = e.place;
  }
  const head = (p: string) => p.split(",")[0].trim().toLowerCase();
  const places = [...new Set(evs.map((e) => e.place))].filter((p, _, all) => !all.some((q) => q !== p && head(q) === head(p) && q.length > p.length));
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
      { type: "blessing", ...(invocation ? { invocation } : {}), lines: [cap(d.intro_line)], art: starry ? "stars" : pickFor(d.id, ["diyas", "kalash", "toran", "lotus", "bells"]) },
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
