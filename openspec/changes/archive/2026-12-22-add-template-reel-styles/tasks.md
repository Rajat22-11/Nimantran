# Tasks

## 1. Export tool and assets

- [x] 1.1 Write tools/reel-styles/export.py and verify it runs with `python -I` against the Reel engine
- [x] 1.2 Export all styles and verify public/styles/<key>/ has bg-p, orn-p, bg-l and orn-l webp for every key, and palettes.json has 41 palettes

## 2. Template

- [x] 2.1 Content model: story `icon` (or `art`) and names backdrop `none` in src/lib/schema.ts; `npm run schema`; verify `npm run validate`
- [x] 2.2 Icon badge art in src/art/Art.tsx and its styles; verify a story with `"icon": "ring"` shows the badge
- [x] 2.3 Register `reel-styles` (src/templates/index.ts, fonts, vars on the invite page, theme.css with doors, ornament, text, buttons, calendar, venue and light/dark rules); verify `npm run build`
- [x] 2.4 Check contrast on every palette (body 4.5:1, headings 3:1) from palettes.json and verify no palette fails
- [x] 2.5 Document the template, the tool and its commands in README.md, CLAUDE.md and the new-invite skill; verify the commands in the docs run

## 3. Checks

- [x] 3.1 `npm run lint` and `npm run build` pass; screenshots of at least 8 palettes at 390x844 and 2 at 1280x720 look right (checked with the sample invites of the add-invite changes)
