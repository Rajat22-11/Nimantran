# Design

## Context

The approved demo lives in `invites/cinematic/index.html` (Vihaan & Kavya, Jaipur). It drives 15 `<section class="scene">` elements with one script: CSS keyframes animate each scene when it gets the `on` class; a requestAnimationFrame loop advances scenes by duration; a canvas draws particles. See proposal.md for why it becomes a site.

## Goals / Non-Goals

**Goals:**
- Keep the approved look and feel exactly, and make every text, date and venue data.
- A new invite needs one JSON file and no code when the existing scenes and art fit.
- Free hosting with no server, fast first paint on a phone, works offline of any font CDN.

**Non-Goals:**
- Storing replies on our side (replies go to WhatsApp).
- A client-facing editor or login.
- Uploading client photos (a later change can add a photo scene).

## Decisions

- **Static export (`output: "export"`, `trailingSlash: true`)** over a Node server: every invite is a plain `index.html` under `out/<slug>/`, so Vercel, Render static sites, Netlify or GitHub Pages all serve it for free with no cold starts. Trade-off: no per-request logic, so guest names are read in the browser.
- **Root-level slugs (`/vihaan-weds-kavya/`)** over `/i/<slug>` or `/<category>/<slug>`: shortest link to type or read out, and the occasion is in the data, not the path. Site pages use a reserved-word list that slugs may not take.
- **Scene library + templates as themes**: scenes (React components) and art (SVG components) are shared; a template is a palette set of CSS variables, fonts and default effects. Alternatives: one React component per template (faster to start, but every couple would fork code) or a page builder (too much for now).
- **Imperative player inside one client component**: the demo's class-switching engine is ported as is (refs, classList, rAF) because it is proven smooth on phones; React renders the scenes once.
- **JSON + zod** for content: readable by non-developers, validated at build (`prebuild`) and exported as JSON Schema for editor autocomplete.
- **Local fonts (woff2, `display: block`)**: no Google Fonts request, and text never changes style after it appears (an earlier complaint on the demo).
- **`?preview=N`** opens and holds scene N: used for reviews, screenshots and share images.

## Risks / Trade-offs

- [iOS Safari ignores the Fullscreen API] → scenes already fill the screen with `position: fixed`; the browser bar stays.
- [Autoplay rules block music until a tap] → music starts on the seal tap, which is a user gesture.
- [Long invites on old phones] → one canvas, particles capped at 700, CSS animations only on the active scene.
- [Guest names in links are visible to anyone with the link] → names only, no other personal data in links.
