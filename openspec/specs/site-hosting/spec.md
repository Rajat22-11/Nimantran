# site-hosting Specification

## Purpose

How the site is built as static files, hosted for free and previewed when links are shared.

## Requirements

### Requirement: Static build
`npm run build` SHALL produce a fully static site in `out/` with one `index.html` per page and no server code, so it can be served by any free static host.

#### Scenario: Build output
- **WHEN** `npm run build` finishes
- **THEN** `out/index.html` and `out/<slug>/index.html` exist for every invite

### Requirement: Free hosting targets
The repository SHALL include working settings for Vercel (framework preset, output `out`) and Render (static site blueprint with build command `npm ci && npm run build` and publish directory `out`).

#### Scenario: Render blueprint
- **WHEN** the repository is connected to Render as a blueprint
- **THEN** Render creates one static site from `render.yaml`

### Requirement: Link previews
Each invite page SHALL set its title, description and canonical link, and SHALL set a 1200x630 share image when `public/og/<slug>.jpg` exists. `npm run capture` SHALL make that image and the home page card from the invite's names scene.

#### Scenario: Shared on WhatsApp
- **WHEN** an invite link is pasted into WhatsApp
- **THEN** the preview shows the invite title, description and the names scene image

### Requirement: Site address in one place
The public site address SHALL come from `NEXT_PUBLIC_SITE_URL`, defaulting to the Vercel address, so moving to another domain needs only that setting and a rebuild.

#### Scenario: Custom domain
- **WHEN** `NEXT_PUBLIC_SITE_URL` is set to a new domain and the site is rebuilt
- **THEN** every share image and canonical link uses the new domain
