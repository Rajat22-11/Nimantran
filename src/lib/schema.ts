import { z } from "zod";
import { ICON_NAMES } from "../art/icons";

/**
 * Content model for one invite. Every invite lives in content/invites/<slug>.json
 * and is checked against this schema by `npm run validate` (also run before every build).
 * See openspec/specs/invite-content/spec.md for the behaviour this must satisfy.
 */

export const RESERVED_SLUGS = [
  "api", "samples", "studio", "about", "pricing", "contact", "admin", "_next", "music", "og", "fonts", "index", "404",
];

const transition = z.enum(["zoom", "iris", "rise", "wipe", "diamond", "fade"]);
const fx = z.enum(["none", "sparkle", "fireworks", "petals", "petals-rose", "petals-pastel", "confetti", "lanterns", "stars", "bubbles"]);

/** Fields every scene may set. dur is in milliseconds; 0 means the scene waits for a tap. */
const base = {
  id: z.string().regex(/^[a-z0-9-]+$/).optional(),
  dur: z.number().int().min(0).max(30000).optional(),
  transition: transition.optional(),
  fx: fx.optional(),
  /** Any CSS background value, to override the template's default for this scene. */
  bg: z.string().max(300).optional(),
  /** "light" switches the scene to dark ink on a light background. */
  ink: z.enum(["light", "dark"]).optional(),
};

export const storyArt = z.enum(["chai", "mountains", "ring", "boat", "plane", "cradle", "booties", "heartbeat"]);
export const eventArt = z.enum(["marigold", "henna", "equalizer", "mandap", "chandelier", "bangles", "thali", "rattle", "toast", "bonfire", "phulkari", "lamp", "dandiya", "rings", "lantern", "crescent", "arch", "garland"]);
export const blessingArt = z.enum(["diyas", "stars", "kalash", "lotus", "toran", "bells", "lamp", "crescent"]);
/** "none" leaves the template's own artwork as the backdrop (reel-styles). */
export const backdrop = z.enum(["palace", "lake-palace", "clouds", "none"]);
/** Line icons for story badges (the Instagram Reel set). */
export const storyIcon = z.enum(ICON_NAMES);

const gate = z.object({
  type: z.literal("gate"),
  ...base,
  eyebrow: z.string().default("An invitation for"),
  defaultGuest: z.string().default("our dearest family and friends"),
  monogram: z.string().max(5),
  cta: z.string().default("Tap the seal to open"),
  note: z.string().default("Sound on for the full experience"),
});

const blessing = z.object({
  type: z.literal("blessing"),
  ...base,
  invocation: z.string().optional(),
  lines: z.array(z.string()).min(1).max(3),
  art: blessingArt.default("diyas"),
});

const names = z.object({
  type: z.literal("names"),
  ...base,
  eyebrow: z.string(),
  first: z.string(),
  joiner: z.string().default("&"),
  second: z.string().optional(),
  line: z.string(),
  backdrop: backdrop.default("palace"),
});

const story = z.object({
  type: z.literal("story"),
  ...base,
  year: z.string().max(12).optional(),
  title: z.string(),
  text: z.string().max(220),
  /** an illustration, or ... */
  art: storyArt.optional(),
  /** ... a round badge with a line icon in the palette's colours */
  icon: storyIcon.optional(),
}).refine((s) => s.art || s.icon, { message: "a story needs art or an icon" });

const date = z.object({
  type: z.literal("date"),
  ...base,
  eyebrow: z.string().default("Save the date"),
  /** ISO date-time with offset, e.g. 2027-02-14T19:00:00+05:30. Drives the calendar card and the countdown. */
  at: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/),
  line: z.string(),
  countdown: z.boolean().default(true),
});

const event = z.object({
  type: z.literal("event"),
  ...base,
  eyebrow: z.string(),
  name: z.string(),
  when: z.string(),
  where: z.string(),
  art: eventArt,
});

const venue = z.object({
  type: z.literal("venue"),
  ...base,
  eyebrow: z.string().default("Where it all happens"),
  place: z.string(),
  text: z.string(),
  mapUrl: z.url().optional(),
  mapLabel: z.string().default("Open in Maps"),
});

const rsvp = z.object({
  type: z.literal("rsvp"),
  ...base,
  /** {guest} is replaced with the guest name from the link, or defaultDear. */
  dear: z.string().default("Dear {guest}"),
  defaultDear: z.string().default("Dear family and friends"),
  heading: z.string(),
  text: z.string(),
  yes: z.string().default("Yes, with joy"),
  no: z.string().default("Sending blessings"),
  thanksYes: z.string().default("We cannot wait to celebrate with you."),
  thanksNo: z.string().default("We will miss you, and we feel your blessings."),
  /** WhatsApp message templates. {guest} becomes the guest name or "Our family". */
  yesMessage: z.string(),
  noMessage: z.string(),
  /** Optional WhatsApp number in international format without + (e.g. 919800000000). Empty lets the guest pick a chat. */
  whatsapp: z.string().regex(/^\d{8,15}$/).optional(),
  whatsappLabel: z.string().default("Tell us on WhatsApp"),
});

export const scene = z.discriminatedUnion("type", [gate, blessing, names, story, date, event, venue, rsvp]);

export const invite = z
  .object({
    $schema: z.string().optional(),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "slug must be lowercase words joined by hyphens")
      .max(60)
      .refine((s) => !RESERVED_SLUGS.includes(s), "slug is reserved for a site page"),
    /** true for demos with made-up people: shows a 'sample' line and lists it on the home page. */
    sample: z.boolean(),
    /** false keeps the page reachable by link but hides it from the home page gallery. */
    listed: z.boolean().default(true),
    /** Region the home page gallery filters by. */
    region: z.enum(["North", "West", "South", "East"]).optional(),
    /** Position on the home page gallery, lowest first. */
    order: z.number().int().default(100),
    kind: z.enum(["wedding", "engagement", "baby-shower", "birthday", "housewarming", "anniversary", "naming", "other"]),
    /** The function this invite is for when it is one part of a wedding (e.g. "Haldi", "Sangeet"): shown on the gallery card instead of the occasion. */
    occasion: z.string().max(24).optional(),
    template: z.string(),
    palette: z.string(),
    lang: z.string().default("en"),
    title: z.string().max(80),
    description: z.string().max(200),
    /** Short label for the home page card, e.g. "Jaipur · Feb 2027". */
    tagline: z.string().max(60),
    music: z.string().regex(/^\/music\/[a-z0-9-]+\.mp3$/).optional(),
    /** true plays the names scene straight after the gate, before the blessing. */
    namesFirst: z.boolean().default(false),
    scenes: z.array(scene).min(3),
  })
  .superRefine((inv, ctx) => {
    if (inv.scenes[0]?.type !== "gate") ctx.addIssue({ code: "custom", message: "the first scene must be a gate", path: ["scenes", 0] });
    const last = inv.scenes[inv.scenes.length - 1];
    if (last?.type !== "rsvp") ctx.addIssue({ code: "custom", message: "the last scene must be an rsvp", path: ["scenes"] });
    if (inv.scenes.filter((s) => s.type === "gate").length > 1) ctx.addIssue({ code: "custom", message: "only one gate scene is allowed", path: ["scenes"] });
  });

export type Invite = z.infer<typeof invite>;
export type Scene = z.infer<typeof scene>;
export type SceneOf<T extends Scene["type"]> = Extract<Scene, { type: T }>;
