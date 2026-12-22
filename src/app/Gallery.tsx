"use client";

import Link from "next/link";
import { useState } from "react";

/** One gallery card, prepared on the server (src/app/page.tsx). */
export type Card = { slug: string; kind: string; kindLabel: string; kindGroup: string; region?: string; label: string; tagline: string; bg: string; seal: string; monogram: string; shot: boolean };

const REGIONS = ["North", "West", "South", "East"];
const PLURAL: Record<string, string> = { Wedding: "Weddings", Engagement: "Engagements", "Baby shower": "Baby showers", Birthday: "Birthdays", Housewarming: "Housewarmings", Anniversary: "Anniversaries", "Naming ceremony": "Naming ceremonies", Celebration: "Celebrations" };

/** Sample gallery with occasion and region filters (spec: studio-site, Sample gallery). */
export default function Gallery({ cards }: { cards: Card[] }) {
  const [kind, setKind] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const kinds = [...new Map(cards.map((c) => [c.kind, c.kindGroup])).entries()];
  const regions = REGIONS.filter((r) => cards.some((c) => c.region === r));
  const match = (k: string | null, r: string | null) => cards.filter((c) => (!k || c.kind === k) && (!r || c.region === r));
  const shown = match(kind, region);
  /* a chip that would show nothing with the other row's choice is greyed out, so the grid is never empty */
  const chip = (on: boolean, label: string, act: () => void, empty = false) => (
    <button key={label} type="button" className={`chip${on ? " on" : ""}`} aria-pressed={on} disabled={empty && !on} onClick={act}>
      {label}
    </button>
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter samples">
        <div className="chips">
          {chip(!kind, "All occasions", () => setKind(null))}
          {kinds.map(([k, l]) => chip(kind === k, PLURAL[l] ?? l, () => setKind(kind === k ? null : k), !match(k, region).length))}
        </div>
        {regions.length > 1 && (
          <div className="chips">
            {chip(!region, "All regions", () => setRegion(null))}
            {regions.map((r) => chip(region === r, r, () => setRegion(region === r ? null : r), !match(kind, r).length))}
          </div>
        )}
        <p className="count" aria-live="polite">
          {shown.length} {shown.length === 1 ? "sample" : "samples"}
        </p>
      </div>
      {!shown.length && (
        <p className="empty">
          No samples for this choice yet.{" "}
          <button type="button" className="chip" onClick={() => (setKind(null), setRegion(null))}>Show all samples</button>
        </p>
      )}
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
