# Card

The Angular Material outlined `mat-card`, on the raised surface (`color.global.raised`).

## Tokens used

| Part      | Material tokens (`--mat-card-*`)                       | Orchestra tokens                        |
| --------- | ------------------------------------------------------ | --------------------------------------- |
| Fill      | `outlined-container-color`, `elevated-container-color` | `color.global.raised.container.default` |
| Edge      | `outlined-outline-color`                               | `color.global.raised.border.default`    |
| Text      | `color` on `.mat-mdc-card`                             | `color.global.raised.content.default`   |
| Subtitle  | `subtitle-text-color`                                  | `color.global.raised.content.muted`     |
| Radius    | `outlined-container-shape`                             | `radius.action.primary.container`       |
| Elevation | `elevated-container-elevation` (raised appearance)     | `popover.depth-2`                       |

Text on the raised surface is rated in the catalog (`contrastOnSurface`), so any content inside the card can use `color.global.raised.content`.

## Accessibility

- In dark theme the raised fill is only about 1.1:1 against the page, so the border carries the edge. Prefer `appearance="outlined"`.
- A card is not interactive by itself. Make the whole card a link or button only when it has one clear action.

## Gaps

- **Elevation**: the default raised appearance uses `popover.depth-2`. Prefer `appearance="outlined"` in dark theme, where the shadow is hard to see.
- **Card spacing and radius**: no layout tokens, so the radius reuses `radius.action.primary` and padding stays Material's.

## Usage

```html
<mat-card appearance="outlined">
  <mat-card-header>
    <mat-card-title>Design tokens</mat-card-title>
  </mat-card-header>
  <mat-card-content>Content on the raised surface.</mat-card-content>
</mat-card>
```
