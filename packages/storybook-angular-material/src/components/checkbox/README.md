# Checkbox

The Angular Material `mat-checkbox`, colored with the toggle tokens (`color.action.toggle`).

## Tokens used

| Unchecked box edge | `unselected-icon-color`, `-hover-`, `disabled-unselected-` | `color.action.toggle.off.border` default, hover, disabled |
| Checked box fill | `selected-icon-color`, `-hover-`, `-pressed-`, `disabled-selected-` | `color.action.toggle.on.container` |
| Checkmark | `selected-checkmark-color`, `disabled-selected-checkmark-color` | `color.action.toggle.on.content` |
| Label | `label-text-color`, `disabled-label-color` | `color.global.page.content` default and muted |
| Focus indicator | Browser outline (no focus token) | none |

## States

Unchecked, checked, indeterminate, hover, keyboard focus (browser outline), pressed and disabled.

## Accessibility

- A visible label is the accessible name. For a group, wrap the checkboxes in a `fieldset` with a `legend`.
- The checked state is shown by the checkmark and not only by the fill color.
- The state-layer halo is turned off (opacity 0) because Orchestra defines the state colors on the box itself.

## Gaps

- **Box size and radius**: no selection-control geometry tokens, so the Material 18px box and radius stay.
- **Focus**: Material's focus ring is hidden (`--mat-focus-indicator-display: none`) and the browser outline shows instead. Orchestra has no focus tokens.
- **Indeterminate** has no tokens of its own: it reuses the checked colors.

## Usage

```html
<mat-checkbox>Accept the terms and conditions</mat-checkbox>
```
