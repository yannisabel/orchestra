import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Input } from '@/components/ui/input'

const meta = {
  title: 'Components/Input',
  component: Input,
  args: { placeholder: 'Email address', type: 'email' },
  argTypes: {
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

const label = 'mb-2 block text-sm font-medium text-page-fg'

export const Default: Story = {
  args: { 'aria-label': 'Email address' },
}

export const WithLabel: Story = {
  render: (args) => (
    <div>
      <label htmlFor="email" className={label}>
        Email
      </label>
      <Input id="email" {...args} />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'name@example.com',
    'aria-label': 'Email address',
  },
}

export const ReadOnly: Story = {
  args: {
    readOnly: true,
    defaultValue: 'name@example.com',
    'aria-label': 'Email address',
  },
}

/** An invalid field pairs the error border with a message, never color alone. */
export const Invalid: Story = {
  render: (args) => (
    <div>
      <label htmlFor="email-invalid" className={label}>
        Email
      </label>
      <Input
        id="email-invalid"
        aria-invalid="true"
        aria-describedby="email-error"
        defaultValue="name@"
        {...args}
      />
      <p id="email-error" className="mt-2 text-sm text-error-fg">
        Enter a valid email address.
      </p>
    </div>
  ),
}
