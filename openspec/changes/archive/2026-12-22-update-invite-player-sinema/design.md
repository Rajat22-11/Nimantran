# Design

## Context

The player renders every scene once as a `<section>` and moves `on` and `out` classes between them; scene backgrounds are CSS backgrounds on the section, set by templates. Entrances use CSS animations with a `--d` delay. The Reel version of the same ideas is make2.py (Reel2.frame), which composites background, ornament, content, bokeh, a light sweep and a vignette per frame in Python.

## Goals / Non-Goals

**Goals:** the website feels like the 24 s Reels: slow, layered and eased, on every template, with no new JavaScript per frame.

**Non-Goals:** recreating each Reel's own intro animation; changing scene content or art.

## Decisions

- **CSS only for the layers.** Each section gets three extra elements: `.bgl` (inherits the section background and drifts), `.orn` (ornament image from the template variable `--orn`, none by default) and `.sweep` (a soft diagonal band). Bokeh and the vignette are two fixed layers for the whole invite. All motion is CSS animation on `transform`/`opacity` (or the individual `scale`/`translate` properties, so it composes with art that already animates `transform`). Alternative: a canvas compositor like Reel2.frame; rejected as too heavy for phones and it would duplicate the particle canvas.
- **Timing from the scene.** The player writes each scene's duration as `--sd` on its section, so drift, float, push-in and sweep finish with the scene. Scenes that wait (gate, reply) use 14 s.
- **Slower entrances by one factor.** `.a` and `.draw` multiply their own delays and durations by 1.5 in CSS; hard-coded art entrances in scenes.css were scaled by 1.5 once (loop durations kept, loop start delays scaled).
- **Cross-fade default.** New transition `fade` (opacity, eased) is the default for all scene types; the outgoing scene fades while still pushing in. Existing transitions stay valid.
- **Play order separate from file order.** The player keeps a play sequence (`namesFirst` moves the names scene to position 1). `?preview=N` keeps meaning the file index so share-image capture keeps working.
- **Gate names** come from the names scene (`first`, `joiner`, `second`), placed above the seal; short landscape screens get a smaller seal.

## Risks / Trade-offs

- [Large blurred bokeh layers cost GPU memory] → only 8 elements, radial gradients (no `filter: blur`), `will-change: transform`.
- [Longer scenes may lose impatient guests] → tap and swipe still skip ahead at any time.
- [Light vignette dirties pastel palettes] → templates can set `--vignette`, `--bokeh` and `--sweep`.
