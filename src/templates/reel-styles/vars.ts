import type { CSSProperties } from "react";
import palettes from "./palettes.json";

/**
 * reel-styles: turns one palette from palettes.json (written by tools/reel-styles/export.py) into the CSS variables
 * that theme.css maps onto the player. Set on the invite's root element by src/app/[slug]/page.tsx.
 */
export type ReelPalette = (typeof palettes)[keyof typeof palettes];

/** Styles whose artwork fills the lower part of the screen (the Reel keeps text well above it). */
export const artLow = (p: ReelPalette) => p.box[1] > 0.28;

export const reelPalette = (key: string): ReelPalette | undefined => (palettes as Record<string, ReelPalette>)[key];


export function reelVars(key: string): CSSProperties | undefined {
  const p = reelPalette(key);
  if (!p) return undefined;
  const g = p.names.stops;
  const grad =
    p.names.kind === "gold"
      ? `linear-gradient(100deg,${g[0]} 6%,${g[1]} 22%,${g[2]} 34%,${g[3] ?? g[1]} 48%,${g[4] ?? g[0]} 60%,${g[1]} 74%,${g[2]} 88%)`
      : `linear-gradient(100deg,${g[0]} 30%,${g[1]} 45%,${g[0]} 60%)`;
  const dir = `/styles/${p.key}/`;
  /* each role falls back to the palette's Indian-script font, so native words never show in a system font */
  const font = (f: { var: string }) => `var(${f.var}),var(${p.fonts.native.var}),Georgia,serif`;
  const v: Record<string, string> = {
    "--rs-fill": p.bg,
    "--rs-bg-p": `url(${dir}bg-p.webp)`,
    "--rs-bg-l": `url(${dir}bg-l.webp)`,
    "--rs-orn-p": `url(${dir}orn-p.webp)`,
    "--rs-orn-l": `url(${dir}orn-l.webp)`,
    "--cream": p.ink,
    "--ink-dark": p.ink,
    "--gold": p.heading,
    "--accent": p.accent,
    "--line": p.line,
    "--soft": p.soft,
    "--card": p.card,
    "--btn": p.btn,
    "--btn-ink": p.btnInk,
    "--bokeh": `color-mix(in srgb,${p.bokeh} ${p.light ? 55 : 26}%,transparent)`,
    "--box-t": String(p.box[0]),
    "--box-b": String(p.box[1]),
    "--names-grad": grad,
    "--names-solid": p.namesSolid,
    "--names-transform": p.namesUpper ? "uppercase" : "none",
    "--names-weight": String(p.fonts.names.weight),
    "--names-style": p.fonts.names.style,
    "--f-script": font(p.fonts.names),
    "--f-amp": font(p.fonts.amp),
    "--cw": String(p.charWidth),
    "--f-display": font(p.fonts.label),
    "--f-label-weight": String(p.fonts.label.weight),
    "--f-body": font(p.fonts.body),
    "--f-deva": `var(${p.fonts.native.var}),serif`,
  };
  return v as CSSProperties;
}
