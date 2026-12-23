# Storybook: Angular and Angular Material

Shows how the Orchestra design tokens drive real components. The components are [Angular Material](https://material.angular.dev) (Material 3) on an Angular Storybook (`@storybook/angular`), with every color, spacing, radius and size set from `@orchestra-design-system/themes`. Angular Material has no alert, so the Alert is a small custom component on the feedback tokens.

The same components exist in [`storybook-next-shadcn`](../storybook-next-shadcn/README.md), so the tokens can be compared across libraries. MUI is React-only, which is why this package uses Angular Material.

## Run it

From the repo root, build the tokens first (the Storybook imports the generated theme CSS):

```bash
npm install
npm run build
npm run storybook --workspace=@orchestra-design-system/storybook-angular-material
```

Build a static site with `npm run build-storybook --workspace=@orchestra-design-system/storybook-angular-material`. Use the **Theme** toolbar to switch between System, Light and Dark.

## How the tokens reach the components

```text
@orchestra-design-system/themes (light.css, dark.css)
        |   --orchestra-* custom properties, one set per theme
        v
src/styles/orchestra-material.css    adapter: sets --mat-sys-* and --mat-<component>-*
        |   from Orchestra tokens
        v
Angular Material components          read their own --mat-* tokens
```

- Material 3 components read `--mat-<component>-*` tokens whose default is a `--mat-sys-*` role. The adapter overrides both layers.
- The `--mat-<component>-*` values the adapter sets are component-level tokens, as defined in [component-layer.md](../themes/guidance/component-layer.md): each one aliases a semantic token. Material requires one variable per part, so most are one-to-one aliases with no range to choose from. They are kept here as an example of a component layer for a library, not as tokens that Orchestra ships.
- Material models hover and pressed as a state layer (one color, one opacity). Orchestra has a color per state, so the adapter sets the opacity to 1 and swaps the state-layer color per state. Focus has no token: the browser outline shows.
- Some parts have no Material token (the outlined field fill), so the adapter styles the Material class. Those selectors depend on Material internals and may change between versions.
- Switching the theme sets `orchestra-theme--light` or `orchestra-theme--dark` on `<html>`. Nothing else changes.

## Components

| Component | Token groups                                                          | README                                      |
| --------- | --------------------------------------------------------------------- | ------------------------------------------- |
| Button    | `color.action` primary, secondary, tertiary                           | [README](src/components/button/README.md)   |
| Input     | `color.edition.field`, `color.feedback.error`                         | [README](src/components/input/README.md)    |
| Select    | `color.edition.field`, `color.global.raised`, `color.action.tertiary` | [README](src/components/select/README.md)   |
| Checkbox  | `color.action.toggle`                                                 | [README](src/components/checkbox/README.md) |
| Alert     | `color.feedback` info, success, warning, error (custom component)     | [README](src/components/alert/README.md)    |
| Card      | `color.global.raised`                                                 | [README](src/components/card/README.md)     |

## Gaps

Local values, not tokens (see `gaps` in the token catalog): popup shadow (`orchestra-material.css`), and text size and weight (Material type scale). Each component README lists the gaps it hit.
