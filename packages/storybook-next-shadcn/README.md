# Storybook: Next and shadcn/ui

Shows how the Orchestra design tokens drive real components. The components are [shadcn/ui](https://ui.shadcn.com) (Radix, Tailwind v4) on a Next.js Storybook (`@storybook/nextjs-vite`), restyled so every color, spacing, radius and size comes from `@orchestra-design-system/themes`.

The same components exist in [`storybook-angular-material`](../storybook-angular-material/README.md), so the tokens can be compared across libraries.

## Run it

From the repo root, build the tokens first (the Storybook imports the generated theme CSS):

```bash
npm install
npm run build
npm run storybook --workspace=@orchestra-design-system/storybook-next-shadcn
```

Build a static site with `npm run build-storybook --workspace=@orchestra-design-system/storybook-next-shadcn`. Use the **Theme** toolbar to switch between System, Light and Dark.

## How the tokens reach the components

```text
@orchestra-design-system/themes (light.css, dark.css)
        |   --orchestra-* custom properties, one set per theme
        v
src/styles/orchestra-theme.css      Tailwind adapter: @theme inline maps tokens to utilities
        |   bg-field, text-field-fg-muted, border-field-border, ...
        v
src/components/ui/*.tsx             shadcn components using those utilities
```

- The adapter names a fill `<group>`, its text `<group>-fg` and its edge `<group>-border`, with state suffixes `-hover`, `-active`, `-disabled`, `-readonly` and `-fg-muted` for muted text.
- Components use semantic tokens directly. There is no component-level token layer: no component needed a setting that differs from its semantic token.
- Switching the theme sets `orchestra-theme--light` or `orchestra-theme--dark` on `<html>`. Nothing else changes.

## Components

| Component | Token groups                                                                | README                                      |
| --------- | --------------------------------------------------------------------------- | ------------------------------------------- |
| Button    | `color.action` primary, secondary, tertiary, inline; `color.feedback.error` | [README](src/components/button/README.md)   |
| Input     | `color.edition.field`, `color.feedback.error`                               | [README](src/components/input/README.md)    |
| Select    | `color.edition.field`, `color.global.raised`, `color.action.tertiary`       | [README](src/components/select/README.md)   |
| Checkbox  | `color.action.toggle`                                                       | [README](src/components/checkbox/README.md) |
| Alert     | `color.feedback` info, success, warning, error                              | [README](src/components/alert/README.md)    |
| Card      | `color.global.raised`                                                       | [README](src/components/card/README.md)     |

## Gaps

Local values, not tokens (see `gaps` in the token catalog): popup and card shadow (`orchestra-theme.css`), text size (Tailwind `text-sm`), and the checkbox radius. Each component README lists the gaps it hit.
