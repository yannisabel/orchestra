import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'

// Colors come from the feedback tokens (error, success, warning, info). Always
// pair an alert with an icon and a title: color alone must not carry the meaning.
const alertVariants = cva(
  'group/alert relative grid w-full gap-0.5 rounded-control border px-control-x py-control-y text-left text-sm has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-control-gap *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*=size-])]:size-icon-medium',
  {
    variants: {
      variant: {
        info: 'border-info-border bg-info text-info-fg',
        success: 'border-success-border bg-success text-success-fg',
        warning: 'border-warning-border bg-warning text-warning-fg',
        error: 'border-error-border bg-error text-error-fg',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  },
)

function Alert({
  className,
  variant = 'info',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3',
        className,
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'text-sm [&_a]:underline [&_a]:underline-offset-3',
        className,
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
