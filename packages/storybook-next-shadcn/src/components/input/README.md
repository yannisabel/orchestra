# Input

The shadcn `Input`, restyled on the Orchestra editable field tokens (`color.edition.field`).

## Tokens used

| Part                    | Utilities                                                      | Orchestra tokens                                                  |
| ----------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------- |
| Fill                    | `bg-field`, `-hover` `-disabled` `-readonly`                   | `color.edition.field.container`                                   |
| Text                    | `text-field-fg`, `-hover` `-disabled` `-readonly`              | `color.edition.field.content`                                     |
| Placeholder             | `placeholder:text-field-fg-muted`                              | `color.edition.field.content.muted`                               |
| Edge                    | `border-field-border`, `-hover` `-disabled` `-readonly`        | `color.edition.field.border` (the 3:1 boundary of the field)      |
| Invalid                 | `aria-invalid:border-error-border` and `text-error-fg` message | `color.feedback.error`                                            |
| Height, padding, radius | `h-size-medium`, `px-control-x`, `rounded-control`             | `size.action.common.container`, `spacing.action`, `radius.action` |

## States

Default, hover, focus (browser outline), disabled, read-only and invalid. An invalid field pairs the error border with a text message: never use color alone.

## Gaps

- **Text size** (`text-sm`) is a Tailwind value: no typography tokens.
- **Field geometry** (height, padding, radius) borrows from the action tokens: there are no field geometry tokens.

## Usage

```tsx
<label htmlFor="email">Email</label>
<Input id="email" type="email" placeholder="name@example.com" />

<Input aria-invalid="true" aria-describedby="email-error" />
<p id="email-error" className="text-error-fg">Enter a valid email address.</p>
```

Always give the input a visible label or an `aria-label`: the placeholder is not a label.
