import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { loadInvites } from "@/lib/content";
import { fontSets } from "@/fonts";
import { STUDIO } from "@/lib/site";
import "./home.css";

/* Card look per palette, so the gallery previews each design's colours. */
const CARD: Record<string, { bg: string; seal: string }> = {
  rajputana: { bg: "radial-gradient(circle at 50% 30%,#7a1428,#2a0610 75%)", seal: "radial-gradient(circle at 35% 30%,#d94a4a,#8e1a1a 60%,#5c0f12)" },
  lake: { bg: "linear-gradient(#071a2e,#123a4a 50%,#1f5a5a)", seal: "radial-gradient(circle at 35% 30%,#3fb39b,#12695b 60%,#0a3f37)" },
  blush: { bg: "linear-gradient(#c9b6f2,#f4c6dc 60%,#ffe2ec)", seal: "radial-gradient(circle at 35% 30%,#f7a8c4,#d77ea6 60%,#b0567e)" },
  mint: { bg: "linear-gradient(#a9d3f5,#c8f0e0 60%,#ecfff7)", seal: "radial-gradient(circle at 35% 30%,#8fd9c4,#4fae99 60%,#2f7f72)" },
};
const KIND: Record<string, string> = { wedding: "Wedding", engagement: "Engagement", "baby-shower": "Baby shower", birthday: "Birthday", housewarming: "Housewarming", anniversary: "Anniversary", naming: "Naming ceremony", other: "Celebration" };

const hasCard = (slug: string) => fs.existsSync(path.join(process.cwd(), "public", "og", `${slug}-card.jpg`));

export default function Home() {
  const invites = loadInvites()
    .filter((i) => i.listed && i.sample)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
  const first = invites[0];
  return (
    <main className={`home ${fontSets.royal}`}>
      <div className="wrap">
        <header>
          <Link className="logo" href="/">NIMANTRAN STUDIO</Link>
          <a className="ig" href={STUDIO.instagram} target="_blank" rel="noopener noreferrer">{STUDIO.instagramHandle}</a>
        </header>
        <section className="hero">
          <h1>{STUDIO.tagline}</h1>
          <p>Full-screen invites that open like a film, tell your story scene by scene, and greet every guest by name. One link, shared on WhatsApp.</p>
          <div className="cta">
            {first && <Link className="btn solid" href={`/${first.slug}/`}>Watch a sample</Link>}
            <a className="btn" href={STUDIO.instagram} target="_blank" rel="noopener noreferrer">DM us on Instagram</a>
          </div>
        </section>

        <h2>Sample invites</h2>
        <p className="sub">Tap one to watch it full screen. All names are made up.</p>
        <div className="grid">
          {invites.map((i) => {
            const c = CARD[i.palette] ?? CARD.rajputana;
            const names = i.scenes.find((s) => s.type === "names");
            const gate = i.scenes[0];
            const label = names && names.type === "names" ? [names.first, names.second].filter(Boolean).join(" & ") : i.title;
            return (
              <Link key={i.slug} className="card" href={`/${i.slug}/`}>
                <div className="bgx" style={{ background: c.bg }} />
                {hasCard(i.slug) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="shot" src={`/og/${i.slug}-card.jpg`} alt="" loading="lazy" />
                ) : (
                  <div className="mono" style={{ background: c.seal }}>{gate.type === "gate" ? gate.monogram : ""}</div>
                )}
                <div className="meta">
                  <div className="kind">{KIND[i.kind]}</div>
                  <div className="nm">{label}</div>
                  <div className="tl">{i.tagline}</div>
                  <span className="open">Open invite</span>
                </div>
              </Link>
            );
          })}
        </div>

        <h2>How it works</h2>
        <p className="sub">Three steps from your story to one link you can share.</p>
        <div className="steps">
          <div className="step"><b>Share your story</b>How you met, the functions, the venues and the photos or moments you love.</div>
          <div className="step"><b>We make your film</b>We design the scenes, pick the art and music, and send you a preview link to review.</div>
          <div className="step"><b>Send one link</b>Add each guest&apos;s name to the link so the invite greets them personally. Replies come to you on WhatsApp.</div>
        </div>

        <footer>
          {STUDIO.name} · Sample invites on this site use made-up names and places.
        </footer>
      </div>
    </main>
  );
}
