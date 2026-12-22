# Proposal

## Why

The round 1 contrast check found the gold story text unreadable on the two sunset chapters of the royal samples: the outlined year reads at 1.7:1 and the chapter title at 2.3:1 on the light orange sky (`/ishaan-weds-tara/` "The boat ride", `/vihaan-weds-kavya/` "Chapter two"), and the line under them at 3.7:1. The template's fonts were also full character sets, which slows the first screen on a slow phone.

## What Changes

- Boat and mountains story scenes: the warm part of the sky now runs behind the text, and their year, title and line are set in deep maroon (the year with a thicker outline), so the year and title read at 3:1 or more and the line at 4.5:1 or more.
- The template's font files are subset to Latin and Devanagari (Great Vibes 126 KB to 68 KB, Cormorant Garamond about half).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `templates/royal-cinematic`: Story art (readable sunset chapters), Fonts never change after showing (subset files).

## Impact

src/templates/royal-cinematic/theme.css, src/fonts/*.woff2 (shared with pastel-lullaby).
