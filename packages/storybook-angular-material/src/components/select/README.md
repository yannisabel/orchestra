# Select

The Angular Material `mat-select` in an outlined form field. The trigger is an editable field, the panel is a raised surface and the options are tertiary actions.

## Tokens used

| Part                     | Material tokens                                        | Orchestra tokens                                                           |
| ------------------------ | ------------------------------------------------------ | -------------------------------------------------------------------------- |
| Trigger fill, text, edge | same as the Input component                            | `color.edition.field`                                                      |
| Arrow                    | `--mat-select-*-arrow-color`                           | `color.edition.field.content` default, disabled; error border when invalid |
| Placeholder              | `--mat-select-placeholder-text-color`                  | `color.edition.field.content.muted`                                        |
| Panel                    | `--mat-select-panel-background-color`, border, shadow  | `color.global.raised.container` and `.border`, `popover.depth-3`           |
| Option text and fill     | `--mat-option-*-state-layer-color`, `label-text-color` | `color.action.tertiary` default, hover, active, disabled                   |
| Radius                   | panel `border-radius`                                  | `radius.action.tertiary.container`                                         |

## States

Trigger: default, hover, open, disabled and invalid. Options: default, hover, selected and disabled. Keyboard focus uses the browser outline.

## Behavior

The CDK listbox provides keyboard operation: arrows move, Enter selects, Escape closes and focus returns to the trigger. The panel renders in an overlay outside the component, which is why its tokens are set on `.mat-mdc-select-panel` and not on the form field.

## Gaps

- **Panel shadow** uses `popover.depth-3`.
- **Options** reuse the tertiary action tokens: no menu or option tokens.
- **Text size** comes from the Material type scale: no typography tokens.
- Same field gaps as the Input component.

## Usage

```html
<mat-form-field appearance="outline">
  <mat-label>Fruit</mat-label>
  <mat-select>
    <mat-option value="apple">Apple</mat-option>
  </mat-select>
</mat-form-field>
```
