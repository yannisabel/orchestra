# Alert

A custom `orchestra-alert` standalone component. Angular Material has no alert, so this one is built directly on the feedback tokens (`color.feedback`).

## Tokens used

| Variant                    | CSS custom properties used                                                             | Orchestra tokens         |
| -------------------------- | -------------------------------------------------------------------------------------- | ------------------------ |
| `info`                     | `--orchestra-color-feedback-info-{container,content,border}-default`                   | `color.feedback.info`    |
| `success`                  | `--orchestra-color-feedback-success-{container,content,border}-default`                | `color.feedback.success` |
| `warning`                  | `--orchestra-color-feedback-warning-{container,content,border}-default`                | `color.feedback.warning` |
| `error`                    | `--orchestra-color-feedback-error-{container,content,border}-default`                  | `color.feedback.error`   |
| Padding, radius, icon size | `spacing.action.primary`, `radius.action.primary`, `size.action.common.content.medium` |                          |

Content on container is rated for each role in the catalog.

## Behavior

Error and warning alerts use `role="alert"` (announced immediately). Info and success use `role="status"` (polite).

## Accessibility

Color is not the only cue: every alert has an icon and a heading, and the icon is decorative (`aria-hidden`). Icons are inline SVG, so no icon font is loaded.

## Gaps

- Feedback tokens have only a default state: a dismissible alert has no hover or active styling.
- **Text size** comes from the Material type scale: no typography tokens.

## Usage

```html
<orchestra-alert variant="error" heading="Something went wrong">
  Your changes could not be saved.
</orchestra-alert>
```
