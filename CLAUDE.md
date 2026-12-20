# Nimantran Studio invite site

Static Next.js 16 site. Each invite is one JSON file played full screen by a shared scene player.
Read AGENTS.md for the Next.js version notes before changing framework code.

## Spec-driven workflow (OpenSpec)

- Specs live in openspec/specs; in-flight work in openspec/changes. Use the openspec-* skills (/openspec-propose, /openspec-apply-change, /openspec-archive-change).
- Every new invite is its own change `add-invite-<slug>`; every new look is `add-template-<id>`; client edits are `update-invite-<slug>`. Use the `new-invite` skill for the steps.
- Platform changes (player, content model, site, hosting) are changes against invite-player, invite-content, studio-site or site-hosting.

## Map

- content/invites/<slug>.json: invite data, validated by src/lib/schema.ts (zod). Schema for editors: content/invite.schema.json (`npm run schema`).
- src/engine/Player.tsx: scene engine (timing, gestures, music, fullscreen). src/engine/fx.ts: particle canvas. src/engine/defaults.ts: default durations, transitions and effects.
- src/scenes/Scenes.tsx + scenes.css: the eight scene types. src/art/Art.tsx: SVG art.
- src/templates/<id>/theme.css + src/templates/index.ts: templates and palettes. src/fonts.ts + src/fonts/: local fonts.
- src/app/page.tsx: studio home. src/app/[slug]/page.tsx: invite pages (static, generateStaticParams).
- scripts/: validate, schema, new-invite, capture (share images; needs Chrome or Edge).

## Commands

npm run dev | npm run build (runs validate first, writes out/) | npm start (serves out/) | npm run validate | npm run capture | npx openspec list

## Checks before calling work done

`npm run lint`, `npm run build`, then look at each changed scene with `/<slug>/?preview=N` at 390x844 and 1280x720.
