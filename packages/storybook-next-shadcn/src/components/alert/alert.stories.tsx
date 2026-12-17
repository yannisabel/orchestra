import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  InfoIcon,
  XCircleIcon,
} from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {
  render: () => (
    <Alert variant="info">
      <InfoIcon aria-hidden />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        A new version of the design tokens is available.
      </AlertDescription>
    </Alert>
  ),
}

export const Success: Story = {
  render: () => (
    <Alert variant="success">
      <CheckCircle2Icon aria-hidden />
      <AlertTitle>Saved</AlertTitle>
      <AlertDescription>Your changes were saved.</AlertDescription>
    </Alert>
  ),
}

export const Warning: Story = {
  render: () => (
    <Alert variant="warning">
      <AlertTriangleIcon aria-hidden />
      <AlertTitle>Check your input</AlertTitle>
      <AlertDescription>
        This value will overwrite the existing one.
      </AlertDescription>
    </Alert>
  ),
}

export const Error: Story = {
  render: () => (
    <Alert variant="error">
      <XCircleIcon aria-hidden />
      <AlertTitle>Something went wrong</AlertTitle>
      <AlertDescription>
        Your changes could not be saved. Try again.
      </AlertDescription>
    </Alert>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert variant="info">
        <InfoIcon aria-hidden />
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>Neutral information.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CheckCircle2Icon aria-hidden />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>An action completed.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTriangleIcon aria-hidden />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Something needs attention.</AlertDescription>
      </Alert>
      <Alert variant="error">
        <XCircleIcon aria-hidden />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Something went wrong.</AlertDescription>
      </Alert>
    </div>
  ),
}
