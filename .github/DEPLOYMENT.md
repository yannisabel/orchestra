# GitHub Deployment Strategy

This repository uses separate workflows for the npm package releases (`themes` and `design-tokens-cli`) and for the reference Storybooks on GitHub Pages.

## Overview

- **Release workflow**: manual, `main` only, publishes `@orchestra-design-system/themes`, then `@orchestra-design-system/design-tokens-cli`, to npm. Each package has its own version, tag and changelog.
- **Storybook branch previews**: automatic on push, deploys non-main branches to branch paths in GitHub Pages.
- **Storybook branch pruning**: removes previews of deleted branches so the Pages site stays under its size limit.
- **Storybook main deployment**: runs after a successful non-dry release, or on demand through the manual workflow (no version bump, no npm publish).

## What is published

The Pages site has one landing page and one Storybook per library:

```text
/                      landing page (.github/pages/index.html)
/next-shadcn/          Next.js and shadcn/ui Storybook
/angular-material/     Angular and Angular Material Storybook
/branches/<branch>/    the same three, for a non-main branch
```

`npm run build:pages` builds both Storybooks and assembles them with the landing page in `./pages` (`scripts/build-pages.mjs`). Build the tokens first with `npm run build`: both Storybooks import the generated theme CSS. Only `@orchestra-design-system/themes` and `@orchestra-design-system/design-tokens-cli` are published to npm; the Storybook packages are private.

## Release Workflow

**File**: `.github/workflows/release.yml`

Triggered manually with `workflow_dispatch` and a `dry-run` input (default `true`). The job runs only on `main`.

1. Preflight checks for `NPM_TOKEN`, npm scope access and `GITHUB_TOKEN` API access.
2. Install dependencies, build the tokens and run the tests.
3. Check that the working tree is clean.
4. Run `npm run release:themes:dry` (dry run) or `npm run release:themes` (real release) with release-it. Then do the same for the CLI with `npm run release:design-tokens-cli:dry` or `npm run release:design-tokens-cli`; it runs second because it peers on the themes catalog.

After a real release, the `deploy-storybook-main` job publishes the Storybooks (see below).

## Storybook Deployment

### Branch previews

**File**: `.github/workflows/storybook-deploy.yml`

- Trigger: push to any branch.
- Non-main branches are built with `npm run build:pages`, stripped of `.map` files, and deployed to `gh-pages` under `/branches/{sanitized-branch-name}/` (`/` in the branch name becomes `-`).
- `main` is intentionally skipped here.
- A second job waits until GitHub Pages serves the branch, and a third comments the preview URL on the open pull request (updating the same comment on later pushes).
- Writes to `gh-pages` share the `storybook-gh-pages` concurrency group.

### Branch preview pruning

**File**: `.github/workflows/storybook-branch-cleanup.yml` ("Prune Storybook Branch Previews")

- Trigger: branch `delete` events, a daily schedule and `workflow_dispatch`.
- Removes `branches/{sanitized-branch-name}/` folders whose branch no longer exists on the remote. It aborts without changes if the remote branch list is empty.
- Why: GitHub Pages sites must stay under 1 GB. Previews are otherwise kept forever (`keep_files: true`) and the Pages build starts failing.

### Main deployment after a release

**File**: `.github/workflows/release.yml` (`deploy-storybook-main` job)

Runs only when the release job succeeds, the branch is `main` and `dry-run` is `false`. It installs, builds the tokens, runs `npm run build:pages` and deploys `./pages` to the GitHub Pages root, keeping existing files (so branch previews stay).

### Manual main deployment

**File**: `.github/workflows/storybook-main-deploy.yml` ("Deploy Main Storybook")

- Trigger: `workflow_dispatch`, from `main` only.
- Publishes documentation changes without a version bump or an npm publish.
- Same steps as the post-release job. It uses a concurrency group so it does not overlap with another main Pages deployment.

## Required Secrets and Permissions

- `NPM_TOKEN`: npm automation token with publish rights to `@orchestra-design-system`. If the preflight fails with `E401`, the token is invalid, expired or revoked: create a new token on npmjs.com and replace the repository secret.
- `GITHUB_TOKEN`: provided by GitHub Actions.
- `contents: write` is required for releases and `gh-pages` deployment. `pages: read` and `pull-requests: write` are used by the preview jobs.
- In the repository settings, GitHub Pages must serve the `gh-pages` branch.

## Local Validation

```bash
npm run build          # tokens, theme CSS and catalog
npm run build:pages    # both Storybooks and the landing page in ./pages
npm run release:themes:dry
npm run release:design-tokens-cli:dry
```

## References

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
