# Proposal

## Why

With a sample invite for every Instagram Reel style the home page lists about 44 samples. One long grid is hard to browse on a phone, and visitors from a Reel usually look for their own occasion or region.

## What Changes

- The sample gallery gets filter chips for occasion (weddings, engagements, baby showers and any other occasion that has samples) and for region (North, West, South, East), with a count of the samples shown. With no filter it shows everything, in the invites' order.
- Gallery card pictures load lazily and decode off the main thread; cards without a captured picture show the palette's colours (now also for reel-styles palettes).
- New optional invite field `region` (North, West, South or East) used by the gallery. The three existing samples get their region.
- Share images are captured after the slower entrances have finished (8 s instead of 5.2 s), so the names line is in every picture.
- "Watch a sample" still opens the first sample.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-site`: sample gallery filters, lazy pictures, palette colours for every template.
- `invite-content`: optional `region` field.

## Impact

src/app/page.tsx, src/app/Gallery.tsx (new client component), src/app/home.css, src/lib/schema.ts, content/invite.schema.json, content/invites/{vihaan-weds-kavya,ishaan-weds-tara,ananya-godh-bharai}.json (region), scripts/capture.mjs, README.md.
