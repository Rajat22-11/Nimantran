# Tasks

## 1. Content model

- [x] 1.1 Add `namesFirst` and the `fade` transition to src/lib/schema.ts, run `npm run schema`, and verify `npm run validate` passes for all invites

## 2. Player

- [x] 2.1 Play sequence with names-first order in src/engine/Player.tsx (progress bars, back, replay, preview by file index); verify with a names-first invite that names plays first
- [x] 2.2 Gate shows the names above the seal (Scenes.tsx, scenes.css, small-screen rules); verify screenshots at 320x568, 390x844, 740x340 and 1280x720
- [x] 2.3 Depth and light layers (`.bgl`, `.orn`, `.sweep`, bokeh, vignette) with eased timing from `--sd` in player.css; verify a scene drifts, bokeh moves and one sweep passes
- [x] 2.4 Slower, eased entrances (1.5x) and the cross-fade default; new default durations in src/engine/defaults.ts; vihaan-weds-kavya and ishaan-weds-tara wedding scene 10.5 s; verify the full wedding plays in 90 to 120 s
- [x] 2.5 Reduced motion and `?preview=N` settle the layers (no sweep); verify with a preview screenshot and an emulated reduced-motion page

## 3. Checks

- [x] 3.1 `npm run lint` and `npm run build` pass, and every scene of the three invites looks right at 390x844 and 1280x720
