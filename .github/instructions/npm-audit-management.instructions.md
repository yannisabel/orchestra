---
name: npm-audit-management
applyTo: '**/package.json'
description: 'npm audit and dependency update workflow for the Orchestra workspace. Prevents common npm vulnerability management pitfalls.'
---

# npm Audit Management for the Orchestra workspace

## Setup

The root `package.json` declares `workspaces: ["packages/*"]`; today the only workspace is `packages/themes`. The root `overrides` block pins transitive `js-yaml` and `tar`. `.npmrc` sets `legacy-peer-deps=true`, kept from the earlier toolchain: only remove it after `npm install` and `npm run build` succeed without it.

## Updating dependencies

```bash
# Update each workspace and the root, then reinstall
cd packages/themes && npm up --save && cd ../..
npm up --save
npm install
npm audit       # verify results
npm run build   # verify no build breakage
npm test
```

## What to avoid

- **`npm audit fix --force`**: it can downgrade or replace packages and create more vulnerabilities. Do not use it. Review each fix and apply it with a normal update.
- **Updating only the root** and expecting workspace packages to follow: run the update in each workspace.
- **Dropping the lockfile**: commit `package-lock.json` with every dependency change.

## Reading `audit.json`

`audit.json` at the repo root is a dated snapshot of `npm audit --json`, not a live count. Regenerate it after dependency changes:

```bash
npm audit --json > audit.json
```

Most findings usually come from dev tooling (release, lint and format tools). Production dependencies of `@orchestra-design-system/themes` should have none: its runtime has no dependencies, and `style-dictionary` is a dev dependency.

## Cadence

- Production dependencies: update within 48 hours of a security advisory.
- Dev dependencies: batch updates about weekly (Dependabot opens the pull requests).

## When vulnerabilities increase

1. Check what changed: `git diff -- '**/package.json' package-lock.json`.
2. Decide whether it is a production or dev-only dependency.
3. Update a production dependency first; assess dev-only dependencies for risk and stability.
4. Use `overrides` in the root `package.json` for a transitive dependency that cannot be updated directly, and note why.

## Troubleshooting

- `ERESOLVE could not resolve`: keep `legacy-peer-deps=true` in `.npmrc`, or fix the conflicting peer range.
- Build fails after an update: `npm ci`, then `npm run build`.

## Key files

- `.npmrc`: install settings
- `package.json` (root): workspaces, overrides, scripts
- `packages/themes/package.json`: the package manifest
- `package-lock.json`: lockfile (commit it)
