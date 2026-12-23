import type { Meta, StoryObj } from '@storybook/angular'
import { moduleMetadata } from '@storybook/angular'
import { MatButtonModule } from '@angular/material/button'
import { MatCardModule } from '@angular/material/card'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'

const meta: Meta = {
  title: 'Components/Card',
  decorators: [
    moduleMetadata({
      imports: [
        MatButtonModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
      ],
    }),
  ],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => ({
    template: `
      <mat-card appearance="outlined" style="width:24rem">
        <mat-card-header>
          <mat-card-title>Design tokens</mat-card-title>
          <mat-card-subtitle>Roles and states, in light and dark.</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          A card sits on the raised surface, so its text and border follow the theme.
        </mat-card-content>
      </mat-card>`,
  }),
}

export const WithForm: Story = {
  render: () => ({
    template: `
      <mat-card appearance="outlined" style="width:24rem">
        <mat-card-header>
          <mat-card-title>Subscribe</mat-card-title>
          <mat-card-subtitle>Get updates when the tokens change.</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <mat-form-field appearance="outline" style="width:100%;margin-top:12px">
            <mat-label>Email</mat-label>
            <input matInput type="email" placeholder="name@example.com" />
          </mat-form-field>
        </mat-card-content>
        <mat-card-actions>
          <button matButton="filled">Subscribe</button>
          <button matButton="text">Cancel</button>
        </mat-card-actions>
      </mat-card>`,
  }),
}
