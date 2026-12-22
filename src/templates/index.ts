/**
 * Template registry. A template is a visual design: fonts, palettes (CSS variables in its theme.css)
 * and default scene backgrounds. Scenes and art are shared, so a new template is mostly a theme.css
 * plus an entry here. Each new template is added through its own OpenSpec change (add-template-<id>).
 */
import reelPalettes from "./reel-styles/palettes.json";

export type TemplateInfo = {
  id: string;
  name: string;
  description: string;
  palettes: string[];
  /** CSS class names from src/fonts.ts that the template needs. */
  fonts: ("royal" | "pastel" | "reel")[];
};

export const TEMPLATES: TemplateInfo[] = [
  {
    id: "royal-cinematic",
    name: "Royal cinematic",
    description: "Carved doors, diyas, a palace at night and fireworks. Maroon and gold, or emerald and gold for a lake palace.",
    palettes: ["rajputana", "lake"],
    fonts: ["royal"],
  },
  {
    id: "pastel-lullaby",
    name: "Pastel lullaby",
    description: "Soft clouds, a moon and floating stars for baby showers and naming ceremonies.",
    palettes: ["blush", "mint"],
    fonts: ["pastel"],
  },
  {
    id: "reel-styles",
    name: "Reel styles",
    description: "Every Instagram Reel design style as a palette: its own background and ornament artwork, colours, gold and fonts (made with tools/reel-styles/export.py).",
    palettes: Object.keys(reelPalettes),
    fonts: ["reel"],
  },
];

export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id);
