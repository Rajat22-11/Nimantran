# Tasks

## 1. Project setup

- [x] 1.1 Create the Next.js 16 app (TypeScript, App Router, src/) and verify `npm run build` succeeds
- [x] 1.2 Set static export with trailing slashes in next.config.ts and verify `out/<slug>/index.html` is written
- [x] 1.3 Initialise OpenSpec for Claude Code (`openspec init --tools claude --scope project`) and verify `.claude/skills/openspec-*` exist

## 2. Content model

- [x] 2.1 Write the zod schema for invites and scenes in src/lib/schema.ts and verify invalid files fail `npm run validate`
- [x] 2.2 Load and cross-check invites (file name, unique slug, template, palette, music file) in src/lib/content.ts and verify with a wrong palette
- [x] 2.3 Export content/invite.schema.json with `npm run schema` and verify editors autocomplete fields
- [x] 2.4 Run validation before every build (`prebuild`) and verify a bad file stops the build

## 3. Player

- [x] 3.1 Port the demo's scene engine (gate, timing, bars, gestures, keys, music, fullscreen) to src/engine/Player.tsx and verify all scenes play in order in headless Chrome at 390x844
- [x] 3.2 Port the particle canvas to src/engine/fx.ts and verify each effect draws without console errors
- [x] 3.3 Build the eight scene components and the shared art, and verify each renders at phone and laptop size
- [x] 3.4 Read the guest name from `g` or `#` and verify the gate and reply show it
- [x] 3.5 Add `?preview=N` and verify it holds the chosen scene
- [x] 3.6 Add the wide-screen layout and verify names stay above the skyline at 1280x720

## 4. Site

- [x] 4.1 Build the studio home page with the sample gallery and steps, and verify at 390 px width
- [x] 4.2 Add metadata, canonical links and share images per invite, and verify the og:image tag in the built HTML
- [x] 4.3 Write scripts/capture.mjs and verify it writes public/og/<slug>.jpg and <slug>-card.jpg
- [x] 4.4 Add vercel.json and render.yaml and document both in README.md

## Workflow follow-up

- Archive after review: `npx openspec archive add-invite-platform -y`
