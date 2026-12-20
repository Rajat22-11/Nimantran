# Proposal

## Why

Nimantran Studio's approved demo (a full-screen, scene-by-scene wedding invite) was one hand-written HTML file. Selling invites needs one site that can hold many invites, each at its own short link for Instagram, Facebook and WhatsApp, where a new couple or event is mostly a data file and not new code.

## What Changes

- One Next.js project, exported as a static site, with a page per invite at `/<slug>/` and a studio home page at `/`.
- A shared full-screen player that plays any invite's scenes: opening seal and doors, timed scenes with progress bars, tap, hold, swipe and keyboard controls, music with mute, particle effects, fullscreen, and a WhatsApp reply.
- A content model for invites (JSON files checked against a schema before every build), with eight scene types: gate, blessing, names, story, date, event, venue and rsvp.
- Guest personalisation from the link (`?g=Sharma+family`).
- Share images per invite for link previews and the home page gallery.
- Static hosting on a free tier (Vercel or Render), with no server.

## Capabilities

### New Capabilities

- `invite-player`: how an invite plays full screen on a phone or laptop: opening, scene timing, controls, music, effects, guest name and reply.
- `invite-content`: the invite data model, its validation rules and the link format.
- `studio-site`: the studio home page that lists sample invites and links to Instagram.
- `site-hosting`: how the site is built and served for free, and the share previews.

### Modified Capabilities

None.

## Impact

New repository. Dependencies: next, react, zod; dev: @fission-ai/openspec, tsx, puppeteer-core (share images only). Fonts and music ship in the repo, so builds need no network.
