# Tasks

## 1. Fonts

- [x] 1.1 Wait only for real font faces (no "Fallback" faces, no system families); a failed face leaves the 6 s fallback switch to act (src/engine/Player.tsx)
- [x] 1.2 Verify with strips: 390x844 at 500 kbps / 400 ms on mehendi-henna, and a 9 s hold on font files (CDP Fetch) on mehendi-henna and vihaan-weds-kavya: no font change after text is visible, fallback at about 6 s with no later change

## 2. Gate

- [x] 2.1 Seal halo on a `::before` ring (opacity and scale); halo and shine stop when the gate is not on; shine rests between passes
- [x] 2.2 Measure the idle gate's paint and GPU time at 4x throttle before and after; trace the long frame after load and record its cause

## 3. Lines

- [x] 3.1 Function times: "AM"/"PM" kept with digits, break only at "·"; reply heading: no lone short last word, balanced
- [x] 3.2 npm run lint, npm run build, fit check on every invite at the six sizes including the reply after yes
