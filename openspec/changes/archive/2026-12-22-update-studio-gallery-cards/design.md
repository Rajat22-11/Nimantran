# Design

`scripts/capture.mjs` takes the card at 360x560 from the invite's own gate (not `?preview`), after the player marks the page ready, with the gate lines, the names on the gate, the chrome and the seal's pulse hidden. The link preview (`<slug>.jpg`) stays the names scene.

`Gallery.tsx` computes the matching cards for every chip against the other row's choice and disables chips with no match (a chip that is already on stays pressable so it can be turned off). An empty state with a reset button covers any remaining case.
