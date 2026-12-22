# Proposal

## Why

The tester's round 2 report found that the Muslim ceremonies in the samples had no fitting art: the walimas showed two toast glasses (they read as wine) and the Omar & Zoya nikah used the fire mandap. It also found that kanjeevaram-temple and temple-bells looked alike, partly because both used the bells and lamp art.

## What Changes

- New function art: `lantern` (a hanging Mughal lantern with a warm, flickering light, swaying), `crescent` (a crescent moon with stars coming out), `arch` (a pointed arch traced in gold and dressed with flowers) and `garland` (a jasmine-and-rose garland hanging in a deep loop with a rose pendant, for the exchange of garlands).
- New blessing art: `crescent`.
- The invite schema (content/invite.schema.json) lists the new names.
- `npm run import:reel` gives a nikah the arch art (eyebrows "Qubool hai", "Vows under the arch", "Three words, one promise") and a walima the lantern art ("The walima feast", "Dinner with the families", "A feast in your honour"), in place of the chandelier.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `invite-content`: Event and blessing art, Reel design import.

## Impact

src/art/Art.tsx, src/lib/schema.ts, content/invite.schema.json, scripts/import-reel-design.ts, README.md, .claude/skills/new-invite/SKILL.md. Invites that use the new art change in their own update-invite changes.
