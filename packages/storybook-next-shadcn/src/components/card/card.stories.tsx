import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const meta = {
  title: 'Components/Card',
  component: Card,
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Design tokens</CardTitle>
        <CardDescription>Roles and states, in light and dark.</CardDescription>
      </CardHeader>
      <CardContent>
        A card sits on the raised surface, so its text and border follow the
        theme.
      </CardContent>
    </Card>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Subscribe</CardTitle>
        <CardDescription>Get updates when the tokens change.</CardDescription>
      </CardHeader>
      <CardContent>
        <label htmlFor="card-email" className="mb-2 block text-sm font-medium">
          Email
        </label>
        <Input id="card-email" type="email" placeholder="name@example.com" />
      </CardContent>
      <CardFooter>
        <Button>Subscribe</Button>
        <Button variant="ghost">Cancel</Button>
      </CardFooter>
    </Card>
  ),
}
