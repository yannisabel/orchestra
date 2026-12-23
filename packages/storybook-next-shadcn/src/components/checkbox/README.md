# Checkbox

The shadcn `Checkbox` (Radix), restyled on the Orchestra selection control tokens (`color.action.toggle`, off and on).

## Tokens used

| Part                     | Utilities                                                                          | Orchestra tokens                                             |
| ------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Unchecked fill, edge     | `bg-toggle-off`, `border-toggle-off-border`, states `-hover` `-active` `-disabled` | `color.action.toggle.off.container` and `.border`            |
| Checked fill, mark, edge | `bg-toggle-on`, `text-toggle-on-fg`, `border-toggle-on-border`, same states        | `color.action.toggle.on.container`, `.content` and `.border` |
| Indeterminate            | the checked tokens                                                                 | `color.action.toggle.on`                                     |
| Box size                 | `size-icon-medium`                                                                 | `size.action.common.content.medium`                          |

## States

Unchecked, checked, indeterminate, hover, pressed and disabled. Keyboard focus uses the browser outline. The click target extends 0.5rem beyond the box.

## Gaps

- **Box radius** (`0.25rem`) is a local value: there are no selection control geometry tokens.
- **Box size** borrows the icon size token.
- In the light theme the checked border (`grey.200`) is faint against a white page: the purple fill carries the edge. This is an open question in the token guidance.

## Usage

```tsx
<div className="flex items-center gap-3">
  <Checkbox id="terms" />
  <label htmlFor="terms">Accept the terms and conditions</label>
</div>
```

Always associate a label with the checkbox, and group related checkboxes in a `fieldset` with a `legend`.
