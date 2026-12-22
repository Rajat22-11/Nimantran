# Proposal

## Why

The tester's round 2 report found that at 390 px wide the home page's filter chip rows are cut at the right edge with no sign that they scroll.

## What Changes

- On screens up to 520 px wide, each chip row fades out over its last 44 px and has 48 px of room at its end, so a cut chip reads as "more this way" and the last chip can still be scrolled clear of the fade.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-site`: Sample gallery.

## Impact

src/app/home.css.
