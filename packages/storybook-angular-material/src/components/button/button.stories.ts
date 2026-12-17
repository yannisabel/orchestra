import type { Meta, StoryObj } from '@storybook/angular'
import { applicationConfig, moduleMetadata } from '@storybook/angular'
import { inject, provideAppInitializer } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule, MatIconRegistry } from '@angular/material/icon'
import { DomSanitizer } from '@angular/platform-browser'

// Material expects an icon as a mat-icon placed before the label: it sizes and
// spaces it. A raw svg inside the button is not laid out as an icon.
const PLUS =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'

const meta: Meta = {
  title: 'Components/Button',
  decorators: [
    moduleMetadata({ imports: [MatButtonModule, MatIconModule] }),
    applicationConfig({
      providers: [
        provideAppInitializer(() => {
          inject(MatIconRegistry).addSvgIconLiteral(
            'orchestra-plus',
            inject(DomSanitizer).bypassSecurityTrustHtml(PLUS),
          )
        }),
      ],
    }),
  ],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => ({
    template: `<button matButton="filled">Save changes</button>`,
  }),
}

export const Variants: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button matButton="filled">Filled</button>
        <button matButton="tonal">Tonal</button>
        <button matButton="outlined">Outlined</button>
        <button matButton="text">Text</button>
      </div>`,
  }),
}

export const Disabled: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button matButton="filled" disabled>Filled</button>
        <button matButton="tonal" disabled>Tonal</button>
        <button matButton="outlined" disabled>Outlined</button>
        <button matButton="text" disabled>Text</button>
      </div>`,
  }),
}

export const WithIcon: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button matButton="filled">
          <mat-icon svgIcon="orchestra-plus" aria-hidden="true"></mat-icon>
          New item
        </button>
        <button matButton="tonal">
          <mat-icon svgIcon="orchestra-plus" aria-hidden="true"></mat-icon>
          New item
        </button>
        <button matButton="outlined">
          <mat-icon svgIcon="orchestra-plus" aria-hidden="true"></mat-icon>
          New item
        </button>
        <button matButton="text">
          <mat-icon svgIcon="orchestra-plus" aria-hidden="true"></mat-icon>
          New item
        </button>
      </div>`,
  }),
}
