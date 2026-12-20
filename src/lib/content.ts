import fs from "node:fs";
import path from "node:path";
import { invite, type Invite } from "./schema";
import { getTemplate } from "@/templates";

const DIR = path.join(process.cwd(), "content", "invites");

/** Reads and validates every invite. Runs at build time only (static export). */
export function loadInvites(): Invite[] {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).sort();
  const seen = new Set<string>();
  return files.map((file) => {
    const raw = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
    const parsed = invite.safeParse(raw);
    if (!parsed.success) {
      throw new Error(`${file}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
    }
    const inv = parsed.data;
    if (file !== `${inv.slug}.json`) throw new Error(`${file}: file name must be ${inv.slug}.json`);
    if (seen.has(inv.slug)) throw new Error(`${file}: duplicate slug ${inv.slug}`);
    seen.add(inv.slug);
    const t = getTemplate(inv.template);
    if (!t) throw new Error(`${file}: unknown template "${inv.template}"`);
    if (!t.palettes.includes(inv.palette)) throw new Error(`${file}: template ${inv.template} has no palette "${inv.palette}" (has ${t.palettes.join(", ")})`);
    if (inv.music && !fs.existsSync(path.join(process.cwd(), "public", inv.music))) throw new Error(`${file}: music file public${inv.music} is missing`);
    return inv;
  });
}

export function getInvite(slug: string): Invite | undefined {
  return loadInvites().find((i) => i.slug === slug);
}
