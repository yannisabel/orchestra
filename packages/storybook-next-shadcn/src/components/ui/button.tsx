import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'

// Colors, spacing, radius and sizes come from Orchestra tokens through the
// Tailwind adapter in src/styles/orchestra-theme.css. Text size is a gap.
const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-control-gap rounded-control px-control-x text-sm font-medium whitespace-nowrap transition-colors select-none motion-reduce:transition-none disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-icon-medium',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-fg hover:bg-primary-hover hover:text-primary-fg-hover active:bg-primary-active active:text-primary-fg-active disabled:bg-primary-disabled disabled:text-primary-fg-disabled',
        secondary:
          'bg-secondary text-secondary-fg hover:bg-secondary-hover hover:text-secondary-fg-hover active:bg-secondary-active active:text-secondary-fg-active disabled:bg-secondary-disabled disabled:text-secondary-fg-disabled',
        outline:
          'border border-page-border text-tertiary-fg hover:bg-tertiary-hover hover:text-tertiary-fg-hover active:bg-tertiary-active active:text-tertiary-fg-active disabled:text-tertiary-fg-disabled',
        ghost:
          'text-tertiary-fg hover:bg-tertiary-hover hover:text-tertiary-fg-hover active:bg-tertiary-active active:text-tertiary-fg-active disabled:text-tertiary-fg-disabled',
        destructive: 'border border-error-border bg-error text-error-fg',
        link: 'px-0 text-inline-fg underline underline-offset-4 hover:text-inline-fg-hover active:text-inline-fg-active',
      },
      size: {
        sm: 'h-size-small',
        default: 'h-size-medium',
        lg: 'h-size-large',
        'icon-sm': 'size-size-small px-0',
        icon: 'size-size-medium px-0',
        'icon-lg': 'size-size-large px-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
