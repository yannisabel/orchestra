import { Component, computed, inject, input } from '@angular/core'
import { MatIconModule, MatIconRegistry } from '@angular/material/icon'
import { DomSanitizer } from '@angular/platform-browser'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

const ICONS: Record<AlertVariant, string> = {
  info: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  success:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
  warning:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/></svg>',
  error:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
}

/**
 * Angular Material has no alert, so this is a small component on the Orchestra
 * feedback tokens. Every alert has an icon and a title: color alone must not
 * carry the meaning.
 */
@Component({
  selector: 'orchestra-alert',
  imports: [MatIconModule],
  host: {
    '[attr.role]': 'role()',
    '[attr.data-variant]': 'variant()',
  },
  template: `
    <mat-icon
      class="icon"
      [svgIcon]="'orchestra-alert-' + variant()"
      aria-hidden="true"
    />
    <div class="title">{{ heading() }}</div>
    <div class="description"><ng-content /></div>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: var(--orchestra-spacing-action-primary-content);
      row-gap: 2px;
      box-sizing: border-box;
      width: 100%;
      padding: var(--orchestra-spacing-action-primary-medium)
        var(--orchestra-spacing-action-primary-large);
      border: 1px solid;
      border-radius: var(--orchestra-radius-action-primary-container);
      font-family: var(--mat-sys-body-medium-font, system-ui, sans-serif);
      font-size: 0.875rem;
    }
    .icon {
      grid-row: span 2;
      align-self: start;
      width: var(--orchestra-size-action-common-content-medium);
      height: var(--orchestra-size-action-common-content-medium);
    }
    /* Same line height as the icon, so the icon is centered on the first line of text. */
    .title {
      font-weight: 500;
      line-height: var(--orchestra-size-action-common-content-medium);
    }
    .description {
      grid-column: 2;
    }
    :host([data-variant='info']) {
      background: var(--orchestra-color-feedback-info-container-default);
      color: var(--orchestra-color-feedback-info-content-default);
      border-color: var(--orchestra-color-feedback-info-border-default);
    }
    :host([data-variant='success']) {
      background: var(--orchestra-color-feedback-success-container-default);
      color: var(--orchestra-color-feedback-success-content-default);
      border-color: var(--orchestra-color-feedback-success-border-default);
    }
    :host([data-variant='warning']) {
      background: var(--orchestra-color-feedback-warning-container-default);
      color: var(--orchestra-color-feedback-warning-content-default);
      border-color: var(--orchestra-color-feedback-warning-border-default);
    }
    :host([data-variant='error']) {
      background: var(--orchestra-color-feedback-error-container-default);
      color: var(--orchestra-color-feedback-error-content-default);
      border-color: var(--orchestra-color-feedback-error-border-default);
    }
  `,
})
export class OrchestraAlert {
  readonly variant = input<AlertVariant>('info')
  readonly heading = input.required<string>()

  // Errors and warnings are announced immediately, info and success politely.
  protected readonly role = computed(() =>
    this.variant() === 'error' || this.variant() === 'warning'
      ? 'alert'
      : 'status',
  )

  constructor() {
    const registry = inject(MatIconRegistry)
    const sanitizer = inject(DomSanitizer)
    for (const [name, svg] of Object.entries(ICONS)) {
      registry.addSvgIconLiteral(
        `orchestra-alert-${name}`,
        sanitizer.bypassSecurityTrustHtml(svg),
      )
    }
  }
}
