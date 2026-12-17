---
name: monorepo-workflows
description: "Work with Orchestra's npm workspace and Lerna setup. Use when running workspace-scoped commands, adding a package, or keeping docs in sync after a change. Orchestra currently has a single package, `packages/themes`."
argument-hint: "Describe your workflow (e.g., 'run a command in themes', 'add a package', 'release themes')"
user-invocable: true
---

# Monorepo Workflows

## Overview

Orchestra is a Design System driven by design tokens. The repo is an npm workspace (`packages/*`) managed with Lerna:

| Path                                   | Package                                                         | Purpose                                                                            |
| -------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `packages/themes/`                     | `@orchestra-design-system/themes`                               | Token sources, generated light and dark CSS, catalog, guidance                     |
| `packages/design-tokens-cli/`          | `@orchestra-design-system/design-tokens-cli`                    | CLI for a consumer's own tokens (component-level tokens today); peers on `themes`  |
| `packages/storybook-next-shadcn/`      | `@orchestra-design-system/storybook-next-shadcn` (private)      | Reference Storybook: Next.js, shadcn/ui, Tailwind v4                               |
| `packages/storybook-angular-material/` | `@orchestra-design-system/storybook-angular-material` (private) | Reference Storybook: Angular, Angular Material                                     |
| `packages/storybook-docs/`             | `@orchestra-design-system/storybook-docs` (private)             | Official Orchestra documentation Storybook (HTML, Vite); renders the repo Markdown |

Orchestra ships no components or wrappers. The Storybook packages are private showcases that read the built theme CSS (run `npm run build` first); only `themes` and `design-tokens-cli` are released. Consumers build their own components on the semantic tokens (see [themes](../themes/SKILL.md) and [consumer-token-usage](../consumer-token-usage/SKILL.md)).

### Storybook package layout

Both Storybook packages follow the same layout, so a change in one usually has a twin in the other:

- `.storybook/` - framework and addons; `preview` (System, Light and Dark Theme toolbar, sets `orchestra-theme--light` or `orchestra-theme--dark` on `<html>`), `manager.ts` (makes the Storybook UI follow the theme), `globals.css` (docs page surface and text colors) and `mermaid.ts` (draws ```mermaid blocks in docs pages as diagrams that follow the theme). These four files are the same in both packages. The Angular package also has a webpack rule so MDX can import READMEs and the adapter with `?raw`, and loads `globals.css` through `angular.json`.
- Adapter - the one file that maps Orchestra tokens onto the library: `src/styles/orchestra-theme.css` (Tailwind, shadcn) and `src/styles/orchestra-material.css` (Angular Material). It also holds the local values for token gaps.
- `src/components/<name>/` - stories, an MDX page and a README per component. The MDX page renders the README. The shadcn components live in `src/components/ui/`; the custom Angular alert is in `src/components/alert/`.
- `src/docs/` - only the library adapter page (for example `Adapters/Tailwind`), written for consumers: how the tokens map to the library and the steps to adapt them. Repo-wide docs (token model, guidance, CLI, component layer, infrastructure) live in `packages/storybook-docs`; do not render AI-only guidance (`AI-GUIDE.md`) in any Storybook.
- Angular only: `angular.json` holds the build and Storybook targets and the global styles (theme CSS, adapter).

## Workspace wiring

- Root `package.json` declares `"workspaces": ["packages/*"]`.
- `lerna.json` only sets the schema and version; Lerna is used to run scripts by scope.
- Root scripts delegate to the themes workspace. See the command list in [README.md](../../../README.md) and do not duplicate it here.

## Canonical docs and validation

The repo depends on a small set of source-of-truth files:

- [README.md](../../../README.md) - repo overview and package map
- [packages/themes/README.md](../../../packages/themes/README.md) - tokens, theme output, guidance and tools
- [packages/themes/guidance](../../../packages/themes/guidance) - rules for using the tokens, in any stack
- [ARCHITECTURE.md](../../../ARCHITECTURE.md) - ownership and update flow
- [AGENTS.md](../../../AGENTS.md) - repo-wide AI operating rules
- [.github/skills](../) - task-specific workflow guidance

Before merging documentation or toolchain changes, run:

```bash
npm run check:docs
```

This keeps the root docs, package docs, and AI guidance aligned with the real repo layout.

## Cross-file change check

After changing any file (script, token, package.json, or doc), search the repo for mentions of that file before finishing:

```bash
grep -rn "<file-name-or-path>" --include="*.md" --include="*.json" --include="*.mjs" . --exclude-dir=node_modules --exclude-dir=dist
```

- Check skills, instructions, AGENTS.md, README files, and CHANGELOGs that mention the file, its path, or its script or export name
- Update each stale mention in the same change
- Run `npm run check:docs` after any doc or AI guidance update

## Running commands

```bash
# Run a script in the themes workspace
npm run build --workspace=@orchestra-design-system/themes

# Same, through Lerna
npx lerna run build --scope='@orchestra-design-system/themes'

# Add a dependency to themes
npm install <package> --workspace=@orchestra-design-system/themes
```

Build before testing: the catalog check reads the generated theme CSS in `packages/themes/dist`.

## Common workflows

1. Build tokens, CSS and the catalog: `npm run build`
2. Test the catalog and generator logic: `npm test`
3. Check token naming and light/dark parity: `npm run monitoring:themes` (after a build)
4. Release the packages: `npm run release:themes:dry`, then `npm run release:themes`; then the same for the CLI with `npm run release:design-tokens-cli[:dry]`. Releases use `release-it` with conventional commits and each package's `.release-it.json`; the GitHub `Release` workflow does the same on `main`, themes first (the CLI peers on the themes catalog).

## Adding a package

Only add a package when there is an explicit requirement. If you do:

1. Create `packages/<name>/` with a `package.json` named `@orchestra-design-system/<name>`.
2. Add a README and, if it is published, a `.release-it.json` and a `release:<name>` root script.
3. Update README.md, ARCHITECTURE.md, AGENTS.md, `scripts/check-docs-sync.mjs` and these skills in the same change.

## Dependency hygiene

Follow [npm-audit-management](../../instructions/npm-audit-management.instructions.md) when updating dependencies or fixing audit findings.
