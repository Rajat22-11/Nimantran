import type { CSSProperties, ReactNode } from "react";
import { ICONS } from "./icons";

/** CSS custom properties helper: v({ d: ".3s" }) -> { "--d": ".3s" } */
export const v = (o: Record<string, string | number>): CSSProperties =>
  Object.fromEntries(Object.entries(o).map(([k, val]) => [`--${k}`, String(val)])) as CSSProperties;

const f1 = (n: number) => n.toFixed(1);

/* ---------- backdrops for the names scene ---------- */

function towers(color: string, lit: string) {
  const out: ReactNode[] = [<rect key="base" x="0" y="250" width="800" height="90" fill={color} />];
  const list: [number, number, number][] = [[40, 170, 60], [130, 120, 90], [250, 150, 70], [330, 70, 140], [480, 150, 70], [570, 120, 90], [690, 170, 60]];
  list.forEach(([x, y, w], ti) => {
    out.push(<rect key={`t${ti}`} x={x} y={y} width={w} height={340 - y} fill={color} />);
    out.push(<path key={`d${ti}`} d={`M${x - 4} ${y} Q${x + w / 2} ${y - w * 0.75} ${x + w + 4} ${y}Z`} fill={color} />);
    out.push(<rect key={`s${ti}`} x={x + w / 2 - 2} y={y - w * 0.75 - 16} width="4" height="18" fill={color} />);
    for (let i = 0; i < Math.floor(w / 22); i++)
      for (let r = 0; r < 3; r++)
        out.push(<path key={`w${ti}-${i}-${r}`} d={`M${x + 8 + i * 22} ${y + 30 + r * 40} v18 h10 v-18 q-5-8-10 0z`} fill={lit} opacity={0.35 + ((i + r) % 3) * 0.2} />);
  });
  for (let i = 0; i < 40; i++) out.push(<rect key={`c${i}`} x={i * 20} y="238" width="10" height="12" fill={color} />);
  return out;
}

export function Backdrop({ kind }: { kind: string }) {
  if (kind === "none") return null;
  if (kind === "clouds")
    return (
      <>
        <div className="moon crescent a fade" style={v({ d: ".6s" })} />
        <svg className="clouds" viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <g className="cloudrow back">
            <path d="M-40 230 q60-80 140-40 q40-70 130-30 q70-50 140 10 q60-40 120 10 q70-30 130 20 q60-10 120 30 V300 H-40z" fill="var(--cloud2)" />
          </g>
          <g className="cloudrow front">
            <path d="M-60 270 q70-70 150-30 q50-60 140-20 q80-50 150 10 q70-30 130 20 q60-30 140 20 q40 0 110 20 V300 H-60z" fill="var(--cloud1)" />
          </g>
        </svg>
      </>
    );
  if (kind === "lake-palace")
    return (
      <>
        <div className="moon a fade" style={v({ d: ".6s" })} />
        <svg className="palace lake" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <g transform="translate(0 20) scale(1 .86)">{towers("var(--skyline)", "var(--windows)")}</g>
          <rect x="0" y="312" width="800" height="110" fill="var(--water)" />
          <g transform="translate(0 604) scale(1 -.86)" opacity=".28" className="reflect">{towers("var(--skyline)", "var(--windows)")}</g>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} className="wave" style={v({ d: `${i * 0.4}s` })} d={`M${60 + i * 150} ${330 + (i % 3) * 22} h70`} stroke="var(--windows)" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
          ))}
        </svg>
      </>
    );
  return (
    <>
      <div className="moon a fade" style={v({ d: ".6s" })} />
      <svg className="palace" viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {towers("var(--skyline)", "var(--windows)")}
      </svg>
    </>
  );
}

/* ---------- blessing art ---------- */

export function BlessingArt({ kind }: { kind: string }) {
  if (kind === "stars")
    return (
      <div className="starline">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} className="star5" style={v({ d: `${2.2 + i * 0.4}s` })} viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="var(--accent)" />
          </svg>
        ))}
      </div>
    );
  return (
    <div className="diyas">
      {[2.2, 2.6, 3, 3.4, 3.8].map((d) => (
        <div className="diya" key={d}>
          <div className="flame" style={v({ d: `${d}s` })} />
        </div>
      ))}
    </div>
  );
}

