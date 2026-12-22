import localFont from "next/font/local";
import { reelFontVars } from "./fonts-reel";

/*
 * Fonts ship with the repo (Google Fonts, SIL Open Font License) so builds need no network.
 * display: block avoids the text changing style after it first appears.
 */
const greatVibes = localFont({ src: "./fonts/GreatVibes-400.woff2", variable: "--f-script-royal", display: "block", preload: false });
const cinzel = localFont({ src: "./fonts/CinzelDecorative-700.woff2", variable: "--f-display-royal", weight: "700", display: "block", preload: false });
const cormorant = localFont({
  src: [
    { path: "./fonts/CormorantGaramond-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/CormorantGaramond-500i.woff2", weight: "500", style: "italic" },
    { path: "./fonts/CormorantGaramond-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--f-body-royal",
  display: "block",
  preload: false,
});
const tiro = localFont({ src: "./fonts/TiroDevanagariHindi-400.woff2", variable: "--f-deva", display: "block", preload: false });
const allura = localFont({ src: "./fonts/Allura-400.woff2", variable: "--f-script-pastel", display: "block", preload: false });
const playfair = localFont({
  src: [
    { path: "./fonts/PlayfairDisplay-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/PlayfairDisplay-400i.woff2", weight: "400", style: "italic" },
    { path: "./fonts/PlayfairDisplay-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--f-display-pastel",
  display: "block",
  preload: false,
});
const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--f-body-pastel",
  display: "block",
  preload: false,
});

export const fontSets = {
  royal: [greatVibes, cinzel, cormorant, tiro].map((f) => f.variable).join(" "),
  pastel: [allura, playfair, poppins, tiro].map((f) => f.variable).join(" "),
  /* reel-styles: every Reel font family plus Tiro as the fallback for Indian scripts */
  reel: [reelFontVars, tiro.variable].join(" "),
};
