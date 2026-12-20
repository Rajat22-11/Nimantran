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
The repository SHALL include a working Render blueprint that defines its static sites with build command `npm ci && npm run build` and publish directory `out`.

#### Scenario: Render blueprint
- **WHEN** the repository is connected to Render as a blueprint
- **THEN** Render creates the static sites listed in `render.yaml`

### Requirement: Link previews
Each invite page SHALL set its title, description and canonical link, and SHALL set a 1200x630 share image when `public/og/<slug>.jpg` exists. `npm run capture` SHALL make that image and the home page card from the invite's names scene.

#### Scenario: Shared on WhatsApp
- **WHEN** an invite link is pasted into WhatsApp
- **THEN** the preview shows the invite title, description and the names scene image

### Requirement: Site address in one place
The public site address SHALL come from `NEXT_PUBLIC_SITE_URL`, defaulting to the live Render address, so moving to another domain needs only that setting and a rebuild.

#### Scenario: Custom domain
- **WHEN** `NEXT_PUBLIC_SITE_URL` is set to a new domain and the site is rebuilt
- **THEN** every share image and canonical link uses the new domain

### Requirement: Automatic deploys from two branches
Every push to `main` SHALL deploy the live site, and every push to `develop` SHALL deploy a separate test site.

#### Scenario: Push to main
- **WHEN** a commit is pushed to `main`
- **THEN** the live site is rebuilt and published and the test site is unchanged

#### Scenario: Push to develop
- **WHEN** a commit is pushed to `develop`
- **THEN** the test site is rebuilt and published and the live site is unchanged
