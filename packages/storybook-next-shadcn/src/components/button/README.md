# Button

The shadcn `Button`, restyled on Orchestra tokens. Variants map to the action groups, and size, radius, padding and gap come from the action spacing and size tokens.

## Tokens used

| Part                  | Utilities                                                              | Orchestra tokens                                                                            |
| --------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `default` (primary)   | `bg-primary`, `text-primary-fg`, states `-hover` `-active` `-disabled` | `color.action.primary.container` and `.content`                                             |
| `secondary`           | `bg-secondary`, `text-secondary-fg`, same states                       | `color.action.secondary.container` and `.content`                                           |
| `ghost` and `outline` | `text-tertiary-fg`, `bg-tertiary-hover` (active)                       | `color.action.tertiary.container` and `.content`; outline border `color.global.page.border` |
| `link`                | `text-inline-fg`, `-hover` `-active`                                   | `color.action.inline.content`                                                               |
| `destructive`         | `bg-error`, `text-error-fg`, `border-error-border`                     | `color.feedback.error`                                                                      |
| Size                  | `h-size-small` `-medium` `-large`                                      | `size.action.common.container`                                                              |
| Padding, gap, radius  | `px-control-x`, `gap-control-gap`, `rounded-control`                   | `spacing.action.primary`, `radius.action.primary.container`                                 |

Take foreground and background from the same variant and state: each state pair is rated in the catalog.

## States

Default, hover, active (pressed) and disabled use the matching token state. Keyboard focus uses the browser outline. `link` is always underlined, so it never relies on color alone.

## Gaps

- **Destructive** has only a default state: `color.feedback` has no hover or active tokens, so the destructive button does not change on hover.
- **Text size** (`text-sm`) is a Tailwind value: Orchestra has no typography tokens.

## Usage

```tsx
import { Button } from '@/components/ui/button'

<Button>Save changes</Button>
<Button variant="secondary" size="lg">Cancel</Button>
<Button asChild variant="ghost"><Link href="/docs">Docs</Link></Button>
```

Icon-only buttons need an accessible name (`aria-label`).
