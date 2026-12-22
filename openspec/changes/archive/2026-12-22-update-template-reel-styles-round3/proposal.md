# Proposal

## Why

The tester's round 2 report found, in the reel-styles template: the banana-leaf veins of the `bells` artwork running through story lines and the venue paragraph at 390x844; Pacifico's descenders in `neon` function headings ("After party", "Sangeet") overlapping the time line at 844x390, 740x340 and 1280x720; the small Pinyon Script "&" on the `kalamkari` gate reading as a tick; and `kanjeevaram` looking like `bells` (both green and gold).

## What Changes

- `bells`: the soft text card, used until now only on phones up to 700 px tall, shows on every phone held upright, a little more opaque, with a soft glow at its edge.
- `neon`: function headings get room under them (0.2 em) for Pacifico's descenders.
- `kalamkari`: the "&" on the gate and in the names uses the names font, Laila, instead of Pinyon Script (not in fallback-font mode, which keeps Georgia).
- `kanjeevaram`: seal, solid buttons, calendar head and map pin in magenta (#d81b60, white text at 4.95:1), the seal and solid button ringed in gold. Its blessing art, Muhurtham art and one story chapter change in update-invite-kanjeevaram-temple-round3.
- These are hand-written overrides in theme.css; palettes.json and the artwork stay as export.py writes them.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `templates/reel-styles`: Artwork clear of the text (bells, neon), Names and functions on one line (kalamkari ampersand), and a new requirement, Kanjeevaram reads apart from temple bells.

## Impact

src/templates/reel-styles/theme.css.
