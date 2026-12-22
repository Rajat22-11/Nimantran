# Proposal

## Why

The owner found the fast Instagram Reels too quick ("8 sec each is too short ... animations move very fast ... We need quality as well in volume") and liked the slower 24 s Reels made since Dec 22 (make2.py). The website invites still move at the old pace, open on an empty gate and have flat backgrounds, so the site and the Reels feel like two different products.

## What Changes

- Slower, calmer playback for every invite: entrance animations about 1.5x slower, each scene holds still for a beat before it leaves, and default scene durations raised (a full wedding now plays in about 90 to 120 s).
- The gate shows the couple's names (or the honouree's name) above the seal, so the first screen is never empty.
- New invite option `namesFirst`: when true, the names scene plays straight after opening (default false, so existing invites keep their order; new samples set it to true).
- Depth on every scene: the background drifts like a slow camera move (eased scale 1.09 to 1.0 with a slight vertical drift), an ornament layer floats on its own slower curve, scene art floats gently, and a layer of soft out-of-focus light (bokeh) drifts in front, faster than the rest.
- Light: one slow warm light sweep across each scene and a soft vignette.
- Easing in and out on every move; scene changes cross-fade (new default transition `fade`) and the content pushes in by 2% over each scene. The other transitions stay available.
- Reduced motion switches all of this off; `?preview=N` holds a settled scene with no light sweep.
- The two existing invites that set a longer wedding scene (7.5 s) get 10.5 s so they stay longer than the new default.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `invite-player`: gate shows names; slower timing and cross-fade; new cinematic depth and light layers; names-first order; preview and reduced motion cover the new layers.
- `invite-content`: new optional `namesFirst` flag and the `fade` transition.

## Impact

src/engine/Player.tsx, src/engine/player.css, src/engine/defaults.ts, src/scenes/Scenes.tsx, src/scenes/scenes.css, src/lib/schema.ts, content/invite.schema.json, content/invites/vihaan-weds-kavya.json and ishaan-weds-tara.json (wedding scene duration only), public/og share images (recaptured).
