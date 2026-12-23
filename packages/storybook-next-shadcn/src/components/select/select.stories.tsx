import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const fruits = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']

const meta = {
  title: 'Components/Select',
  component: Select,
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

const label = 'mb-2 block text-sm font-medium text-page-fg'

export const Default: Story = {
  render: () => (
    <div>
      <label htmlFor="fruit" className={label}>
        Fruit
      </label>
      <Select>
        <SelectTrigger id="fruit" className="w-56">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          {fruits.map((fruit) => (
            <SelectItem key={fruit} value={fruit.toLowerCase()}>
              {fruit}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
}

export const Grouped: Story = {
  render: () => (
    <div>
      <label htmlFor="fruit-grouped" className={label}>
        Fruit
      </label>
      <Select>
        <SelectTrigger id="fruit-grouped" className="w-56">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            {fruits.map((fruit) => (
              <SelectItem key={fruit} value={fruit.toLowerCase()}>
                {fruit}
              </SelectItem>
            ))}
            <SelectSeparator />
            <SelectItem value="none" disabled>
              None (disabled)
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const Small: Story = {
  render: () => (
    <Select defaultValue="banana">
      <SelectTrigger size="sm" className="w-56" aria-label="Fruit">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {fruits.map((fruit) => (
          <SelectItem key={fruit} value={fruit.toLowerCase()}>
            {fruit}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Select disabled defaultValue="apple">
      <SelectTrigger className="w-56" aria-label="Fruit">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const Invalid: Story = {
  render: () => (
    <div>
      <label htmlFor="fruit-invalid" className={label}>
        Fruit
      </label>
      <Select>
        <SelectTrigger
          id="fruit-invalid"
          className="w-56"
          aria-invalid="true"
          aria-describedby="fruit-error"
        >
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          {fruits.map((fruit) => (
            <SelectItem key={fruit} value={fruit.toLowerCase()}>
              {fruit}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p id="fruit-error" className="mt-2 text-sm text-error-fg">
        Please select a fruit.
      </p>
    </div>
  ),
}
