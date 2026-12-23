# Select

The shadcn `Select` (Radix), restyled on Orchestra tokens: the trigger is an editable field, the popup is a raised surface and the options are tertiary actions.

## Tokens used

| Part                     | Utilities                                                                                        | Orchestra tokens                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Trigger fill, text, edge | `bg-field`, `text-field-fg`, `border-field-border`, states `-hover` `-active` (open) `-disabled` | `color.edition.field`                                             |
| Placeholder              | `data-placeholder:text-field-fg-muted`                                                           | `color.edition.field.content.muted`                               |
| Invalid                  | `aria-invalid:border-error-border`                                                               | `color.feedback.error`                                            |
| Popup                    | `bg-raised`, `border-raised-border`, `shadow-popover-depth-3`                                    | `color.global.raised.container` and `.border`, `popover.depth-3`  |
| Option text and fill     | `text-tertiary-fg`, `bg-tertiary-hover`, `-active`, `-disabled`                                  | `color.action.tertiary`                                           |
| Group label, separator   | `text-raised-fg-muted`, `bg-raised-border`                                                       | `color.global.raised.content.muted`, `.border`                    |
| Height, padding, radius  | `h-size-medium` or `h-size-small`, `px-control-x`, `rounded-control`                             | `size.action.common.container`, `spacing.action`, `radius.action` |

## States

Trigger: default, hover, open, disabled and invalid. Options: default, hover, highlighted (keyboard), pressed and disabled. Keyboard focus uses the browser outline.

## Behavior

Radix provides the keyboard operation: Enter or Space opens, arrow keys move, Enter selects, Escape closes and focus returns to the trigger. While the popup is open, Radix hides the rest of the page from assistive technology (`aria-hidden`), which accessibility scanners report as findings on the open popup.

## Gaps

- **Text size** (`text-sm`) is a Tailwind value: no typography tokens.
- **Options** reuse the tertiary action tokens: there are no menu or option tokens.

## Usage

```tsx
<label htmlFor="fruit">Fruit</label>
<Select>
  <SelectTrigger id="fruit"><SelectValue placeholder="Select a fruit" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
  </SelectContent>
</Select>
```
