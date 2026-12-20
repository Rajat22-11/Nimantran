import type { Scene } from "@/lib/schema";

type D = { dur: number; transition: "zoom" | "iris" | "rise" | "wipe" | "diamond"; fx: string };

const DUR: Record<Scene["type"], number> = { gate: 0, blessing: 6000, names: 7500, story: 6500, date: 7000, event: 6500, venue: 6500, rsvp: 0 };
const STORY_TR = ["rise", "wipe", "diamond"] as const;
const EVENT_TR = ["iris", "wipe", "diamond", "iris", "rise"] as const;

/** Per-template default particle effect for each scene type. A scene's own "fx" wins. */
type FxDefaults = { byType: Partial<Record<Scene["type"], string>>; event: Record<string, string> };
const FX: Record<string, FxDefaults> = {
  "royal-cinematic": { byType: { blessing: "sparkle", names: "fireworks", story: "none", date: "petals-rose", venue: "none", rsvp: "lanterns" }, event: { marigold: "petals", henna: "sparkle", equalizer: "confetti", mandap: "petals-rose", chandelier: "sparkle" } },
  "pastel-lullaby": { byType: { blessing: "stars", names: "stars", story: "bubbles", date: "petals-pastel", venue: "none", rsvp: "bubbles" }, event: { bangles: "petals-pastel", thali: "sparkle", rattle: "bubbles" } },
};

export function sceneDefaults(template: string, s: Scene, i: number, all: Scene[]): D {
  const before = all.slice(0, i).filter((x) => x.type === s.type).length;
  const transition =
    s.type === "story" ? STORY_TR[before % 3] : s.type === "event" ? EVENT_TR[before % 5] : s.type === "names" ? "iris" : s.type === "venue" ? "wipe" : "zoom";
  const t = FX[template];
  let fx = t?.byType[s.type] ?? "none";
  if (s.type === "event") fx = t?.event[s.art] ?? "sparkle";
  return { dur: DUR[s.type], transition, fx };
}
