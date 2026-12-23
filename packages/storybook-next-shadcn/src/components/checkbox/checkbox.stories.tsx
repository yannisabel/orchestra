import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Checkbox } from '@/components/ui/checkbox'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  argTypes: {
    checked: { control: 'select', options: [true, false, 'indeterminate'] },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

function Labelled({
  id,
  children,
  ...props
}: React.ComponentProps<typeof Checkbox> & { id: string; children: string }) {
  return (
    <div className="flex items-center gap-3">
      <Checkbox id={id} {...props} />
      <label htmlFor={id} className="text-sm text-page-fg">
        {children}
      </label>
    </div>
  )
}

export const Default: Story = {
  render: (args) => (
    <Labelled id="terms" {...args}>
      Accept the terms and conditions
    </Labelled>
  ),
}

export const Checked: Story = {
  args: { defaultChecked: true },
  render: (args) => (
    <Labelled id="newsletter" {...args}>
      Subscribe to the newsletter
    </Labelled>
  ),
}

export const Indeterminate: Story = {
  args: { checked: 'indeterminate' },
  render: (args) => (
    <Labelled id="all" {...args}>
      Select all
    </Labelled>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Labelled id="disabled-off" disabled>
        Disabled, unchecked
      </Labelled>
      <Labelled id="disabled-on" disabled defaultChecked>
        Disabled, checked
      </Labelled>
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-sm font-medium text-page-fg">
        Notifications
      </legend>
      <Labelled id="n-email" defaultChecked>
        Email
      </Labelled>
      <Labelled id="n-sms">SMS</Labelled>
      <Labelled id="n-push" defaultChecked>
        Push
      </Labelled>
    </fieldset>
  ),
}
