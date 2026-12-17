# Input

The Angular Material outlined form field with a `matInput`. The field is an editable element, so it uses the `color.edition.field` group.

## Tokens used

| Part                     | Material tokens (`--mat-form-field-outlined-*`)                                                                             | Orchestra tokens                                               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Fill, by state           | `background-color` rule on `.mdc-text-field--outlined`                                                                      | `color.edition.field.container` default, hover, disabled       |
| Edge, by state           | `outline-color`, `hover-`, `disabled-`                                                                                      | `color.edition.field.border`                                   |
| Text, placeholder, label | `input-text-color`, `input-text-placeholder-color`, `label-text-color`                                                      | `color.edition.field.content` default, muted, disabled         |
| Invalid                  | `error-outline-color`, `error-label-text-color`, `--mat-form-field-error-text-color`                                        | `color.feedback.error` border and content                      |
| Height, radius           | `--mat-form-field-container-height`, `container-shape`                                                                      | `size.action.common.container.medium`, `radius.action.primary` |
| Focus label and outline  | `outlined-focus-label-text-color`, `outlined-focus-outline-color`, `focus-select-arrow-color`, `select-focused-arrow-color` | `color.edition.field.content` active and `border` active       |
| Focus indicator          | Browser outline (no focus token)                                                                                            | none                                                           |

## States

Default, hover, focus (browser outline), disabled, read-only and invalid.

## Accessibility

- The `mat-label` is the accessible name: keep it visible, the placeholder is only a hint.
- An invalid field shows the error border and a `mat-error` message. Color alone never carries the error.

## Gaps

- **Fill**: Material's outlined field has no fill token, so the adapter sets `background-color` on `.mdc-text-field--outlined`. This selector depends on Material internals.
- **Focus**: the focus ring has no token, so the browser outline shows keyboard focus. The label and outline turn to the field's active tokens (`edition.field.content.active`, `border.active`), so Material's primary color does not reach them.
- **Label and helper text** geometry: no form-field tokens.
- **Text size** comes from the Material type scale: no typography tokens.

## Usage

```html
<mat-form-field appearance="outline">
  <mat-label>Email</mat-label>
  <input matInput type="email" placeholder="name@example.com" />
  <mat-error>Enter a valid email address.</mat-error>
</mat-form-field>
```
