'use client'

import * as React from 'react'
import { cn } from 'cn'
import { Checkbox as CheckboxPrimitive } from 'radix-ui'
import { CheckIcon, MinusIcon } from 'lucide-react'

// Colors come from the action.toggle tokens (off and on). The box size and
// radius have no tokens yet (gap: selection-control-geometry).
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'peer relative flex size-icon-medium shrink-0 items-center justify-center rounded-[0.25rem] border-2 border-toggle-off-border bg-toggle-off transition-colors motion-reduce:transition-none after:absolute after:-inset-2 hover:border-toggle-off-border-hover hover:bg-toggle-off-hover active:border-toggle-off-border-active active:bg-toggle-off-active disabled:cursor-not-allowed disabled:border-toggle-off-border-disabled disabled:bg-toggle-off-disabled data-[state=checked]:border-toggle-on-border data-[state=checked]:bg-toggle-on data-[state=checked]:text-toggle-on-fg data-[state=checked]:hover:border-toggle-on-border-hover data-[state=checked]:hover:bg-toggle-on-hover data-[state=checked]:hover:text-toggle-on-fg-hover data-[state=checked]:active:border-toggle-on-border-active data-[state=checked]:active:bg-toggle-on-active data-[state=checked]:disabled:border-toggle-on-border-disabled data-[state=checked]:disabled:bg-toggle-on-disabled data-[state=checked]:disabled:text-toggle-on-fg-disabled data-[state=indeterminate]:border-toggle-on-border data-[state=indeterminate]:bg-toggle-on data-[state=indeterminate]:text-toggle-on-fg',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        {props.checked === 'indeterminate' ? <MinusIcon /> : <CheckIcon />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
