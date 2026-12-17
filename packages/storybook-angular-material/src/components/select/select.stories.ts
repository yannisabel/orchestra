import type { Meta, StoryObj } from '@storybook/angular'
import { moduleMetadata } from '@storybook/angular'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatSelectModule } from '@angular/material/select'

const meta: Meta = {
  title: 'Components/Select',
  decorators: [
    moduleMetadata({ imports: [MatFormFieldModule, MatSelectModule] }),
  ],
}

export default meta
type Story = StoryObj

const frame = (body: string) => `<div style="width:14rem">${body}</div>`

const options = `
  <mat-option value="apple">Apple</mat-option>
  <mat-option value="banana">Banana</mat-option>
  <mat-option value="blueberry">Blueberry</mat-option>
  <mat-option value="grapes">Grapes</mat-option>
  <mat-option value="pineapple">Pineapple</mat-option>`

export const Default: Story = {
  render: () => ({
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Fruit</mat-label>
        <mat-select>${options}</mat-select>
      </mat-form-field>`),
  }),
}

export const Grouped: Story = {
  render: () => ({
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Fruit</mat-label>
        <mat-select>
          <mat-optgroup label="Fruits">${options}</mat-optgroup>
          <mat-optgroup label="Other">
            <mat-option value="none" disabled>None (disabled)</mat-option>
          </mat-optgroup>
        </mat-select>
      </mat-form-field>`),
  }),
}

export const Disabled: Story = {
  render: () => ({
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Fruit</mat-label>
        <mat-select value="apple" disabled>${options}</mat-select>
      </mat-form-field>`),
  }),
}

export const Invalid: Story = {
  render: () => ({
    props: { always: { isErrorState: () => true } },
    template: frame(`
      <mat-form-field appearance="outline" style="width:100%">
        <mat-label>Fruit</mat-label>
        <mat-select [errorStateMatcher]="always">${options}</mat-select>
        <mat-error>Please select a fruit.</mat-error>
      </mat-form-field>`),
  }),
}
