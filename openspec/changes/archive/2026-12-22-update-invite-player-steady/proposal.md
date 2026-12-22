# Proposal

## Why

The tester's round 1 report found the player itself misbehaving on real-world conditions: on a slow connection the gate names appear in one font and then jump to another and the artwork arrives after the text; ArrowRight on the gate skips into scene 1 without opening (no doors, no music, frozen); after a guest answers, "Watch again" and the sample line fall off a 360x640 phone, and the reply is too tall at 1280x720; scenes stretch on slow phones because the timer counts capped frame time; the particle canvas keeps drawing under reduced motion and reduced-motion guests still wait for entrance delays; and the music fades to silence at the end of every 48 s loop. The owner asks for calm, smooth motion and text that never changes font after it appears.

## What Changes

- The gate stays hidden behind the palette's background colour (with a small loader after a short wait) until the fonts the invite uses and the gate artwork are loaded and decoded, then fades in. If the fonts take longer than 6 seconds the invite shows its fallback fonts for the whole visit, so text never changes font after it appears. The gate's background and ornament images are preloaded.
- Keys before opening: only Enter and Space open the invite; any other key does nothing until it is open.
- Scene timing uses real elapsed time (`performance.now()` differences), leaving out only time with the tab hidden, so scene durations hold on slow phones.
- Reduced motion: no particles are drawn, text entrances show without their delays, and the canvas is not cleared when it is already empty. The particle canvas renders at most 1.5x device pixel ratio and draws without a save/restore per particle.
- Start-up: bokeh layers do not animate until shown; the gate artwork is decoded before it is shown.
- Reply scene: after a yes or no, the question line collapses and the reply fits on every screen from 320x568 portrait and 740x340 sideways to 1280x720, including "Watch again" and the sample line; on laptops and short screens the reply uses compact sizes.
- Music loops without a dip: tracks are re-encoded as a seamless loop body with a 2 s overlap tail, and the player cross-fades two audio elements at the loop point. All tracks are normalised to -16 LUFS.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `invite-player`: Cinematic depth and light (split, as it ran past 500 characters, into itself and Light layers stay smooth), Opening gate (fonts and art ready first, keys), Timed scenes with progress (real elapsed time), Music control (seamless loop), Screens and motion settings (reply after answering, reduced motion).

## Impact

src/engine/Player.tsx, src/engine/fx.ts, src/engine/player.css, src/scenes/scenes.css, src/app/[slug]/page.tsx (image preloads), tools/reel-styles/music.py and a new tools/music/loop.py (loop-friendly tracks), every file in public/music/.
