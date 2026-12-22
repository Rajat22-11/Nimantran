# Proposal

## Why

The home gallery cards show the couple's names twice and overlapping: the card picture is a capture of the names scene and the card prints the names again on top. Choosing an occasion and a region with no samples in common gives "0 samples" and an empty grid. Single-function samples read "Wedding" on their cards.

## What Changes

- The card picture is the closed gate (artwork, doors and seal) with no words; the card prints the occasion, names and place once.
- Filter chips that would show nothing with the other row's choice are greyed out and cannot be picked; if the grid is ever empty, it says so and offers "Show all samples".
- A card shows the invite's `occasion` (for example "Haldi") when it has one, instead of its kind.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-site`: Sample gallery (card picture, occasion label, no empty combinations).

## Impact

src/app/page.tsx, src/app/Gallery.tsx, src/app/home.css, scripts/capture.mjs, public/og/*-card.jpg.
