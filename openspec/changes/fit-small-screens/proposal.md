## Why

On phones held sideways, scene text, the map button and both reply buttons sit off screen and cannot be reached. On 320px-wide phones the bottom of the reply scene is cut off.

## What Changes

- A compact layout for short landscape screens.
- Tighter reply-scene spacing for short portrait screens.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `invite-player`: the screen-fit requirement now covers sideways phones and 320x568.

## Impact

`src/scenes/scenes.css` only. Affects all invites; layouts on taller screens are unchanged.
