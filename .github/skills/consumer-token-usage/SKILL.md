---
name: consumer-token-usage
description: 'Build or adapt a UI component on Orchestra design tokens in any stack. Use when styling a component (input, select, button, card, dialog) with Orchestra tokens, creating component-level tokens for a project, checking contrast, or recording a missing token. Covers token choice, the catalog, the design tokens CLI and gap reporting.'
argument-hint: "Describe the component and stack (e.g., 'shadcn select', 'Vue text field', 'native Swift button')"
user-invocable: true
---

# Using Orchestra tokens in a component

Orchestra ships tokens, rules and tools, not components. This skill is the workflow for building a component on them. It points to the guidance in `packages/themes/guidance` instead of repeating it.

## 1. Read the rules

- [AI-GUIDE.md](../../../packages/themes/guidance/AI-GUIDE.md): how to choose tokens, the must and must-not rules, contrast, gaps and the output to produce.
- [token-groups.json](../../../packages/themes/guidance/token-groups.json) (also in `dist/catalog.json`): each group's `use`, `avoid`, `pairing` and `openQuestions`.
- A stack adapter, such as [adapters/web-css.md](../../../packages/themes/guidance/adapters/web-css.md), for how a token name maps to a platform. Another stack needs its own adapter; see the [token-adapter](../token-adapter/SKILL.md) skill to write one.

## 2. Pick tokens by role and state

| Part of the component             | Token group                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------- |
| Page, popup or card surface       | `color.global.page`, `color.global.raised`                                      |
| Code, preformatted text, terminal | `color.surface.code` (container, text, border, syntax roles)                    |
| Input, text area, select trigger  | `color.edition.field` (container, content, muted, border by state)              |
| Buttons and links                 | `color.action.primary`, `secondary`, `tertiary`, `inline`                       |
| Checkbox, radio, switch           | `color.action.toggle`                                                           |
| Error, success, warning, info     | `color.feedback.*` (pair with an icon or message)                               |
| Keyboard focus indicator          | None: style it in the component with `:focus-visible`, keep the browser outline |
| Spacing, radius, size of actions  | `spacing.action.*`, `radius.action.*`, `size.action.*`                          |

Take foreground and background from the same variant and the same state. Use `catalog.json` for the resolved values in both themes, never a copied value.

## 3. Check the ratings

- `contrast` rates content on container pairs; `contrastOnSurface` rates text and borders against the page and raised surfaces.
- Treat `below-3` and `depends-on-surface` as not approved, except for disabled states. Report them.
- Ratings hold only on the global surfaces. On any other background, measure the rendered pair.

## 4. Decide whether you need a component layer

Use semantic tokens directly. A component token that only renames one semantic token adds an indirection and nothing else, and colors are chosen by role and state in the semantic tokens already. Create a component token only for a decision: one semantic token chosen out of a range of at least two that makes sense for the setting (for example an action's height among the size steps, or its padding among the spacing steps).

The rules for this are in the catalog (`componentPatterns`): each decision has a range of semantic tokens and a default. Follow [component-layer.md](../../../packages/themes/guidance/component-layer.md) and generate the decisions with the design tokens CLI (options and output formats in its [README](../../../packages/design-tokens-cli/README.md)); choose within a range when the CLI asks, or with `--choose` in scripts, never outside it:

```bash
npm install --save-dev @orchestra-design-system/design-tokens-cli
npx design-tokens-cli --list
npx design-tokens-cli --pattern action --explain
npx design-tokens-cli --pattern action --name button --choose container.height=large --format css --prefix acme
```

The tool also lists the semantic tokens to use directly (colors, radius, border width) and the gaps. A pattern without decisions generates nothing: use those semantic tokens directly. Delete every generated token the component does not use. All generated values are aliases of semantic tokens, so they follow the active theme.

## 5. Handle gaps

If no token fits (shadow, motion, layout, field geometry and others):

1. Do not invent a token and do not copy a primitive value.
2. Use the closest token only if the group's `use` allows it.
3. Otherwise use a clearly marked local value, kept in one file, and record the need as a gap with `reportedBy` (`app`, `component`, `need`, `stopgap`) in `token-groups.json`. See the [themes skill](../themes/SKILL.md).

## 6. Verify the rendered component

- Measure contrast on the rendered page in every theme and state (rest, hover, focus, open, disabled, invalid).
- Run an accessibility scan (for example axe) in each theme.
- Test keyboard operation and a visible focus indicator.
- Check `prefers-reduced-motion` if the component animates.
- Do not claim WCAG conformance: state what was measured and what was not tested.

## Output to produce

- The tokens used and why, grouped by role.
- Gaps and open questions that affected a decision.
- Contrast pairs that were not approved.
- Local values that should become tokens.
