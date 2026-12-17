import type { Meta, StoryObj } from '@storybook/angular'
import { moduleMetadata } from '@storybook/angular'

import { OrchestraAlert } from './alert.component'

const meta: Meta = {
  title: 'Components/Alert',
  decorators: [moduleMetadata({ imports: [OrchestraAlert] })],
}

export default meta
type Story = StoryObj

const frame = (body: string) => `<div style="width:24rem">${body}</div>`

export const Info: Story = {
  render: () => ({
    template: frame(
      `<orchestra-alert variant="info" heading="Heads up">A new version of the design tokens is available.</orchestra-alert>`,
    ),
  }),
}

export const Success: Story = {
  render: () => ({
    template: frame(
      `<orchestra-alert variant="success" heading="Saved">Your changes were saved.</orchestra-alert>`,
    ),
  }),
}

export const Warning: Story = {
  render: () => ({
    template: frame(
      `<orchestra-alert variant="warning" heading="Check your input">This value will overwrite the existing one.</orchestra-alert>`,
    ),
  }),
}

export const Error: Story = {
  render: () => ({
    template: frame(
      `<orchestra-alert variant="error" heading="Something went wrong">Your changes could not be saved. Try again.</orchestra-alert>`,
    ),
  }),
}

export const AllVariants: Story = {
  render: () => ({
    template: frame(`
      <div style="display:flex;flex-direction:column;gap:12px">
        <orchestra-alert variant="info" heading="Info">Neutral information.</orchestra-alert>
        <orchestra-alert variant="success" heading="Success">An action completed.</orchestra-alert>
        <orchestra-alert variant="warning" heading="Warning">Something needs attention.</orchestra-alert>
        <orchestra-alert variant="error" heading="Error">Something went wrong.</orchestra-alert>
      </div>`),
  }),
}
