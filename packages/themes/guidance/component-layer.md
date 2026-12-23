# Component layer

Orchestra ships semantic tokens only. A component layer, where tokens are named after a component, belongs to the consumer project. This page is the convention for building one in any stack.

## What a component token is

A component token is a **decision**: for one setting of a component, one semantic token is chosen out of a range that makes sense for that setting. The size of a button is the typical case. The semantic level offers a scale (small, medium, large) and the component decides which step it uses: `button.container.height` is one of `size.action.common.container.small`, `.medium` or `.large`.

Without a range there is no decision. If the only candidate for a setting is one semantic token, a component token would carry the same value under a new name:

```text
--acme-button-primary-container-radius  ->  --orchestra-radius-action-primary-container
```

Only the component name differs, so it adds an indirection and nothing else. The semantic token is used directly. This holds for colors too: they are chosen by role and state in the semantic tokens (`color.action.primary.container.hover`), not per component.

## When to create a component token

A component token is created only when both are true:

- The semantic level offers **at least two tokens that make sense** for the setting (a range), such as spacing steps for padding or size steps for height or icon size.
- The component has to **choose** among them, and that choice is changeable in one place.

Otherwise the semantic tokens are used directly.

## Rules

- A component token must alias one semantic token out of its range. Never alias a primitive, a token outside the range, or write a raw value; a raw value stops following the themes and breaks the guidance. This applies to sizes and spacing as well as colors.
- Name it `<component>[.<variant>].<part>.<property>`, for example `button.primary.container.padding-inline` or `button.container.height`. A decision shared by every variant, such as the height, has no variant segment.
- Do not widen what a semantic group allows. Its `avoid` and `pairing` guidance still applies to the component, and a component token does not make a low-contrast pair acceptable.
- If no semantic token provides a needed value, the gap is reported instead of inventing a value. See `gaps` in the catalog.
- Components own their behavior. Tokens do not provide semantics, keyboard support, labels or focus management.

## The ranges are in the themes package

The ranges are read from the catalog, not searched for manually. The catalog carries component patterns (`componentPatterns`, from `guidance/component-patterns.json`): for each kind of component, the decisions worth a component token, the range of semantic tokens each one can take, the default, which semantic tokens to use directly, and which gaps apply.

| Pattern    | Kinds of component                  | Decisions (component tokens)                                                  |
| ---------- | ----------------------------------- | ----------------------------------------------------------------------------- |
| `action`   | button, icon button, toolbar action | Padding inline and block, height and icon size: each a choice among the steps |
| `select`   | select, combobox, dropdown          | None: use the field, raised surface and tertiary action tokens directly       |
| `field`    | input, text area, search            | None: use `color.edition.field` directly                                      |
| `toggle`   | checkbox, radio, switch             | None: use `color.action.toggle` directly                                      |
| `surface`  | None (inert region)                 | None: use `color.global.raised` directly                                      |
| `popover`  | popup, dialog, tooltip              | None: use `color.global.raised` directly                                      |
| `feedback` | alert, banner, inline message       | None: use `color.feedback.<variant>` directly                                 |

Only `action` has ranges today, because the semantic level only has scales for actions. A pattern gets decisions when the semantic tokens offer a range for it. The patterns are `draft`, like the token guidance, and each lists its open questions. Change a rule in the themes package, not in the consumer project.

## Generating a starting point

`@orchestra-design-system/design-tokens-cli` (a separate package) reads the patterns and writes the component tokens for the chosen pattern. See its [README](https://github.com/yannisabel/orchestra/blob/main/packages/design-tokens-cli/README.md) for every option, output examples and error messages.

```bash
npm install --save-dev @orchestra-design-system/design-tokens-cli
npx design-tokens-cli --list
npx design-tokens-cli --pattern action --explain
npx design-tokens-cli --pattern action --name button --choose container.height=large
```

- `--pattern` is the kind of component and `--name` is the component's name. `--explain` shows the decisions and their ranges. Generating asks each decision in the terminal (a number, an option or a semantic token name, or Enter for the default); `--choose` sets them in scripts; `--variant` limits the variants.
- The tool rejects a semantic token outside the range, and it prints the semantic tokens to use directly and the gaps for the pattern.
- Unused tokens are deleted so each remaining token has a reason to exist.
- Every generated value is an alias, so it follows the active theme without changes.
- The stack is chosen with `--format`; see the adapter, for example [`adapters/web-css.md`](./adapters/web-css.md).

## Example: Angular Material

`storybook-angular-material` (`src/styles/orchestra-material.css`) is a working example of this layer for one library. Its `--mat-<component>-*` values each alias one semantic token, because Material needs one variable per part, so there is no range to choose from. Read it as the library's required mapping, not as a pattern to copy for every setting. Orchestra does not ship it as a token tier.

## Checking the result

- Every component token resolves to a semantic token that exists in the catalog, and sits in the range of its decision.
- No raw values and no primitives, and no token that only renames a semantic token.
- Colors come from the semantic tokens the tool listed, and their contrast pairs are not `below-3` or `depends-on-surface` in the catalog, or they are verified on the rendered component.
- Light and dark themes both render correctly.
