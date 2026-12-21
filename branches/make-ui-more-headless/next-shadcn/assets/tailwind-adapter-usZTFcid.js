import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{a as t}from"./iframe-VlE3r0Qu.js";import{i as n,r}from"./react-Dccvczgi.js";import{c as i,l as a,u as o}from"./blocks-BhDZpvKh.js";var s;function c(){return(c=e((()=>{s=`/*
 * Tailwind adapter for the Orchestra design tokens.
 *
 * Maps semantic tokens to Tailwind colors so components read like
 * \`bg-field\`, \`text-field-fg-muted\`, \`border-field-border-focus\`.
 *
 * Naming: <group> is the fill, <group>-fg the text on it, <group>-border its
 * edge. State suffixes: -hover, -active, -focus, -disabled, -readonly. Muted
 * text is -fg-muted. Every value is a var() of an Orchestra token, so it
 * follows the active theme.
 */
@theme inline {
  /* Surfaces: color.global.page and color.global.raised */
  --color-page: var(--orchestra-color-global-page-container-default);
  --color-page-fg: var(--orchestra-color-global-page-content-default);
  --color-page-fg-muted: var(--orchestra-color-global-page-content-muted);
  --color-page-border: var(--orchestra-color-global-page-border-default);
  --color-raised: var(--orchestra-color-global-raised-container-default);
  --color-raised-fg: var(--orchestra-color-global-raised-content-default);
  --color-raised-fg-muted: var(--orchestra-color-global-raised-content-muted);
  --color-raised-border: var(--orchestra-color-global-raised-border-default);

  /* Editable fields: color.edition.field */
  --color-field: var(--orchestra-color-edition-field-container-default);
  --color-field-hover: var(--orchestra-color-edition-field-container-hover);
  --color-field-focus: var(--orchestra-color-edition-field-container-focus);
  --color-field-active: var(--orchestra-color-edition-field-container-active);
  --color-field-disabled: var(
    --orchestra-color-edition-field-container-disabled
  );
  --color-field-readonly: var(
    --orchestra-color-edition-field-container-readonly
  );
  --color-field-fg: var(--orchestra-color-edition-field-content-default);
  --color-field-fg-hover: var(--orchestra-color-edition-field-content-hover);
  --color-field-fg-focus: var(--orchestra-color-edition-field-content-focus);
  --color-field-fg-active: var(--orchestra-color-edition-field-content-active);
  --color-field-fg-disabled: var(
    --orchestra-color-edition-field-content-disabled
  );
  --color-field-fg-readonly: var(
    --orchestra-color-edition-field-content-readonly
  );
  --color-field-fg-muted: var(--orchestra-color-edition-field-content-muted);
  --color-field-border: var(--orchestra-color-edition-field-border-default);
  --color-field-border-hover: var(--orchestra-color-edition-field-border-hover);
  --color-field-border-focus: var(--orchestra-color-edition-field-border-focus);
  --color-field-border-active: var(
    --orchestra-color-edition-field-border-active
  );
  --color-field-border-disabled: var(
    --orchestra-color-edition-field-border-disabled
  );
  --color-field-border-readonly: var(
    --orchestra-color-edition-field-border-readonly
  );

  /* Actions: color.action.primary, secondary, tertiary, inline */
  --color-primary: var(--orchestra-color-action-primary-container-default);
  --color-primary-hover: var(--orchestra-color-action-primary-container-hover);
  --color-primary-active: var(
    --orchestra-color-action-primary-container-active
  );
  --color-primary-focus: var(--orchestra-color-action-primary-container-focus);
  --color-primary-disabled: var(
    --orchestra-color-action-primary-container-disabled
  );
  --color-primary-fg: var(--orchestra-color-action-primary-content-default);
  --color-primary-fg-hover: var(--orchestra-color-action-primary-content-hover);
  --color-primary-fg-active: var(
    --orchestra-color-action-primary-content-active
  );
  --color-primary-fg-focus: var(--orchestra-color-action-primary-content-focus);
  --color-primary-fg-disabled: var(
    --orchestra-color-action-primary-content-disabled
  );

  --color-secondary: var(--orchestra-color-action-secondary-container-default);
  --color-secondary-hover: var(
    --orchestra-color-action-secondary-container-hover
  );
  --color-secondary-active: var(
    --orchestra-color-action-secondary-container-active
  );
  --color-secondary-focus: var(
    --orchestra-color-action-secondary-container-focus
  );
  --color-secondary-disabled: var(
    --orchestra-color-action-secondary-container-disabled
  );
  --color-secondary-fg: var(--orchestra-color-action-secondary-content-default);
  --color-secondary-fg-hover: var(
    --orchestra-color-action-secondary-content-hover
  );
  --color-secondary-fg-active: var(
    --orchestra-color-action-secondary-content-active
  );
  --color-secondary-fg-focus: var(
    --orchestra-color-action-secondary-content-focus
  );
  --color-secondary-fg-disabled: var(
    --orchestra-color-action-secondary-content-disabled
  );

  --color-tertiary-hover: var(
    --orchestra-color-action-tertiary-container-hover
  );
  --color-tertiary-active: var(
    --orchestra-color-action-tertiary-container-active
  );
  --color-tertiary-focus: var(
    --orchestra-color-action-tertiary-container-focus
  );
  --color-tertiary-fg: var(--orchestra-color-action-tertiary-content-default);
  --color-tertiary-fg-hover: var(
    --orchestra-color-action-tertiary-content-hover
  );
  --color-tertiary-fg-active: var(
    --orchestra-color-action-tertiary-content-active
  );
  --color-tertiary-fg-focus: var(
    --orchestra-color-action-tertiary-content-focus
  );
  --color-tertiary-fg-disabled: var(
    --orchestra-color-action-tertiary-content-disabled
  );

  --color-inline-fg: var(--orchestra-color-action-inline-content-default);
  --color-inline-fg-hover: var(--orchestra-color-action-inline-content-hover);
  --color-inline-fg-active: var(--orchestra-color-action-inline-content-active);
  --color-inline-fg-focus: var(--orchestra-color-action-inline-content-focus);

  /* Selection controls: color.action.toggle.off and .on */
  --color-toggle-off: var(
    --orchestra-color-action-toggle-off-container-default
  );
  --color-toggle-off-hover: var(
    --orchestra-color-action-toggle-off-container-hover
  );
  --color-toggle-off-active: var(
    --orchestra-color-action-toggle-off-container-active
  );
  --color-toggle-off-focus: var(
    --orchestra-color-action-toggle-off-container-focus
  );
  --color-toggle-off-disabled: var(
    --orchestra-color-action-toggle-off-container-disabled
  );
  --color-toggle-off-border: var(
    --orchestra-color-action-toggle-off-border-default
  );
  --color-toggle-off-border-hover: var(
    --orchestra-color-action-toggle-off-border-hover
  );
  --color-toggle-off-border-active: var(
    --orchestra-color-action-toggle-off-border-active
  );
  --color-toggle-off-border-focus: var(
    --orchestra-color-action-toggle-off-border-focus
  );
  --color-toggle-off-border-disabled: var(
    --orchestra-color-action-toggle-off-border-disabled
  );
  --color-toggle-on: var(--orchestra-color-action-toggle-on-container-default);
  --color-toggle-on-hover: var(
    --orchestra-color-action-toggle-on-container-hover
  );
  --color-toggle-on-active: var(
    --orchestra-color-action-toggle-on-container-active
  );
  --color-toggle-on-focus: var(
    --orchestra-color-action-toggle-on-container-focus
  );
  --color-toggle-on-disabled: var(
    --orchestra-color-action-toggle-on-container-disabled
  );
  --color-toggle-on-fg: var(--orchestra-color-action-toggle-on-content-default);
  --color-toggle-on-fg-hover: var(
    --orchestra-color-action-toggle-on-content-hover
  );
  --color-toggle-on-fg-active: var(
    --orchestra-color-action-toggle-on-content-active
  );
  --color-toggle-on-fg-focus: var(
    --orchestra-color-action-toggle-on-content-focus
  );
  --color-toggle-on-fg-disabled: var(
    --orchestra-color-action-toggle-on-content-disabled
  );
  --color-toggle-on-border: var(
    --orchestra-color-action-toggle-on-border-default
  );
  --color-toggle-on-border-hover: var(
    --orchestra-color-action-toggle-on-border-hover
  );
  --color-toggle-on-border-active: var(
    --orchestra-color-action-toggle-on-border-active
  );
  --color-toggle-on-border-focus: var(
    --orchestra-color-action-toggle-on-border-focus
  );
  --color-toggle-on-border-disabled: var(
    --orchestra-color-action-toggle-on-border-disabled
  );

  /* Feedback: color.feedback.error, success, warning, info */
  --color-error: var(--orchestra-color-feedback-error-container-default);
  --color-error-fg: var(--orchestra-color-feedback-error-content-default);
  --color-error-border: var(--orchestra-color-feedback-error-border-default);
  --color-success: var(--orchestra-color-feedback-success-container-default);
  --color-success-fg: var(--orchestra-color-feedback-success-content-default);
  --color-success-border: var(
    --orchestra-color-feedback-success-border-default
  );
  --color-warning: var(--orchestra-color-feedback-warning-container-default);
  --color-warning-fg: var(--orchestra-color-feedback-warning-content-default);
  --color-warning-border: var(
    --orchestra-color-feedback-warning-border-default
  );
  --color-info: var(--orchestra-color-feedback-info-container-default);
  --color-info-fg: var(--orchestra-color-feedback-info-content-default);
  --color-info-border: var(--orchestra-color-feedback-info-border-default);

  /* Focus indicator rings */
  --color-focus-inner: var(--orchestra-color-action-inner-ring);
  --color-focus-outer: var(--orchestra-color-action-outer-ring);

  /* Radius: radius.action */
  --radius-control: var(--orchestra-radius-action-primary-container);
  --radius-control-secondary: var(
    --orchestra-radius-action-secondary-container
  );
  --radius-control-tertiary: var(--orchestra-radius-action-tertiary-container);

  /* Spacing and sizes: spacing.action, size.action.common */
  --spacing-control-x: var(--orchestra-spacing-action-primary-large);
  --spacing-control-gap: var(--orchestra-spacing-action-primary-content);
  --spacing-control-y: var(--orchestra-spacing-action-primary-medium);
  --spacing-control-y-small: var(--orchestra-spacing-action-primary-small);
  --spacing-size-small: var(--orchestra-size-action-common-container-small);
  --spacing-size-medium: var(--orchestra-size-action-common-container-medium);
  --spacing-size-large: var(--orchestra-size-action-common-container-large);
  --spacing-icon-small: var(--orchestra-size-action-common-content-small);
  --spacing-icon-medium: var(--orchestra-size-action-common-content-medium);
  --spacing-icon-large: var(--orchestra-size-action-common-content-large);
}

/*
 * LOCAL VALUES FOR ORCHESTRA GAPS - not design tokens.
 * Orchestra has no tokens for these yet (see \`gaps\` in the catalog).
 *
 * focus-ring-geometry:  --gap-ring-inner-width, --gap-ring-outer-width
 * elevation:            --gap-shadow-raised
 */
:root,
:host {
  --gap-ring-inner-width: 2px;
  --gap-ring-outer-width: 2px;
  --gap-shadow-raised: 0 4px 12px rgb(0 0 0 / 25%);
}

/* Two-layer focus indicator from the Orchestra ring colors. */
@utility focus-ring {
  &:focus-visible {
    box-shadow:
      0 0 0 var(--gap-ring-inner-width) var(--orchestra-color-action-inner-ring),
      0 0 0 calc(var(--gap-ring-inner-width) + var(--gap-ring-outer-width))
        var(--orchestra-color-action-outer-ring);
  }
}

@utility shadow-raised {
  box-shadow: var(--gap-shadow-raised);
}

body {
  margin: 0;
  background: var(--orchestra-color-global-page-container-default);
  color: var(--orchestra-color-global-page-content-default);
}
`})))()}function l(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,...n(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{title:`Adapters/Tailwind`}),`
`,(0,d.jsx)(t.h1,{id:`tailwind-adapter`,children:`Tailwind adapter`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`src/styles/orchestra-theme.css`}),` maps Orchestra semantic tokens to Tailwind colors, so components read `,(0,d.jsx)(t.code,{children:`bg-field`}),` and `,(0,d.jsx)(t.code,{children:`text-field-fg-muted`}),` instead of long `,(0,d.jsx)(t.code,{children:`var(--orchestra-...)`}),` values. Every value is a `,(0,d.jsx)(t.code,{children:`var()`}),` of an Orchestra token, so it follows the active theme.`]}),`
`,(0,d.jsx)(t.h2,{id:`how-to-adapt-tokens-to-tailwind`,children:`How to adapt tokens to Tailwind`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsx)(t.li,{children:`Import the light and dark theme CSS once, in the global stylesheet.`}),`
`,(0,d.jsxs)(t.li,{children:[`Map each semantic token you need to a color in `,(0,d.jsx)(t.code,{children:`@theme inline`}),`, as this file does.`]}),`
`,(0,d.jsx)(t.li,{children:`Use the mapped names in components. Token gaps stay as local values until Orchestra adds the tokens.`}),`
`,(0,d.jsx)(t.li,{children:`Check contrast in both themes.`}),`
`]}),`
`,(0,d.jsx)(a,{code:s,language:`css`})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};