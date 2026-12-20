## Why

The site will be hosted on Render only, and both the `main` and `develop` branches need to deploy on every push.

## What Changes

- Remove Vercel settings and documentation.
- Render blueprint defines two static sites: `nimantran-studio` (branch `main`) and `nimantran-studio-develop` (branch `develop`), both deploying on every push.
- The default site address becomes the Render address of the live site.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `site-hosting`: Render is the only hosting target, with automatic deploys from two branches.

## Impact

`vercel.json` (deleted), `render.yaml`, `src/lib/site.ts`, `README.md`, `next.config.ts` (comment), `.gitignore`.
