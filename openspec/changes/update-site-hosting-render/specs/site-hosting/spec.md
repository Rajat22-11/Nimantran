# Spec Delta

## MODIFIED Requirements

### Requirement: Free hosting targets
The repository SHALL include a working Render blueprint that defines its static sites with build command `npm ci && npm run build` and publish directory `out`.

#### Scenario: Render blueprint
- **WHEN** the repository is connected to Render as a blueprint
- **THEN** Render creates the static sites listed in `render.yaml`

### Requirement: Site address in one place
The public site address SHALL come from `NEXT_PUBLIC_SITE_URL`, defaulting to the live Render address, so moving to another domain needs only that setting and a rebuild.

#### Scenario: Custom domain
- **WHEN** `NEXT_PUBLIC_SITE_URL` is set to a new domain and the site is rebuilt
- **THEN** every share image and canonical link uses the new domain

## ADDED Requirements

### Requirement: Automatic deploys from two branches
Every push to `main` SHALL deploy the live site, and every push to `develop` SHALL deploy a separate test site.

#### Scenario: Push to main
- **WHEN** a commit is pushed to `main`
- **THEN** the live site is rebuilt and published and the test site is unchanged

#### Scenario: Push to develop
- **WHEN** a commit is pushed to `develop`
- **THEN** the test site is rebuilt and published and the live site is unchanged
