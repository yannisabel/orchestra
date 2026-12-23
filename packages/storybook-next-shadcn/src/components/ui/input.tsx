import * as React from 'react'
import { cn } from 'cn'

// Colors, radius, height and padding come from Orchestra tokens through the
// Tailwind adapter in src/styles/orchestra-theme.css. Text size is a gap.
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-size-medium w-full min-w-0 rounded-control border border-field-border bg-field px-control-x text-sm text-field-fg transition-colors placeholder:text-field-fg-muted motion-reduce:transition-none hover:border-field-border-hover hover:bg-field-hover hover:text-field-fg-hover read-only:border-field-border-readonly read-only:bg-field-readonly read-only:text-field-fg-readonly disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-field-border-disabled disabled:bg-field-disabled disabled:text-field-fg-disabled aria-invalid:border-2 aria-invalid:border-error-border',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
