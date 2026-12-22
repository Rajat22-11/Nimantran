# Design

The new art is SVG in src/art/Art.tsx, coloured with the template variables (`--gold`, `--accent`, `--line`, `--cream`) so it suits every palette, and animated with the existing reveal classes (`a pop`, `a fade`, `draw`, `fire`, `glint`) plus four small loops in scenes.css (bubbles, sparks, swinging bells, clacking dandiya), all eased, none on the main thread. The default particle effect for each new art in the royal and pastel templates is set in src/engine/defaults.ts.

`occasion` is a plain optional string in the zod schema; `npm run schema` regenerates content/invite.schema.json.

Importer eyebrows come from a short list per function, picked by the design's id, so two designs of the same function rarely share one.
