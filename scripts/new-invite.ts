/**
 * Starts a new invite from an existing one.
 *   npm run new:invite -- <new-slug> [--from <existing-slug>]
 * Copies the content file with the new slug, marks it as not a sample and unlisted,
 * and prints the OpenSpec change to create next.
 */
import fs from "node:fs";
import path from "node:path";

const [slug, flag, fromArg] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error("Usage: npm run new:invite -- <new-slug> [--from <existing-slug>]   (slug: lowercase words joined by hyphens)");
  process.exit(1);
}
const from = flag === "--from" && fromArg ? fromArg : "vihaan-weds-kavya";
const dir = path.join(process.cwd(), "content", "invites");
const target = path.join(dir, `${slug}.json`);
if (fs.existsSync(target)) {
  console.error(`${target} already exists`);
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(path.join(dir, `${from}.json`), "utf8"));
data.slug = slug;
data.sample = false;
data.listed = false;
fs.writeFileSync(target, JSON.stringify(data, null, 2) + "\n");
console.log(`Created content/invites/${slug}.json from ${from}.`);
console.log(`Next: npx openspec new change add-invite-${slug}  (then fill proposal, specs/invites/${slug}/spec.md, tasks)`);
