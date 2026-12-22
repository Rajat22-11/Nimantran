---
name: new-invite
description: Add a new invite (a couple's wedding, a baby shower, any event) or a new template to the Nimantran site, spec-first with OpenSpec. Use when asked to make, add or change an invite, a template, a couple's page or an event page.
---

# New invite or template, spec-first

Every invite and every template is its own OpenSpec change. Never edit content or templates without one.

## A new invite (most orders)

1. Collect from the brief: occasion, names, city, dates and times of each function, venues, story moments (2 to 3, one line each), language lines (e.g. a Sanskrit invocation), WhatsApp number for replies (optional), palette.
2. Create the change: `npx openspec new change add-invite-<slug>`.
   - slug: lowercase, hyphens, e.g. `nihar-weds-niharika`, `riya-baby-shower`. Not a reserved word (see src/lib/schema.ts RESERVED_SLUGS).
3. Write the artifacts (use `npx openspec instructions <artifact> --change add-invite-<slug>` for each):
   - proposal.md: occasion, template and palette, city and dates, who approved the content.
   - specs/invites/<slug>/spec.md: one requirement per scene group (opening, names, story, dates and functions, venue, reply) with the exact text guests must see and a scenario each.
   - tasks.md: copy from an existing add-invite change.
   - `npx openspec validate add-invite-<slug>` must pass.
4. Make the content: `npm run new:invite -- <slug> --from <closest existing slug>`, then edit `content/invites/<slug>.json` to match the spec exactly. `npm run validate`.
   - Scene types and fields: src/lib/schema.ts. Art names: storyArt, eventArt, blessingArt, backdrop in the same file.
   - Pick art that fits the function: marigold (haldi), henna (mehendi), equalizer (sangeet), dandiya (garba, raas), mandap (wedding), phulkari (Anand Karaj), lamp (muhurtham, jaago), rings (roka, engagement, ring ceremony), thali (family rituals, lunch), toast (cocktails, dinner), chandelier (reception), bonfire, rattle (baby games), arch or crescent (nikah), lantern (walima), garland (exchange of garlands, South Indian muhurtham). A Muslim ceremony never gets the fire mandap or toast glasses. Blessing art: diyas, stars, kalash, lotus, toran, bells, lamp, crescent. Write an eyebrow that fits the function and differs from the other samples.
   - The venue line names each real place once; no notes ("same venue", "wear white") as places.
   - A single-function invite (only the haldi, only the sangeet) sets `"occasion": "Haldi"` for its gallery card; an engagement sets `"kind": "engagement"`.
   - Sample names must not repeat any other sample's first names.
   - Real clients: `"sample": false`, `"listed": false` unless the client agrees to be shown on the home page.
   - Samples: made-up names only, `"sample": true`.
5. Check: `npm run build`, serve `out/` (`npm start`), open every scene with `/<slug>/?preview=N` at phone size (390x844) and once at 1280x720, play it through once with sound, try `/<slug>/?g=Sharma+family`.
6. Share images: `npm run capture` then `npm run build` again.
7. Tick tasks in tasks.md. After the client approves: `npx openspec archive add-invite-<slug> -y`, then replace the TBD Purpose line in openspec/specs/invites/<slug>/spec.md.

## Changes after a client preview

`npx openspec new change update-invite-<slug>` with MODIFIED requirements for what changed, then edit the JSON.

## A new template (new look)

1. `npx openspec new change add-template-<id>`; spec at specs/templates/<id>/spec.md (palettes, fonts, new art, default effects).
2. Add `src/templates/<id>/theme.css` (copy the closest one; every palette sets the CSS variables listed at the top of royal-cinematic/theme.css), register it in `src/templates/index.ts`, import its CSS in `src/app/[slug]/page.tsx`, add its fonts to `src/fonts.ts` (woff2 in src/fonts/), add default effects in `src/engine/defaults.ts`.
3. New art goes in `src/art/Art.tsx` and its name in the enums in `src/lib/schema.ts`; styles in `src/scenes/scenes.css`.
4. Add at least one sample invite using it, as its own add-invite change.
5. `npm run schema` to refresh content/invite.schema.json.

## A Reel-style look (template reel-styles)

- Palettes are the Instagram Reel style keys in src/templates/reel-styles/palettes.json (e.g. `kolam`, `ghats`, `royal`). Use `"backdrop": "none"` on the names scene and `"icon": "<name>"` on story scenes (icons: src/art/icons.ts).
- A new or changed Reel style reaches the site only through its own `add-template-*` or `update-*` change that reruns `python -I tools/reel-styles/export.py --engine <invites/insta> --only <key>`.

## A sample from an Instagram Reel design

1. Plan: `npm run import:reel -- <invites/insta/designs/NN-x.json> --out <temp folder>` (prints the slug, writes nothing in the repo).
2. Propose: `npx openspec new change add-invite-<slug>`, then `python -I tools/reel-styles/propose_invites.py <slug> --from <temp folder> --design-dir <invites/insta/designs>`, then `npx openspec validate add-invite-<slug>`.
3. Apply: `npm run import:reel -- <design.json>`, `python -I tools/reel-styles/music.py --engine <invites/insta> --only NN` (every invite gets its own seamless-loop track), build, check every scene, capture, tick tasks.
4. Sync the delta into openspec/specs/invites/<slug>/spec.md and archive (`npx openspec archive add-invite-<slug> -y`).

## Rules

- Music must be original or properly licensed. Put mp3s in public/music/, made loop-friendly with `python -I tools/music/loop.py <in> public/music/<slug>.mp3` (seamless loop body plus a 2 s tail, -16 LUFS; add `--trim-end 3` for a track that fades out).
- Fonts added by hand go through `python -I tools/fonts/subset.py <file.woff2>`.
- No real person's details in samples. Client details only in their own invite file and spec.
- Keep every scene readable at 360x640 and 1280x720.
