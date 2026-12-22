# Proposal

## Why

The tester's round 2 report found that the font wait does not hold where Arial is missing, as on most Android phones: the player waited with `document.fonts.load()` on font strings that also name next/font's "<family> Fallback" face (`src: local(Arial)`), that face failed within 0.2 s, the failure was taken as "fonts loaded", the gate showed before the fonts and the text changed font on screen, and the 6 s fallback never engaged. The same report found that the waiting gate's seal halo and name shine keep running after the invite opens, that "Will you join us?" leaves "us?" alone on its second line, that function times wrap leaving "PM" alone, and a long single frame about a second after the gate appears.

## What Changes

- The gate waits only for the real font faces the page's text uses (the "Fallback" faces and system families are left out), each face loaded on its own; if any face fails, the gate waits for the 6 s switch, which then shows the fallback fonts for the whole visit.
- The seal's halo pulses on its own layer (opacity and scale only) instead of animating its box shadow; the halo and the name shine stop once the gate has gone.
- The gold shine sweeps for about 2 s and then rests until the next pass, so a resting frame repaints nothing.
- Function times keep "AM"/"PM" with their digits, and a function line too long for the screen breaks only at the "·"; the reply heading never leaves a short last word alone and is balanced over its lines.
- The long frame about 1 s after the page loads was traced to the headless browser: the previous page's compositor is torn down about 1 s after navigation and waits for the in-process software GPU (SwiftShader) to finish rasterising the new page. The cheap mitigations above cut the waiting gate's paint and GPU work to near zero.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `invite-player`: Fonts and artwork ready before the gate (real faces only, fallback switch engages), Light layers stay smooth (gate halo and shine), and a new requirement, Lines that wrap well.

## Impact

src/engine/Player.tsx, src/engine/player.css, src/scenes/Scenes.tsx, src/scenes/scenes.css.
