# Alert

The shadcn `Alert`, extended with four status variants on the Orchestra feedback tokens (`color.feedback`).

## Tokens used

| Variant                    | Utilities                                                | Orchestra tokens                                                |
| -------------------------- | -------------------------------------------------------- | --------------------------------------------------------------- |
| `info`                     | `bg-info`, `text-info-fg`, `border-info-border`          | `color.feedback.info` (container, content, border)              |
| `success`                  | `bg-success`, `text-success-fg`, `border-success-border` | `color.feedback.success`                                        |
| `warning`                  | `bg-warning`, `text-warning-fg`, `border-warning-border` | `color.feedback.warning`                                        |
| `error`                    | `bg-error`, `text-error-fg`, `border-error-border`       | `color.feedback.error`                                          |
| Radius, padding, icon size | `rounded-control`, `px-control-x`, `size-icon-medium`    | `radius.action`, `spacing.action`, `size.action.common.content` |

Content on container is rated for each role in the catalog.

## Behavior

Error and warning alerts use `role="alert"`, which announces immediately. Info and success use `role="status"`, a polite announcement.

## Accessibility

Color must not be the only cue. Every alert has an icon and a title, and the icon is decorative (`aria-hidden`).

## Gaps

- Feedback tokens have only a default state: there is no hover, active or disabled variant, so a dismissible alert has no state styling.
- **Text size** (`text-sm`) is a Tailwind value: no typography tokens.

## Usage

```tsx
<Alert variant="error">
  <XCircleIcon aria-hidden />
  <AlertTitle>Something went wrong</AlertTitle>
  <AlertDescription>Your changes could not be saved.</AlertDescription>
</Alert>
```
