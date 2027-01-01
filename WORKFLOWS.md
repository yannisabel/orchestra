# Maintainer Workflows

This guide defines the expected workflow for the most common repo tasks: token work, recording a missing token, package release, and publishing the Storybooks. It is intentionally short and should stay aligned with the repo architecture contract.

## 1. Update design tokens

When visual primitives or theme values change:

1. Edit token files in `packages/themes/tokens` (`primitive.json`, `semantic.light.json`, `semantic.dark.json`).
2. Update the matching group in `packages/themes/guidance/token-groups.json` (`use`, `avoid`, `pairing`, `openQuestions`, and `changes` when the value or role changed). If the token is used by a component pattern, update `packages/themes/guidance/component-patterns.json` too.
3. Rebuild: `npm run build`. The build fails if a token has no guidance group, the guidance drifted, or a component pattern rule no longer matches a token.
4. Check the catalog contrast ratings (`dist/catalog.json`) in both themes.
5. Run `npm test` and `npm run monitoring:themes`. The report lists contrast that is not approved, tokens without guidance, the decisions of each component pattern and the open gaps: review what your change touches.

Important:

- `packages/themes` owns token semantics and generated output.
- Name tokens by role. Component names never belong in token paths.
- Every semantic token exists in both themes.

## 2. Record a missing token

When an app or component needs a token that does not exist:

1. Do not invent a token. Use a clearly marked local value in the app.
2. Add or extend an entry under `gaps` in `packages/themes/guidance/token-groups.json` with `reportedBy`: `app`, `component`, `need` and `stopgap`.
3. When the design owner decides, add the tokens (workflow 1), remove the gap, and note the origin in the new group's `changes`.

## 3. Release the package

Use the package-level release script from the repo root:

```bash
npm run release:themes:dry
npm run release:themes
```

Before release:

```bash
npm run check:docs
npm run lint
npm run build
npm test
```

The `Release` GitHub workflow runs the same steps on `main` (dry run by default).

Important:

- Do not release without verifying the repo docs and AI guidance still match the real state.
- `npm run release:design-tokens-cli` (and `:dry`) releases the CLI the same way; it has its own version, tag and changelog.
- `design-tokens-cli` ships in its package, reads the catalog of the installed themes package, and must stay free of other dependencies.

## 4. Publish the Storybooks

Every push to a non-main branch deploys a preview of both Storybooks to GitHub Pages under `/branches/<branch>/` and comments the URL on the open pull request. `main` is deployed after a real release, or on demand with the **Deploy Main Storybook** workflow. Build the same site locally with `npm run build` then `npm run build:pages` (output in `./pages`). Details, workflow files and required permissions: [.github/DEPLOYMENT.md](.github/DEPLOYMENT.md).

## 5. Repo guardrail

Before merging a repo-wide or package-wide change, run:

```bash
npm run check:docs
```

If the package graph, package names, token tiers, or repo responsibilities changed, update the related docs in the same change.
