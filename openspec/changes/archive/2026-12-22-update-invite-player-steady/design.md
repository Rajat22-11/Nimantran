# Design

## Fonts and art before the gate

The fonts are `next/font/local` faces with `font-display: block` and `preload: false` (a palette only downloads its own families). `display: block` hides text for up to 3 s and then shows the fallback, which is the swap the tester saw on a slow link. Instead of relying on it, the player waits itself:

- On mount it collects the font shorthand (`style weight 40px family`) of every text element in the stage and calls `document.fonts.load()` for each unique one; at the same time it decodes the gate's background and ornament images (`new Image()` + `decode()`, read from the `--rs-bg-p`/`--rs-orn-p` variables for the current orientation; templates without images have nothing to wait for).
- `#stage` has `opacity: 0` until the root gets `data-ready`, then fades in over 0.8 s. A small loader ring fades in after 0.7 s so a fast load shows nothing.
- If fonts are not loaded after 6 s, the root gets `data-fonts="fallback"`, which points every font variable at a system serif or sans stack. The real font may finish loading later, but no element uses it, so nothing changes on screen.
- `src/app/[slug]/page.tsx` adds `<link rel="preload" as="image">` for the reel-styles background and ornament (media queries for portrait and landscape) so they download in parallel with the fonts.
- A `<noscript>` style shows the stage without JavaScript.

## Timer

`dt = now - last` counts in full, however long the frame took; when the tab becomes visible again the clock restarts, so hidden time is left out. (Updated while applying: a first version ignored frames longer than 0.4 s, and a play-through at 4x CPU throttle still stretched scenes to about twice their length because slow frames at scene changes were dropped.) The particle canvas keeps its own 64 ms cap so particles never jump.

## Reduced motion and the canvas

`Fx.draw` returns early when there are no particles and the canvas was cleared on the previous frame (a dirty flag). The player calls `fx.set("none")` and never spawns when `prefers-reduced-motion: reduce` matches. The canvas uses at most 1.5x device pixels; per-particle `save()/restore()` is replaced by setting the transform and alpha directly. The CSS reduced-motion block also sets `animation-delay: 0s` so text shows at once.

## Start-up

Bokeh children get `animation-play-state: paused` until `#bokeh.show`. Image decoding moves off the first frames through `decode()`. Measured while applying (4x CPU throttle, long-animation-frame entries and frame gaps): the 0.5 to 0.9 s block about 1.5 s after load had no script or style work in it and also happened on the home page and on an invite with every element hidden; it went away once the fonts were subset (tools/fonts/subset.py, in the template changes), so it was the first use of the large font files. What remains is one long frame (0.6 to 1 s in the headless software-GPU browser) when the gate first fades in and its full-screen artwork is rasterised; it contains no script and happens before any tap.

## Seamless music

`tools/music/loop.py <in> <out>` (ffmpeg + numpy): takes a track, cuts its end fade, cross-fades its last 4 s into its first 4 s (equal power) so the body loops at sample level, appends the body's first 2 s as a tail, normalises to -16 LUFS (two-pass loudnorm) and writes 96 kbps mp3. `music.py` renders the Reel tracks 4 s longer without the out-fade and then calls the same loop step. The three older tracks are made loop-friendly from their existing files.

The player keeps two `<audio>` elements on the same file. When the playing one reaches `duration - 2` (the tail), the other starts at `currentTime - (duration - 2)` and the two cross-fade over 1 s with equal-power volume steps; the first then pauses. Where `volume` is read-only (iOS), the switch is a hard cut at the tail start, which is the same audio, so there is no dip either. Mute, tab hiding and "Watch again" act on both elements.

## Reply scene fit

After an answer the question line (`.txt`) and the heading's two-line minimum collapse, the "Thank you" line uses a size that follows the screen height, and on portrait screens up to 700 px tall and laptop screens the reply uses compact sizes and smaller paddings (reel-styles' text-box padding is capped for the reply scene). Checked with the fit script at 320x568, 360x640, 390x844, 740x340, 844x390 and 1280x720, before and after tapping yes.
