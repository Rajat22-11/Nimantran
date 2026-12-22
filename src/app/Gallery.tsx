"use client";

import Link from "next/link";
import { useState } from "react";

/** One gallery card, prepared on the server (src/app/page.tsx). */
export type Card = { slug: string; kind: string; kindLabel: string; region?: string; label: string; tagline: string; bg: string; seal: string; monogram: string; shot: boolean };

const REGIONS = ["North", "West", "South", "East"];
const PLURAL: Record<string, string> = { Wedding: "Weddings", Engagement: "Engagements", "Baby shower": "Baby showers", Birthday: "Birthdays", Housewarming: "Housewarmings", Anniversary: "Anniversaries", "Naming ceremony": "Naming ceremonies", Celebration: "Celebrations" };

/** Sample gallery with occasion and region filters (spec: studio-site, Sample gallery). */
export default function Gallery({ cards }: { cards: Card[] }) {
  const [kind, setKind] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const kinds = [...new Map(cards.map((c) => [c.kind, c.kindLabel])).entries()];
  const regions = REGIONS.filter((r) => cards.some((c) => c.region === r));
  const shown = cards.filter((c) => (!kind || c.kind === kind) && (!region || c.region === region));
  const chip = (on: boolean, label: string, act: () => void) => (
    <button key={label} type="button" className={`chip${on ? " on" : ""}`} aria-pressed={on} onClick={act}>
      {label}
    </button>
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter samples">
        <div className="chips">
          {chip(!kind, "All occasions", () => setKind(null))}
          {kinds.map(([k, l]) => chip(kind === k, PLURAL[l] ?? l, () => setKind(kind === k ? null : k)))}
        </div>
        {regions.length > 1 && (
          <div className="chips">
            {chip(!region, "All regions", () => setRegion(null))}
            {regions.map((r) => chip(region === r, r, () => setRegion(region === r ? null : r)))}
          </div>
        )}
        <p className="count" aria-live="polite">
          {shown.length} {shown.length === 1 ? "sample" : "samples"}
        </p>
      </div>
      <div className="grid">
        {shown.map((c) => (
          <Link key={c.slug} className="card" href={`/${c.slug}/`}>
            <div className="bgx" style={{ background: c.bg }} />
            {c.shot ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="shot" src={`/og/${c.slug}-card.jpg`} alt="" loading="lazy" decoding="async" width={540} height={840} />
            ) : (
              <div className="mono" style={{ background: c.seal }}>{c.monogram}</div>
            )}
            <div className="meta">
              <div className="kind">{c.kindLabel}{c.region ? ` · ${c.region}` : ""}</div>
              <div className="nm">{c.label}</div>
              <div className="tl">{c.tagline}</div>
              <span className="open">Open invite</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
