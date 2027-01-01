# Card

The shadcn `Card`, restyled on the Orchestra raised surface (`color.global.raised`).

## Tokens used

| Part                | Utilities                                             | Orchestra tokens                                            |
| ------------------- | ----------------------------------------------------- | ----------------------------------------------------------- |
| Surface, text, edge | `bg-raised`, `text-raised-fg`, `border-raised-border` | `color.global.raised.container`, `.content`, `.border`      |
| Description         | `text-raised-fg-muted`                                | `color.global.raised.content.muted`                         |
| Footer divider      | `border-raised-border`                                | `color.global.raised.border`                                |
| Radius, spacing     | `rounded-control`, `p-control-x`                      | `radius.action.primary.container`, `spacing.action.primary` |
| Elevation           | `shadow-popover-depth-2`                              | `popover.depth-2`                                           |

## Behavior

A card is a plain container. It carries no role. Give interactive content inside it its own accessible names.

## Gaps

- **Elevation** uses `popover.depth-2` (raised cards). In the dark theme a shadow is hard to see, so the border carries the separation.
- **Card spacing and radius** borrow the action tokens: there are no container or card geometry tokens.
- **Text size** (`text-sm`, `text-base`) are Tailwind values: no typography tokens.

## Usage

```tsx
<Card>
  <CardHeader>
    <CardTitle>Design tokens</CardTitle>
    <CardDescription>Roles and states, in light and dark.</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
</Card>
```
