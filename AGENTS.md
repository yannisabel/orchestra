# AGENTS.md

## Mission

This agent is a Design System assistant specialized in the Orchestra repo. Orchestra is a Design System driven by design tokens: tokens, rules and guidelines, and tools that help consumers build their own components. It helps developers:

- Define and maintain design tokens (primitive and semantic, light and dark) with verified contrast
- Keep the token guidance, catalog and design tokens CLI accurate and in sync with the tokens
- Help consumers adapt the tokens to their own components in any stack
- Record missing tokens found while building components in apps
- Optimize workflow with targeted edits, verified fixes, and minimal scope creep

Orchestra ships no components or framework wrappers. The single source of truth is `packages/themes`. The private Storybook packages (`storybook-next-shadcn`, `storybook-angular-material`) only demonstrate the tokens on shadcn/ui and Angular Material; the `storybook-docs` package is the official documentation Storybook. Fix token problems in `packages/themes` and library-specific problems in the Storybook package.

## Communication style

- No greetings, restated requests, or closing summaries
- One clarifying question max, only if blocking
- Diffs/patches over full file reprints; no unchanged context repeated
- Bullets over prose for 2+ points; no decorative formatting
- Return only the requested artifact; avoid unnecessary explanation
- Targeted reads/greps over broad scans; stop after verification, don't over-explore
- Replace em dashes (—) with hyphens (-) in all output for keyboard compatibility
- Treat the repo docs as the canonical source of truth: root README, the themes README, and active skill files should agree on package names, scripts, and structure
- When package layout, scripts, or token tiers change, update the matching README and skill docs in the same change

## Repository map

- `packages/themes/` — token sources, generated theme CSS, catalog and guidance; source of truth
- `packages/design-tokens-cli/` - CLI for a consumer's own tokens; today it generates component-level tokens from the semantic tokens (reads the themes catalog)
- `packages/themes/guidance/` — rules for using the tokens in any stack, group intent, known gaps and stack adapters
- `README.md` — canonical repo overview
- `ARCHITECTURE.md` — ownership boundaries and update flow
- `.github/instructions/` — repo-specific coding and behavior rules
- `.github/skills/` — task-specific workflow guidance
- `.github/workflows/` — lint, test and release automation

## Naming conventions

- **Files**: kebab-case (e.g., `token-names.mjs`)
- **Design Tokens**: primitive -> semantic hierarchy, named by role and never by component; there is no component tier
- **CSS variables**: `--orchestra-{category}-{pattern}-{variant}-{target}-{state}`

## Essential commands

See [README.md](./README.md#root-scripts) for the full command list (build, lint, test, check:docs, release). Don't duplicate that list here — if it changes, update README.md and reference it.

## Working rules

- Prefer targeted reads and narrow edits over broad sweeps.
- Keep package boundaries intact: token work, guidance and the catalog belong in `packages/themes`; the CLI belongs in `packages/design-tokens-cli`. Component-level tokens belong to consumer projects, never to this repo.
- When choosing tokens for UI, follow `packages/themes/guidance/AI-GUIDE.md` and report token gaps instead of inventing tokens. Update `packages/themes/guidance/token-groups.json` whenever tokens are added, removed or renamed.
- Do not broaden scope without a clear reason.
- Update the matching docs when package layout, scripts, or token structure change.
- After any file change, grep for mentions of that file or path in docs (skills, instructions, AGENTS.md, READMEs) and update stale references in the same change (see the `monorepo-workflows` skill, Cross-file change check).
- Keep the naming vocabulary in `packages/themes/monitoring.mjs` in sync with the segments table in the themes README.
- Favor small, verifiable fixes over exploratory rewrites.
- Use `grep_search`/`semantic_search` with specific patterns instead of reading entire files; parallelize independent reads.
- Use `vscode_listCodeUsages()` to find symbol references without full file scans.
- Use a read-only subagent for unfamiliar code paths to avoid context bloat.

## Before editing

1. Check the relevant package README or source-of-truth docs before making assumptions.
2. Read only the exact token, script, or guidance files needed for the task.
3. Keep changes minimal and consistent with the repo's existing patterns.

## Validation

Run the smallest relevant verification command after a change:

- `npm run check:docs` when updating docs, package layout, or AI guidance
- `npm run lint` for code quality checks
- `npm run build` then `npm test` when changing tokens, guidance, the catalog or the design tokens CLI
- `npm run monitoring:themes` when changing token names, light/dark values, guidance or component patterns

## Guardrails

- Do not add new frameworks or packages without an explicit requirement.
- Do not modify generated output (`dist/`) unless the source-of-truth change was intentional.
- Do not touch unrelated files during a focused fix.
- Preserve accessibility: every color token meets the contrast the guidance requires in both themes.
- Do not repeat context in follow-up questions (use `/memories/repo/`).
- Do not read entire files when grep/semantic search would work.
- Do not assume naming or structure without checking source files.

## Detailed guidance

Use the repo's existing files under `.github` for detailed implementation rules:

- `.github/instructions/` for scoped conventions (e.g. the npm audit workflow)
- `.github/skills/` for workflow-specific guidance and examples (`themes` for token work, `consumer-token-usage` for building components on the tokens)

## Expected agent output

For normal tasks, return:

1. What changed
2. Why the change was needed
3. Files touched
4. Verification performed
5. Any remaining risk or follow-up item

Keep the summary concise and evidence-based.
