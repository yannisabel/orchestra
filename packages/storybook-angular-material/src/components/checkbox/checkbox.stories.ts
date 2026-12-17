import type { Meta, StoryObj } from '@storybook/angular'
import { moduleMetadata } from '@storybook/angular'
import { MatCheckboxModule } from '@angular/material/checkbox'

const meta: Meta = {
  title: 'Components/Checkbox',
  decorators: [moduleMetadata({ imports: [MatCheckboxModule] })],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => ({
    template: `<mat-checkbox>Accept the terms and conditions</mat-checkbox>`,
  }),
}

export const Checked: Story = {
  render: () => ({
    template: `<mat-checkbox [checked]="true">Subscribe to the newsletter</mat-checkbox>`,
  }),
}

export const Indeterminate: Story = {
  render: () => ({
    template: `<mat-checkbox [indeterminate]="true">Select all</mat-checkbox>`,
  }),
}

export const Disabled: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column">
        <mat-checkbox [disabled]="true">Disabled, unchecked</mat-checkbox>
        <mat-checkbox [disabled]="true" [checked]="true">Disabled, checked</mat-checkbox>
      </div>`,
  }),
}

export const Group: Story = {
  render: () => ({
    template: `
      <fieldset style="border:0;padding:0;margin:0">
        <legend style="font-weight:500;margin-bottom:4px">Notifications</legend>
        <div style="display:flex;flex-direction:column">
          <mat-checkbox [checked]="true">Email</mat-checkbox>
          <mat-checkbox>SMS</mat-checkbox>
          <mat-checkbox [checked]="true">Push</mat-checkbox>
        </div>
      </fieldset>`,
  }),
}
