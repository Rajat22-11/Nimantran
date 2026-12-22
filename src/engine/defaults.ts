import type { Scene } from "@/lib/schema";

type D = { dur: number; transition: "zoom" | "iris" | "rise" | "wipe" | "diamond" | "fade"; fx: string };

/* Calm pacing (Reel v2): entrances are 1.5x slower and every scene holds still for a beat before it leaves. */
const DUR: Record<Scene["type"], number> = { gate: 0, blessing: 9000, names: 11000, story: 9500, date: 10000, event: 9000, venue: 9500, rsvp: 0 };

/** Per-template default particle effect for each scene type. A scene's own "fx" wins. */
type FxDefaults = { byType: Partial<Record<Scene["type"], string>>; event: Record<string, string> };
const FX: Record<string, FxDefaults> = {
  "royal-cinematic": { byType: { blessing: "sparkle", names: "fireworks", story: "none", date: "petals-rose", venue: "none", rsvp: "lanterns" }, event: { marigold: "petals", henna: "sparkle", equalizer: "confetti", mandap: "petals-rose", chandelier: "sparkle", toast: "sparkle", bonfire: "sparkle", phulkari: "petals", lamp: "sparkle", dandiya: "confetti", rings: "sparkle" } },
  "pastel-lullaby": { byType: { blessing: "stars", names: "stars", story: "bubbles", date: "petals-pastel", venue: "none", rsvp: "bubbles" }, event: { bangles: "petals-pastel", thali: "sparkle", rattle: "bubbles", rings: "petals-pastel", toast: "bubbles" } },
};

export function sceneDefaults(template: string, s: Scene): D {
  /* every scene cross-fades in; a scene's own "transition" can still pick zoom, iris, rise, wipe or diamond */
  const transition = "fade" as const;
  const t = FX[template];
  let fx = t?.byType[s.type] ?? "none";
  if (s.type === "event") fx = t?.event[s.art] ?? "sparkle";
  return { dur: DUR[s.type], transition, fx };
}
