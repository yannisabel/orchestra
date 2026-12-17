# Button

Angular Material buttons (`matButton="filled" | "tonal" | "outlined" | "text"`) with their `--mat-button-*` tokens set from the Orchestra action tokens.

## Tokens used

| Material variant | Orchestra tokens                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Filled           | `color.action.primary` (container and content: default, hover, active, disabled), `radius.action.primary`, `spacing.action.primary` |
| Tonal            | `color.action.secondary`, `radius.action.secondary`, `spacing.action.secondary`                                                     |
| Outlined         | `color.action.tertiary` text and states, `color.global.page.border.default` outline                                                 |
| Text             | `color.action.tertiary`                                                                                                             |
| Height           | `size.action.common.container.medium`                                                                                               |
| Icon size        | `size.action.common.content.medium`                                                                                                 |
| Icon gap         | `spacing.action.<variant>.content` (primary for filled, secondary for tonal, tertiary for outlined and text)                        |
| Focus indicator  | Browser outline (no focus token)                                                                                                    |

## Icon

Place the icon as a `mat-icon` before the label, as a direct child of the button. Material sizes it, spaces it from the label and centers it on the text. A raw `<svg>` inside the button is not laid out as an icon, so it sits on the text baseline and looks misaligned.

```html
<button matButton="filled">
  <mat-icon svgIcon="orchestra-plus" aria-hidden="true"></mat-icon>
  New item
</button>
```

The adapter sets the icon size and gap from the tokens above, and removes Material's icon offset, because the Orchestra padding is the same on both sides.

## States

Default, hover, keyboard focus (browser outline), pressed and disabled.

## How the states map

Material draws hover and pressed as a state layer: one color with a variable opacity. Orchestra defines a color for each state. The adapter sets the opacity to 1 and swaps the state-layer color to the Orchestra container color for the state (`:hover`, `:active`). The label sits above the layer, so content contrast follows the catalog ratings. Focus has no state layer: the browser outline shows.

## Gaps

- **Text size and weight** come from the Material type scale: no typography tokens.
- **Destructive action**: Material has no destructive button and Orchestra has no destructive action tokens (see `color.feedback.error` for text and borders only).
- **Loading state**: not provided by either side.

## Usage

```html
<button matButton="filled">Save changes</button>
<button matButton="tonal">Secondary</button>
<button matButton="outlined">Outlined</button>
<button matButton="text">Text</button>
```