/* ---------- story icon badge (reel-styles): the Reels' line icons in the palette's colours, drawn stroke by stroke ---------- */

const ICON_SVG: Record<string, string> = Object.fromEntries(
  Object.entries(ICONS).map(([k, v]) => [k, v.replace(/<(path|circle|rect|ellipse|line|polyline)\b/g, '<$1 pathLength="100"')]),
);

export function IconBadge({ kind }: { kind: string }) {
  return (
    <svg className="art badge" viewBox="0 0 200 200" aria-hidden="true">
      <circle className="ring1" cx="100" cy="100" r="86" />
      <circle className="ring2" cx="100" cy="100" r="76" />
      <g className="ic" transform="translate(52 52) scale(.96)" dangerouslySetInnerHTML={{ __html: ICON_SVG[kind] ?? ICON_SVG.heart }} />
    </svg>
  );
}

/* ---------- story art ---------- */

export function StoryArt({ kind }: { kind: string }) {
  switch (kind) {
    case "chai":
      return (
        <svg className="art" viewBox="0 0 420 210" aria-hidden="true">
          <g className="cupl">
            <path d="M110 90h70l-8 80h-54z" fill="#f4e6c8" />
            <path d="M180 108q24 4 18 26t-24 18" fill="none" stroke="#f4e6c8" strokeWidth="7" />
            <path d="M116 100h58" stroke="#c46a2a" strokeWidth="10" />
            <path className="steam" style={v({ d: ".8s" })} d="M130 80q-10-14 0-28t0-28" />
            <path className="steam" style={v({ d: "1.6s" })} d="M152 80q-10-14 0-28t0-28" />
          </g>
          <g className="cupr">
            <path d="M240 90h70l-8 80h-54z" fill="#f4e6c8" />
            <path d="M240 108q-24 4-18 26t24 18" fill="none" stroke="#f4e6c8" strokeWidth="7" />
            <path d="M246 100h58" stroke="#c46a2a" strokeWidth="10" />
            <path className="steam" style={v({ d: "1.2s" })} d="M268 80q-10-14 0-28t0-28" />
            <path className="steam" style={v({ d: "2s" })} d="M290 80q-10-14 0-28t0-28" />
          </g>
          <path className="heart" d="M210 74c-14-14-34-2-26 14l26 22 26-22c8-16-12-28-26-14z" fill="#ff6b7a" />
        </svg>
      );
    case "mountains":
      return (
        <svg className="art" viewBox="0 0 420 220" aria-hidden="true">
          <circle className="sun" cx="210" cy="128" r="46" fill="#ffe08a" />
          <path className="draw" style={v({ len: 700, t: "2.4s" })} d="M0 200 L90 90 L150 150 L230 60 L300 140 L350 100 L420 200" fill="none" stroke="#3a1830" strokeWidth="5" strokeLinejoin="round" />
          <path d="M0 200 L90 90 L150 150 L230 60 L300 140 L350 100 L420 200 Z" fill="#5a2a52" className="a fade" style={v({ d: "2s" })} />
          <path d="M210 72 l-10 12 h20z" fill="#fff" className="a fade" style={v({ d: "2.4s" })} />
          <g className="a pop" style={v({ d: "2.6s" })} fill="#1a0b16">
            <circle cx="196" cy="160" r="7" />
            <path d="M189 169h14l3 26h-20z" />
            <circle cx="222" cy="158" r="7" />
            <path d="M215 167h14l4 28h-22z" />
          </g>
        </svg>
      );
    case "ring":
      return (
        <svg className="art" viewBox="0 0 220 200" style={{ width: "min(56vw,260px)" }} aria-hidden="true">
          <rect x="50" y="150" width="120" height="44" rx="6" fill="#8e1a2e" />
          <rect x="62" y="150" width="96" height="14" fill="#5c0f1f" />
          <g className="ring">
            <circle cx="110" cy="132" r="20" fill="none" stroke="#f3cf7a" strokeWidth="6" />
            <path d="M98 108l12-14 12 14-12 10z" fill="#e8f6ff" stroke="#fff" strokeWidth="1" />
          </g>
          <g className="lid">
            <rect x="50" y="128" width="120" height="22" rx="6" fill="#a3192f" />
          </g>
          <path className="glint" style={v({ d: "2.4s" })} d="M150 90l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#fff" />
          <path className="glint" style={v({ d: "3s" })} d="M70 80l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="#fff" />
        </svg>
      );
    case "boat":
      return (
        <svg className="art" viewBox="0 0 420 220" aria-hidden="true">
          <circle className="sun" cx="300" cy="96" r="34" fill="#ffd98a" />
          <rect x="0" y="150" width="420" height="70" fill="#0f4a4f" className="a fade" style={v({ d: ".2s" })} />
          {[0, 1, 2].map((i) => (
            <path key={i} className="wave" style={v({ d: `${i * 0.5}s` })} d={`M${40 + i * 130} ${172 + i * 12} q20 -8 40 0 t40 0`} stroke="#9fe3d9" strokeWidth="3" fill="none" strokeLinecap="round" />
          ))}
          <g className="boat">
            <path d="M120 150 h170 q-12 26 -40 30 h-90 q-28 -4 -40 -30z" fill="#7a3e1c" />
            <path d="M150 150 v-46 h110 v46" fill="#f3cf7a" stroke="#7a3e1c" strokeWidth="4" />
            <path d="M144 104 q61 -34 122 0" fill="#c0392b" />
            <g fill="#1a0b16">
              <circle cx="190" cy="124" r="7" />
              <path d="M183 133h14v17h-14z" />
              <circle cx="220" cy="122" r="7" />
              <path d="M213 131h14v19h-14z" />
            </g>
          </g>
          <path className="heart" style={{ transformOrigin: "205px 80px" }} d="M205 74c-10-10-24-2-19 10l19 16 19-16c5-12-9-20-19-10z" fill="#ff6b7a" />
        </svg>
      );
    case "plane":
      return (
        <svg className="art" viewBox="0 0 420 220" aria-hidden="true">
          <path className="draw" style={v({ len: 520, t: "2.2s", d: ".3s" })} d="M30 190 C120 120 160 200 250 120 S380 60 400 40" fill="none" stroke="#fff4dc" strokeWidth="3" strokeDasharray="8 10" />
          <g className="plane">
            <path d="M0 0 l46 18 l-46 18 l10 -18z" fill="#fff4dc" />
          </g>
          <g className="a pop" style={v({ d: "2s" })}>
            <circle cx="112" cy="70" r="18" fill="none" stroke="#f3cf7a" strokeWidth="3" />
            <path d="M112 58v12l8 6" stroke="#f3cf7a" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="300" cy="170" r="18" fill="none" stroke="#f3cf7a" strokeWidth="3" />
            <path d="M300 158v12l-8 6" stroke="#f3cf7a" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );
    case "cradle":
      return (
        <svg className="art" viewBox="0 0 320 240" style={{ width: "min(62vw,280px)" }} aria-hidden="true">
          <path className="draw" style={v({ len: 260, t: "1.4s" })} d="M60 40 Q160 0 260 40" fill="none" stroke="var(--line)" strokeWidth="4" />
          <g className="cradle">
            <line x1="160" y1="22" x2="160" y2="80" stroke="var(--line)" strokeWidth="3" />
            <path d="M80 90 h160 q0 70 -80 80 q-80 -10 -80 -80z" fill="var(--soft1)" stroke="var(--line)" strokeWidth="4" />
            <path d="M90 104 h140" stroke="var(--soft2)" strokeWidth="10" strokeLinecap="round" />
            <path d="M120 80 l40-58 40 58" fill="none" stroke="var(--line)" strokeWidth="3" />
          </g>
          {[0, 1, 2].map((i) => (
            <path key={i} className="glint" style={v({ d: `${1.6 + i * 0.5}s` })} d={`M${70 + i * 90} ${190 - (i % 2) * 18} l3 9 9 3-9 3-3 9-3-9-9-3 9-3z`} fill="var(--accent)" />
          ))}
        </svg>
      );
    case "booties":
      return (
        <svg className="art" viewBox="0 0 320 200" style={{ width: "min(60vw,270px)" }} aria-hidden="true">
          <g className="cupl">
            <path d="M70 60 h50 v60 q40 4 46 30 q2 18 -26 20 h-70 z" fill="var(--soft1)" stroke="var(--line)" strokeWidth="4" strokeLinejoin="round" />
            <path d="M70 76 h50" stroke="var(--soft2)" strokeWidth="8" />
          </g>
          <g className="cupr">
            <path d="M180 60 h50 v60 q40 4 46 30 q2 18 -26 20 h-70 z" fill="var(--soft2)" stroke="var(--line)" strokeWidth="4" strokeLinejoin="round" />
            <path d="M180 76 h50" stroke="var(--soft1)" strokeWidth="8" />
          </g>
          <path className="heart" style={{ transformOrigin: "160px 40px" }} d="M160 34c-10-10-24-2-19 10l19 16 19-16c5-12-9-20-19-10z" fill="var(--accent)" />
        </svg>
      );
    case "heartbeat":
      return (
        <svg className="art" viewBox="0 0 420 160" aria-hidden="true">
          <path className="draw" style={v({ len: 640, t: "2.4s", d: ".3s" })} d="M0 90 H120 L140 60 L160 120 L180 30 L200 140 L220 90 H280 Q300 60 320 80 Q340 60 360 80 Q380 110 340 140 Q320 120 300 120 Q260 110 280 90 H420" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

/* ---------- event art ---------- */

function Marigold() {
  const g: ReactNode[] = [];
  for (let ring = 0; ring < 4; ring++) {
    const n = 14 - ring * 2, R = 150 - ring * 34, d = ring * 0.35 + 0.2;
    const col = ["#ff8c00", "#ffa31a", "#ffbf1f", "#ffd84a"][ring];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360 + ring * 12;
      g.push(
        <g key={`${ring}-${i}`} className="pt" style={v({ d: `${(d + i * 0.02).toFixed(2)}s` })}>
          <ellipse cx="200" cy={200 - R * 0.55} rx={R * 0.28} ry={R * 0.5} fill={col} stroke="#d65a00" strokeWidth="2" transform={`rotate(${a} 200 200)`} />
        </g>,
      );
    }
  }
  g.push(
    <g key="c" className="pt" style={v({ d: "1.6s" })}>
      <circle cx="200" cy="200" r="22" fill="#c94a00" />
    </g>,
  );
  return (
    <svg className="art marigold" viewBox="0 0 400 400" style={{ width: "min(52vw,230px)" }} aria-hidden="true">
      <g className="spinslow">{g}</g>
    </svg>
  );
}

function Henna() {
  const ink = "#e9b27a";
  const g: ReactNode[] = [<circle key="c" className="draw" style={v({ len: 130, t: ".8s" })} cx="200" cy="200" r="20" fill="none" stroke={ink} strokeWidth="3" />];
  [60, 110, 160].forEach((R, k) => {
    const n = [8, 12, 16][k];
    g.push(<circle key={`r${k}`} className="draw" style={v({ len: Math.ceil(2 * Math.PI * R), t: "1.2s", d: `${0.3 + k * 0.5}s` })} cx="200" cy="200" r={R} fill="none" stroke={ink} strokeWidth="2" strokeDasharray="4 6" />);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, r0 = R - 46 + k * 4, r1 = R;
      const x0 = 200 + Math.cos(a) * r0, y0 = 200 + Math.sin(a) * r0, x1 = 200 + Math.cos(a) * r1, y1 = 200 + Math.sin(a) * r1;
      const nx = -Math.sin(a) * 14, ny = Math.cos(a) * 14;
      g.push(
        <path
          key={`p${k}-${i}`}
          className="draw"
          style={v({ len: 140, t: ".9s", d: `${(0.5 + k * 0.5 + i * 0.04).toFixed(2)}s` })}
          d={`M${f1(x0)} ${f1(y0)} Q${f1((x0 + x1) / 2 + nx)} ${f1((y0 + y1) / 2 + ny)} ${f1(x1)} ${f1(y1)} Q${f1((x0 + x1) / 2 - nx)} ${f1((y0 + y1) / 2 - ny)} ${f1(x0)} ${f1(y0)}`}
          fill="none"
          stroke={ink}
          strokeWidth="2.4"
        />,
      );
    }
  });
  return (
    <svg className="art" viewBox="0 0 400 400" style={{ width: "min(56vw,250px)" }} aria-hidden="true">
      {g}
    </svg>
  );
}

function Equalizer() {
  return (
    <>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMin slice" className="beams" aria-hidden="true">
        <defs>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="beam" style={v({ d: "0s" })} d="M60 0 L20 300 L120 300Z" fill="url(#bm)" />
        <path className="beam" style={{ ...v({ d: ".7s" }), fill: "#ff4fd8" }} d="M200 0 L150 300 L250 300Z" fillOpacity=".35" />
        <path className="beam" style={v({ d: "1.4s" })} d="M340 0 L280 300 L380 300Z" fill="url(#bm)" />
      </svg>
      <svg className="art eq" viewBox="0 0 300 80" style={{ width: "min(60vw,260px)" }} aria-hidden="true">
        {Array.from({ length: 15 }, (_, i) => (
          <rect key={i} x={i * 20 + 3} y="0" width="12" height="80" rx="4" fill={["#ff4fd8", "#ffd36b", "#6be2ff"][i % 3]} style={v({ d: `${((i * 0.07) % 0.5).toFixed(2)}s` })} />
        ))}
      </svg>
    </>
  );
}

function Mandap() {
  return (
    <svg className="art" viewBox="0 0 400 320" style={{ width: "min(70vw,320px)" }} aria-hidden="true">
      <path className="draw" style={v({ len: 600, t: "1.6s" })} d="M60 300 V110 M340 300 V110 M150 300 V130 M250 300 V130" stroke="var(--gold)" strokeWidth="8" fill="none" />
      <path className="draw" style={v({ len: 500, t: "1.6s", d: ".6s" })} d="M40 112 Q200 10 360 112" stroke="var(--gold)" strokeWidth="10" fill="none" />
      <path className="draw" style={v({ len: 500, t: "1.6s", d: "1s" })} d="M60 120 Q200 60 340 120" stroke="#ff9f1c" strokeWidth="7" strokeDasharray="2 12" fill="none" strokeLinecap="round" />
      <g className="a fade" style={v({ d: "1.4s" })}>
        <path d="M170 300h60l-8-24h-44z" fill="#7a4a1a" />
        <g className="fire">
          <path d="M200 210 C180 240 182 262 200 276 C218 262 220 240 200 210z" fill="#ff8a00" />
          <path d="M200 236 C190 252 192 264 200 272 C208 264 210 252 200 236z" fill="#ffe17a" />
        </g>
      </g>
      <g className="a fade" style={v({ d: "2s" })}>
        <g className="orbit">
          <circle cx="200" cy="200" r="8" fill="#ffd36b" />
          <circle cx="200" cy="336" r="8" fill="#ffd36b" />
        </g>
      </g>
    </svg>
  );
}

function Chandelier() {
  const g: ReactNode[] = [
    <path key="a" className="draw" style={v({ len: 400, t: "1.4s" })} d="M40 40 Q150 120 260 40" fill="none" stroke="var(--gold)" strokeWidth="4" />,
    <path key="b" className="draw" style={v({ len: 300, t: "1.4s", d: ".3s" })} d="M80 70 Q150 130 220 70" fill="none" stroke="var(--gold)" strokeWidth="3" />,
    <line key="c" x1="150" y1="0" x2="150" y2="90" stroke="var(--gold)" strokeWidth="3" />,
  ];
  for (let i = 0; i < 11; i++) {
    const x = 40 + i * 22, y = 40 + 80 * Math.sin((i / 10) * Math.PI) * 0.62, l = 34 + (i % 3) * 12;
    g.push(
      <g key={i} className="a fade" style={v({ d: `${(0.6 + i * 0.06).toFixed(2)}s` })}>
        <g className="crys" style={v({ d: `${(i * 0.2).toFixed(1)}s` })}>
          <line x1={x} y1={y} x2={x} y2={y + l} stroke="var(--gold)" strokeWidth="1.2" />
          <path d={`M${x} ${y + l} l5 9 -5 9 -5-9z`} fill="#dff3ff" />
        </g>
      </g>,
    );
  }
  return (
    <svg className="art" viewBox="0 0 300 180" style={{ width: "min(64vw,280px)" }} aria-hidden="true">
      {g}
    </svg>
  );
}

function Bangles() {
  const cols = ["var(--accent)", "var(--soft2)", "#e8b75a", "var(--line)", "var(--soft1)"];
  return (
    <svg className="art" viewBox="0 0 320 220" style={{ width: "min(62vw,280px)" }} aria-hidden="true">
      {cols.map((c, i) => (
        <g key={i} className="a pop" style={v({ d: `${0.3 + i * 0.25}s` })}>
          <g className="bangle" style={v({ d: `${i * 0.3}s` })}>
            <ellipse cx={100 + i * 30} cy="110" rx="56" ry="70" fill="none" stroke={c} strokeWidth="11" />
            <ellipse cx={100 + i * 30} cy="110" rx="56" ry="70" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeDasharray="3 9" />
          </g>
        </g>
      ))}
    </svg>
  );
}

function Thali() {
  return (
    <svg className="art" viewBox="0 0 320 240" style={{ width: "min(62vw,280px)" }} aria-hidden="true">
      <ellipse cx="160" cy="150" rx="130" ry="64" fill="#e8c36a" className="a fade" style={v({ d: ".2s" })} />
      <ellipse cx="160" cy="146" rx="112" ry="52" fill="#f6dc93" className="a fade" style={v({ d: ".3s" })} />
      {[[100, 140, "#ff9f43"], [160, 120, "#ffffff"], [220, 140, "#7bd389"], [130, 170, "#ff6b7a"], [190, 170, "#ffd36b"]].map(([x, y, c], i) => (
        <g key={i} className="a pop" style={v({ d: `${0.8 + i * 0.2}s` })}>
          <ellipse cx={x as number} cy={y as number} rx="24" ry="12" fill={c as string} stroke="#c9953b" strokeWidth="2" />
        </g>
      ))}
      <g className="a fade" style={v({ d: "2s" })}>
        <path d="M150 70 q10 -20 20 0 q-10 6 -20 0z" fill="#ff8a00" className="fire" />
        <path d="M140 82 h40 l-6 14 h-28z" fill="#b8862f" />
      </g>
    </svg>
  );
}

function Rattle() {
  return (
    <svg className="art" viewBox="0 0 240 240" style={{ width: "min(52vw,230px)" }} aria-hidden="true">
      <g className="rattle">
        <circle cx="120" cy="80" r="50" fill="var(--soft1)" stroke="var(--line)" strokeWidth="5" />
        <path d="M80 80 q40 30 80 0" fill="none" stroke="var(--soft2)" strokeWidth="8" />
        <rect x="112" y="128" width="16" height="70" rx="8" fill="var(--line)" />
        <circle cx="120" cy="206" r="16" fill="var(--soft2)" stroke="var(--line)" strokeWidth="5" />
      </g>
      {[0, 1].map((i) => (
        <path key={i} className="glint" style={v({ d: `${1 + i * 0.6}s` })} d={`M${50 + i * 140} ${40 + i * 30} l3 9 9 3-9 3-3 9-3-9-9-3 9-3z`} fill="var(--accent)" />
      ))}
    </svg>
  );
}

export function EventArt({ kind }: { kind: string }) {
  switch (kind) {
    case "marigold": return <Marigold />;
    case "henna": return <Henna />;
    case "equalizer": return <Equalizer />;
    case "mandap": return <Mandap />;
    case "chandelier": return <Chandelier />;
    case "bangles": return <Bangles />;
    case "thali": return <Thali />;
    case "rattle": return <Rattle />;
    default: return null;
  }
}

export function MapArt() {
  return (
    <svg className="art" viewBox="0 0 400 260" aria-hidden="true">
      <rect x="0" y="0" width="400" height="260" rx="20" fill="var(--map)" />
      <path d="M0 70 H400 M0 190 H400 M120 0 V260 M290 0 V260" stroke="var(--map-road)" strokeWidth="12" />
      <path className="road draw" style={v({ len: 600 })} d="M20 240 C120 230 110 150 200 140 S300 60 380 30" stroke="var(--pin)" strokeWidth="6" fill="none" strokeDasharray="600" strokeLinecap="round" />
      <circle className="ripple" cx="200" cy="140" r="26" fill="none" stroke="var(--pin)" strokeWidth="3" />
      <g className="pin">
        <path d="M200 140 C176 112 176 84 200 76 C224 84 224 112 200 140z" fill="var(--pin)" />
        <circle cx="200" cy="98" r="9" fill="#fff4dc" />
      </g>
    </svg>
  );
}
