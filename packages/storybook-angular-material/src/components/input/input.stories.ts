import type { Meta, StoryObj } from '@storybook/angular'
import { moduleMetadata } from '@storybook/angular'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'

const meta: Meta = {
  title: 'Components/Input',
  decorators: [
    moduleMetadata({ imports: [MatFormFieldModule, MatInputModule] }),
  ],
}

export default meta
type Story = StoryObj

const frame = (body: string) => `<div style="width:18rem">${body}</div>`

export const Default: Story = {
  render: () => ({
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Email</mat-label>
        <input matInput type="email" placeholder="name@example.com" />
      </mat-form-field>`),
  }),
}

export const Disabled: Story = {
  render: () => ({
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Email</mat-label>
        <input matInput type="email" value="name@example.com" disabled />
      </mat-form-field>`),
  }),
}

export const ReadOnly: Story = {
  render: () => ({
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Email</mat-label>
        <input matInput type="email" value="name@example.com" readonly />
      </mat-form-field>`),
  }),
}

/** An invalid field pairs the error border with a message, never color alone. */
export const Invalid: Story = {
  render: () => ({
    props: { always: { isErrorState: () => true } },
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Email</mat-label>
        <input matInput type="email" value="name@" [errorStateMatcher]="always" />
        <mat-error>Enter a valid email address.</mat-error>
      </mat-form-field>`),
  }),
}
