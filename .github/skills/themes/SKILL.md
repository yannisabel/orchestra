---
name: themes
description: 'Manage Orchestra design tokens and their guidance. Use when adding or changing tokens, extending the light and dark themes, updating the token catalog or guidance, or recording a missing token. Covers the primitive and semantic tiers, CSS variable names, Style Dictionary build, the monitor, the catalog and the design tokens CLI.'
argument-hint: "Describe what you're changing (e.g., 'new semantic color', 'dark theme override', 'record a gap')"
user-invocable: true
---

# Design Tokens

## Overview

Orchestra is a Design System driven by design tokens, built with **Style Dictionary v5** in `packages/themes`. It ships tokens, rules and tools; it ships no components. Consumers build their own components on the semantic tokens.

Tokens follow the DTCG format and flow through two tiers into light and dark CSS, a machine-readable catalog and guidance for humans and AI.

## Token tiers

### Primitive (`tokens/primitive.json`)

Raw values: color ramps (`color.grey.500`), the size scale (`scale.x2`), and font families, weights and letter-spacing steps (`font.family.sans`, `font.weight.700`, `font.letter-spacing.tight`). Not exported to CSS; used only as alias targets.

### Semantic (`tokens/semantic.light.json`, `tokens/semantic.dark.json`)

Roles and states that reference primitives. These are the consumer-facing tokens and the only ones exported to CSS.

```json
{
  "color": {
    "action": {
      "primary": {
        "container": {
          "default": { "$type": "color", "$value": "{color.purple.600}" },
          "hover": { "$type": "color", "$value": "{color.purple.700}" }
        },
        "content": {
          "default": { "$type": "color", "$value": "{color.white}" }
        }
      }
    }
  }
}
```

Current patterns: `action` (primary, secondary, tertiary, inline, toggle, common sizes), `global` (page and raised surfaces with text and borders, and primary and secondary accent containers with their text), `surface` (code: container, text, border and syntax colors; spacing, radius and border width), `edition` (editable fields: input, text area, select trigger; colors, radius, padding, border width and medium height), `selection` (radius and box size of checkboxes and radios), `elevation` (`popover.depth-1` to `popover.depth-3` shadows), `feedback` (error, success, warning, info) and `brand`, and `font` (family, size, line height, weight and letter-spacing by text role; sizes and line heights come from the primitive scale). Spacing, radius and size tokens exist for actions and editable fields.

There is no component tier. Component-level tokens belong to the consumer: see [consumer-token-usage](../consumer-token-usage/SKILL.md).

## CSS variable names

```
--orchestra-{category}-{pattern}-{variant}-{target}-{state}
```

Examples: `--orchestra-color-action-primary-container-default`, `--orchestra-spacing-action-primary-large`, `--orchestra-color-edition-field-border-default`.

- All lowercase, kebab-case. The `alias` path segment is dropped.
- Primitives are not exported.
- The allowed segment words are listed in the themes README and enforced by `packages/themes/monitoring.mjs`.

## Themes

- Light (default): `primitive.json` + `semantic.light.json`, scoped to `:root, :host, .orchestra-theme--light`.
- Dark: `primitive.json` + `semantic.dark.json`, scoped to `:host, .orchestra-theme--dark`.
- Every semantic token exists in both files; the values differ where needed. Import `light.css` before `dark.css`, because both match with equal specificity on `:root`.
- Switch themes by adding `orchestra-theme--dark` to any ancestor, such as `<html>`.

## Build and tooling

From the repo root:

```bash
npm run build              # theme CSS, then catalog (also checks guidance)
npm test                   # catalog unit tests (the generator has its own, run by the root npm test)
npm run monitoring:themes  # naming, parity, guidance, contrast and gaps report (after a build)
```

`npm run build` runs `build.mjs` (Style Dictionary), then `catalog.mjs`, which writes `dist/catalog.json` and fails when:

- a token has no guidance group in `guidance/token-groups.json`,
- a group matches no token,
- a token's CSS name is missing from the theme output,
- a guidance document mentions a `--orchestra-*` name that is not an exported token, or
- a `gaps` note is malformed.

The catalog also rates WCAG contrast: content on container pairs (`contrast`) and text and borders against the page and raised surfaces (`contrastOnSurface`).

