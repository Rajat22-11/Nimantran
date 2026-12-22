# Proposal

## Why

Round 1 found the 44 samples repeating the same art and wording: the diyas blessing on 33 invites, the chandelier on 33 functions, the mandap on 29, the same eyebrows everywhere, and pairings that do not fit (a "Lunch" with a chandelier and "One more toast", a Coorg "Bonfire" under a chandelier, an Anand Karaj with a marigold, a ring ceremony with bangles). Single-function invites (Haldi, Mehendi, Sangeet, Reception) also read as plain "Wedding" on their cards.

## What Changes

- New function art: `toast` (two glasses and bubbles), `bonfire`, `phulkari` (an embroidered bagh motif, for an Anand Karaj), `lamp` (a tall brass deepam with five flames), `dandiya` (two sticks for garba and raas) and `rings` (two interlocked rings for a roka, engagement or ring ceremony).
- New blessing art: `kalash`, `lotus`, `toran` (a swag of marigolds and mango leaves), `bells` (three temple bells) and `lamp`, besides `diyas` and `stars`.
- Optional `occasion` field (up to 24 characters): the function a single-function invite is for, shown on its gallery card instead of the occasion kind; the gallery still filters by `kind`.
- The Reel importer picks the new art, varies the eyebrow per design, treats a "wedding" design whose functions are only a roka, engagement and dinner as an engagement, and builds the venue line from real places only (notes such as "same venue" or "wear white" are dropped, and "Awadh Lawns" is not repeated beside "Awadh Lawns, Gomti Nagar").
- Content of the existing samples changes through their own `update-invite-<slug>` changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `invite-content`: adds Event and blessing art, Occasion label, and Reel design import requirements.

## Impact

src/lib/schema.ts, content/invite.schema.json, src/art/Art.tsx, src/scenes/scenes.css, src/engine/defaults.ts, scripts/import-reel-design.ts, README.md, .claude/skills/new-invite/SKILL.md.
