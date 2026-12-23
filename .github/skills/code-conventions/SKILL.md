---
name: code-conventions
description: 'Apply Orchestra code conventions. Use when writing or changing the themes package scripts (build, catalog, monitoring), the design tokens CLI, tests, token files or docs. Covers naming, ES module style, node:test testing and token naming.'
argument-hint: "Describe what you're changing (e.g., 'new script', 'catalog test', 'token name')"
user-invocable: true
---

# Code Conventions

## Quick reference

| Topic   | Convention                                                               |
| ------- | ------------------------------------------------------------------------ |
| Files   | kebab-case (`token-names.mjs`, `catalog.test.mjs`)                       |
| Modules | ES modules (`.mjs`), no build step                                       |
| Tests   | `node:test` and `node:assert/strict`, in `*.test.mjs` next to the script |
| Tokens  | DTCG format, primitive then semantic, lowercase kebab-case names         |
| Node    | The version in `.nvmrc`                                                  |

## Scripts in `packages/themes`

- Export pure functions and keep the CLI entry small. Run `main()` only when the file is the entry point, comparing real paths with `realpathSync` so it also works through a `node_modules/.bin` symlink (see `packages/design-tokens-cli/generator.mjs`).
- Keep scripts dependency-light. The generator ships to consumers and must stay free of runtime dependencies; it reads the catalog of the installed `@orchestra-design-system/themes` (a peer dependency).
- Throw errors with a message that says what to do next. In the CLI, print the message and set `process.exitCode = 1`.
- Document exported functions with short JSDoc, including the shape of objects passed in.
- Comment only what needs clarifying.

## Tests

- Test behavior that would silently break: contrast math, group matching, drift detection, generator output. Do not test constants or re-exports.
- Run all tests with `npm test` (after `npm run build`).
- A failing guard test should show a clear expected-versus-actual list of messages.

## Token naming

- Semantic tokens follow `category.pattern.variant.target.state`, for example `color.action.primary.container.default`. The allowed words are in `packages/themes/monitoring.mjs` and documented in the themes README.
- Name by role, not by value, and never by component: Orchestra has no components.
- Reference primitives from semantic tokens. Never alias a token in the same tier.
- Every semantic token exists in both light and dark with values that meet the contrast the guidance requires.
- Add a guidance group for every new token in `packages/themes/guidance/token-groups.json`. The build fails otherwise.

## Docs

- Replace em dashes with hyphens in all output.
- Keep READMEs, skills and guidance in agreement on package names, scripts and structure, and update them in the same change as the code.
- Run `npm run check:docs` after documentation changes.

## Formatting and lint

```bash
npm run format   # prettier
npm run lint     # oxlint
```

## References

- [themes skill](../themes/SKILL.md)
- [monorepo-workflows](../monorepo-workflows/SKILL.md)
- [AGENTS.md](../../../AGENTS.md)
