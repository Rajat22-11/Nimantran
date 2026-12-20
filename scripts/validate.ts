/** Checks every invite in content/invites against the content spec. Runs before every build. */
import { loadInvites } from "../src/lib/content";

try {
  const all = loadInvites();
  for (const i of all) console.log(`ok  /${i.slug}/  (${i.template}/${i.palette}, ${i.scenes.length} scenes${i.sample ? ", sample" : ""})`);
  console.log(`${all.length} invite(s) valid`);
} catch (e) {
  console.error(`Invalid invite content: ${(e as Error).message}`);
  process.exit(1);
}
