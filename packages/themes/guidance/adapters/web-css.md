# Adapter: web CSS

How the stack-agnostic token rules map to CSS custom properties. Other stacks need their own adapter; this one defines nothing about token selection.

## Name mapping

A token path becomes a custom property by prefixing `--orchestra-`, joining segments with `-`, and dropping the `alias` and `component` segments. The catalog lists the exact name in `platforms.css.variable`; use it rather than building names by hand.

| Token path                               | CSS custom property                                  |
| ---------------------------------------- | ---------------------------------------------------- |
| `color.action.primary.container.default` | `--orchestra-color-action-primary-container-default` |
| `radius.action.primary.container`        | `--orchestra-radius-action-primary-container`        |
| `spacing.action.primary.large`           | `--orchestra-spacing-action-primary-large`           |

Primitive tokens are not exported to CSS and have no custom property.

## Loading themes

```css
@import '@orchestra-design-system/themes/light.css';
@import '@orchestra-design-system/themes/dark.css';
```

- Light is the default and applies to `:root`, `:host` and `.orchestra-theme--light`.
- Dark applies to `:host` and `.orchestra-theme--dark`. Add the class to any ancestor to switch the subtree.
- Each file sets `color-scheme` for its theme.

Dark applies to `:host` and a class, but not to `:root`. For a dark page, put `orchestra-theme--dark` on `<html>` or `<body>`.

## Usage

```css
.action {
  background-color: var(--orchestra-color-action-primary-container-default);
  color: var(--orchestra-color-action-primary-content-default);
  border-radius: var(--orchestra-radius-action-primary-container);
}

.action:hover {
  background-color: var(--orchestra-color-action-primary-container-hover);
  color: var(--orchestra-color-action-primary-content-hover);
}
```

- Set the container and content for a state together, from the same variant.
- A fallback value in `var()` is optional resilience only. It does not replace defining the token.
- Dimension values are in `rem`. Do not convert them to pixels.
- Component CSS in this repo is checked by `npm run check:design-tokens` for raw colors and dimensions. That check is a heuristic for this repo and does not validate consumer code.

## Component layer in CSS

`npx design-tokens-cli --pattern action --name button --variant primary --format css --prefix acme` writes custom properties in the project namespace for the decisions of the pattern, each aliasing the semantic token chosen in its range (the pattern gives a default):

```css
:root,
:host,
.orchestra-theme--light,
.orchestra-theme--dark {
  --acme-button-primary-container-padding-inline: var(
    --orchestra-spacing-action-primary-large
  );
  --acme-button-container-height: var(
    --orchestra-size-action-common-container-medium
  );
  /* ... */
}
```

Components are styled with `var(--acme-button-primary-container-padding-inline)`, and everything that is not a decision (colors, radius, border width) is read from the semantic tokens the generator lists, for example `--orchestra-color-action-primary-container-default` and `--orchestra-radius-action-primary-container`. The alias resolves at use time, so it follows the active theme. `--format dtcg` is used instead when the project builds tokens with Style Dictionary or another DTCG tool; the aliases then use Orchestra semantic token paths such as `{size.action.common.container.medium}` and require the Orchestra semantic token files as a source (shipped in the package at `tokens/primitive.json` and `tokens/semantic.light.json` or `semantic.dark.json`). The convention for what to keep and how to name it is in [`../component-layer.md`](../component-layer.md).