The consumer CLI is a separate package, `packages/design-tokens-cli` (`npx design-tokens-cli`). It generates component-level tokens and brand overrides (CSS, with an optional contrast gate). The rules it applies are the component patterns in this package (`guidance/component-patterns.json`, resolved by `catalog.mjs` into `componentPatterns` in the catalog), so change a pattern here, not in the CLI. It reads the catalog of the installed themes package, so keep the catalog's `tokens[].path`, `tier`, `type`, `platforms.css.variable` and `componentPatterns` fields stable. Its user documentation is that package's README; update it when options, output or error messages change.

## Rules the monitor can check

- Primitive tokens start with a recognized category root (`color`, `scale` or `font`); semantic tokens with `color`, `spacing`, `radius`, `size`, `font` or `popover` (whose `depth-1` to `depth-3` children are shadows).
- Later segments match a configured word or pattern.
- Semantic tokens exist in both themes.
- A token does not alias another token in the same tier.
- Every token is covered by a guidance group.
- Contrast is approved: text 4.5:1, borders 3:1, from the catalog ratings (`below-3` and `depends-on-surface` are reported, disabled states are exempt).
- A disabled color is a visible step from its default (OKLab distance times 100: at least 12 in dark, 5 in light).

The report also lists guidance groups (status and open questions) and gaps, from `dist/catalog.json`, so build first.

If the naming vocabulary changes, update `PRIMITIVE_COLUMNS` or `SEMANTIC_COLUMNS` in `monitoring.mjs` and the segments table in the themes README. The pure helpers of the monitor are tested in `monitoring.test.mjs`.

## Adding a token

1. Check the catalog and guidance first: a token may exist, or the need may already be a recorded gap.
2. Name it by role, not by value or component. Reuse existing pattern, variant, target and state words.
3. Add it to `semantic.light.json` and `semantic.dark.json` (DTCG, with `$type`, `$value`, and `$description` when the meaning is not obvious). Reference a primitive; add a primitive only when no ramp step fits.
4. Choose values that meet the contrast the guidance requires in both themes: text 4.5:1, borders 3:1. Probe candidates with `parseColor` and `contrastRatio` from `catalog.mjs` rather than by eye.
5. Add the token to a group in `guidance/token-groups.json` (or add a group): `summary`, `use`, `avoid`, `pairing`, `openQuestions`, and `changes` when it answers a reported need. Keep `status` as `draft` until the design owner confirms.
6. If the monitor does not know a new word, add it to `monitoring.mjs` and the README table.
7. Run `npm run build`, `npm test` and `npm run monitoring:themes`, then `npm run check:docs`.

## Fixing a wrong value

Change the primitive reference in both theme files where needed, add a line to the group's `changes` explaining why, rebuild, and check the catalog ratings before and after.

## Recording a missing token (gap)

When an app or component needs a token that does not exist, do not invent one. Add or extend an entry under `gaps` in `guidance/token-groups.json` with a `reportedBy` item: `app`, `component`, `need` and `stopgap`. A gap becomes a token only after the design owner decides; then add the tokens, remove the gap, and note the origin in the new group's `changes`.

## Token structure best practices

| Do                                                 | Do not                                |
| -------------------------------------------------- | ------------------------------------- |
| Group by semantic meaning                          | Use component names in token paths    |
| Reference lower tiers                              | Hardcode values in semantic tokens    |
| Name by intent (primary, error, muted)             | Name by color (purple, red, blue)     |
| Include state variations (hover, active, disabled) | One token per concept                 |
| Document non-obvious tokens with `$description`    | Leave non-obvious tokens undocumented |
| Test light and dark together                       | Only test one theme                   |

## References

- [Themes README](../../../packages/themes/README.md)
- [AI guide for using the tokens](../../../packages/themes/guidance/AI-GUIDE.md)
- [consumer-token-usage](../consumer-token-usage/SKILL.md) - build components on the tokens
- [token-optimization](../token-optimization/SKILL.md) - efficient exploration with an LLM
- [Design Token Community Group](https://tr.designtokens.org/)
- [Style Dictionary v5 documentation](https://styledictionary.com/)
- [build.mjs](../../../packages/themes/build.mjs) and [catalog.mjs](../../../packages/themes/catalog.mjs)
