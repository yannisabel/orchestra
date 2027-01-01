import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,o as n,s as r}from"./blocks-DarojMaT.js";import{i,r as a}from"./react-CGCvvqCI.js";import{s as o}from"./chunk-242VQQM5-BdiU3H9q.js";import{n as s,t as c}from"./resolve-doc-links-Dg6HusjT.js";var l;function u(){return(u=e((()=>{l=`# Design tokens CLI

\`@orchestra-design-system/design-tokens-cli\` is a command line tool for a project's own design tokens built on the Orchestra semantic tokens. It generates component-level tokens, and it helps build a brand by overriding semantic color tokens.

The kind of component (a pattern such as \`action\`) and its name (\`button\`) are passed to the tool. The pattern, a rule of the Orchestra themes package, defines which component tokens make sense and which semantic tokens each one can take. A choice is made within that range.

## What a component token is

A component token is a **decision**: for one setting of a component, one semantic token is chosen out of a range that makes sense for it. The size of a button is the typical case. The semantic level offers a scale (small, medium, large) and the component decides which step it uses.

\`\`\`text
button.container.height  =  one of  size.action.common.container.small
                                    size.action.common.container.medium   (default)
                                    size.action.common.container.large
\`\`\`

A token that has no range is not a decision. If the only candidate is one semantic token, a component token would just carry the same value under a new name (\`--acme-button-primary-container-radius\` aliasing \`--orchestra-radius-action-primary-container\`). That adds an indirection and nothing else, so the generator never creates it. Use the semantic token directly. Colors are in this case too: they are chosen by role and state in the semantic tokens.

Each pattern lists its decisions, the allowed options, and a default. The tool also lists the semantic tokens to use directly.

## Requirements

- A current Node.js LTS release.
- \`@orchestra-design-system/themes\` installed in the consumer project. The generator reads the patterns and the token catalog of the installed version, so it can only use tokens the project actually has. It has no other dependency.

\`\`\`bash
npm install @orchestra-design-system/themes
npm install --save-dev @orchestra-design-system/design-tokens-cli
\`\`\`

## Quick start

1. Run the wizard. In a terminal, \`npm run design-tokens-cli\` opens it. Its questions, in order:

   - What you want to create: component-level design tokens, or brand overrides (see [Brand overrides](#brand-overrides)).
   - What kind of component you build: a pattern from [What each pattern says](#what-each-pattern-says).
   - The component name, in lowercase kebab-case, with examples for the pattern.
   - A prefix for token names, in lowercase kebab-case, or Enter for none.
   - The variants you need, for patterns that have variants (a multi-select).
   - The decisions of the pattern, one list per decision with its options and default.
   - The output format: \`dtcg\` or \`css\`.
   - A file path. The extension follows the format: \`.json\` for DTCG, \`.css\` for CSS. The path is relative to the directory the command runs from, and missing folders are created. An empty path prints the tokens in the terminal instead.

   In each list, the arrow keys move, space selects, and Enter confirms. The last entry of a decision, \`Other: type a semantic token name\`, accepts any semantic token.

2. Read the notes the tool prints: the decisions taken, the semantic tokens to use directly (colors, radius, border width), and the gaps (things Orchestra has no tokens for yet).

3. Style the component with the component tokens and the semantic tokens from the notes.

## What each pattern says

| Pattern    | Decisions (component tokens)                                                                                           | Use the semantic tokens directly for                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| \`action\`   | \`container.padding-inline\`, \`container.padding-block\` (per variant), \`container.height\`, \`content.size\` (all variants) | \`color.action.<variant>\`, \`radius.action.<variant>\`, border width, icon gap                               |
| \`select\`   | None                                                                                                                   | \`color.edition.field\` (trigger), \`color.global.raised\` (popup), \`color.action.tertiary\` (options), errors |
| \`field\`    | None                                                                                                                   | \`color.edition.field\`, \`color.feedback.error\`                                                             |
| \`toggle\`   | None                                                                                                                   | \`color.action.toggle\`                                                                                     |
| \`surface\`  | None                                                                                                                   | \`color.global.raised\`                                                                                     |
| \`popover\`  | None                                                                                                                   | \`color.global.raised\`                                                                                     |
| \`feedback\` | None                                                                                                                   | \`color.feedback.<variant>\`                                                                                |

Only \`action\` has ranges today, because the semantic level only has scales (spacing and size steps) for actions. Patterns for other components get decisions when the semantic tokens offer a range for them.

The patterns are rules of the themes package (\`guidance/component-patterns.json\`). They are \`draft\` like the token guidance, and each carries open questions. When a rule changes, regenerate.

A component token path is \`<name>[.<variant>].<part>.<property>\`. A decision shared by every variant, such as the height, has no variant segment:

\`\`\`text
button.primary.container.padding-inline   (one decision per variant)
button.container.height                   (shared by every variant)
\`\`\`

## Output formats

### CSS

Each token is a custom property that points at the chosen semantic variable. The example is the result of the wizard with the \`css\` format, the prefix \`acme\`, and the \`primary\` variant:

\`\`\`css
:root,
:host,
.orchestra-theme--light,
.orchestra-theme--dark {
  --acme-button-primary-container-padding-inline: var(
    --orchestra-spacing-action-primary-large
  );
  --acme-button-primary-container-padding-block: var(
    --orchestra-spacing-action-primary-medium
  );
  --acme-button-container-height: var(
    --orchestra-size-action-common-container-medium
  );
  --acme-button-content-size: var(
    --orchestra-size-action-common-content-medium
  );
}
\`\`\`

The property name is \`--<prefix>-<name>-<variant>-<part>-<property>\`. Component tokens are used for the decisions, and the semantic tokens the tool listed for everything else:

\`\`\`css
.button {
  padding-inline: var(--acme-button-primary-container-padding-inline);
  padding-block: var(--acme-button-primary-container-padding-block);
  min-height: var(--acme-button-container-height);
  border-radius: var(--orchestra-radius-action-primary-container);
  background-color: var(--orchestra-color-action-primary-container-default);
  color: var(--orchestra-color-action-primary-content-default);
}
\`\`\`

How to load it:

- Load \`light.css\` and \`dark.css\` as usual. The generated file can be imported before or after them.
- The selector list includes the theme classes on purpose. A custom property that uses \`var()\` is resolved on the element that declares it. Declaring the aliases again under \`.orchestra-theme--dark\` makes a dark container nested in a light page pick up the dark values.

### DTCG

The default output is a token file in the [Design Tokens Community Group](https://tr.designtokens.org/) format. Each value is a reference to the chosen semantic token:

\`\`\`json
{
  "$description": "Component tokens generated from Orchestra semantic tokens. Delete what the component does not need.",
  "button": {
    "primary": {
      "container": {
        "padding-inline": {
          "$type": "dimension",
          "$value": "{spacing.action.primary.large}"
        }
      }
    },
    "container": {
      "height": {
        "$type": "dimension",
        "$value": "{size.action.common.container.medium}"
      }
    }
  }
}
\`\`\`

References such as \`{size.action.common.container.medium}\` resolve only when the Orchestra token files are part of the same build. The themes package ships them in \`tokens/\`:

\`\`\`js
// style-dictionary config
const orchestra = 'node_modules/@orchestra-design-system/themes/tokens'

export default {
  source: [
    \`\${orchestra}/primitive.json\`,
    \`\${orchestra}/semantic.light.json\`, // use semantic.dark.json for a dark build
    'tokens/button.tokens.json',
  ],
  // platforms...
}
\`\`\`

Build once for light and once for dark when both values are needed in the output. Filter out the Orchestra tokens in the output to keep only the component tokens.

## Brand overrides

Select \`Brand overrides\` in the first question to build a brand on the semantic color tokens. Brands are the second layer of the design system: a brand replaces some semantic colors, and every token left unchanged keeps the value of the theme.

1. Enter a brand name (\`acme\`, lowercase kebab-case).
2. Tick the role groups to override (\`global-page\`, \`action\`, ...). Then tick the tokens to override across those groups in one list, and enter a hex color for each theme. Press Enter to keep the current value.
3. Choose whether to run the color contrast gate:
   - \`Yes, use the color contrast gate (recommended)\`: every text or border color that uses an overridden token is checked against its background with the WCAG ratio of the catalog. If one fails, nothing is written, the failures are listed, and the command exits with code 1. Change the colors and run the wizard again.
   - \`No, I check the contrast myself\`: the overrides are written as they are.
4. Type a file path, or leave empty to print the CSS in the terminal. The path is relative to the root of the monorepo, like the component output. A \`.css\` path writes the CSS below. A \`.json\` path (e.g. \`brand/acme.json\`) writes a brand file instead (see [Brand file](#brand-file)).

The output is CSS. Each brand is one rule per theme, and only the overridden tokens are declared:

\`\`\`css
.orchestra-theme--light.orchestra-brand--acme {
  --orchestra-color-action-primary-container-default: #0b5cad;
}

.orchestra-theme--dark.orchestra-brand--acme {
  --orchestra-color-action-primary-container-default: #5aa2f0;
}
\`\`\`

Apply both classes to the same element, for example \`<html class="orchestra-theme--light orchestra-brand--acme">\`. The brand selector is more specific than the theme selector, so the brand wins whatever the load order.

### Brand file

A \`.json\` path writes the overrides as a brand file. Its \`light\` and \`dark\` maps use the CSS custom property names, and \`palette\` is left empty: the CLI only knows the Orchestra tokens, so add your own raw colors to \`palette\` by hand. A project's build can then turn the file into CSS.

\`\`\`json
{
  "palette": {},
  "light": {
    "--orchestra-color-action-primary-container-default": "#0b5cad"
  },
  "dark": {
    "--orchestra-color-action-primary-container-default": "#5aa2f0"
  }
}
\`\`\`

To start a brand from the current values, generate a template. It lists every exported semantic color with its light and dark value, so you only edit the values that change:

\`\`\`bash
design-tokens-cli --brand-template acme --out brand/acme.json
\`\`\`

Without \`--out\`, the template is printed to the terminal.

### Render a brand file to CSS

\`--from\` turns a brand file into the CSS a project loads. The brand name is the file name (\`brand/acme.json\` gives \`acme\`), so the selectors match the \`<html>\` class. The \`palette\` goes on \`:root\`, then each theme map becomes its rule. A token that is not an Orchestra CSS variable in the installed catalog fails the run, so a typo cannot pass silently.

\`\`\`bash
design-tokens-cli --from brand/acme.json --out styles/brand.css
\`\`\`

A project keeps the brand file as its source and runs this command in its build, for example as an npm script (\`"brand:build": "design-tokens-cli --from brand/acme.json --out styles/brand.css"\`). Load the CSS after the Orchestra theme CSS.

## The notes

After the tokens, the tool prints to the error output (so a piped or redirected result stays clean):

\`\`\`text
Decisions (change one with --choose <decision>=<option>):
  primary.container.padding-inline = large  (small | medium | large), default
  container.height = medium  (small | medium | large), default
Semantic tokens to choose from (no component token needed for these):
  color.action.primary  Container, content and border colors in every state.
  radius.action.primary  Corner radius.
  size.action.primary.border-width  Border width in every state.
  spacing.action.primary.content  Space between an icon and a label.
Not covered by tokens yet (see gaps in the catalog):
  font  Font family, size, line height, weight and letter-spacing are draft \`font\` tokens.
\`\`\`

A pattern without decisions (\`field\`, \`select\`, \`toggle\`, \`surface\`, \`popover\`, \`feedback\`) writes no file and prints the same notes.

The gaps are things Orchestra does not tokenize yet. Do not invent a value in a component token: a clearly marked local value is used in the project and the gap is reported.

## Errors

| Message                                               | Cause and fix                                                                                 |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| \`Could not find @orchestra-design-system/themes. ...\` | Themes is not installed in the project the command runs from. Install it, then run again.     |
| \`Token catalog not found at ...\`                      | The installed themes package has no \`catalog.json\`. Update \`@orchestra-design-system/themes\`. |
| \`The installed ... has no component patterns.\`        | The themes version is older than the generator. Update \`@orchestra-design-system/themes\`.     |

The process exits with code 1 on any error, so it can be used in scripts.

## What the tool does not do

- It does not write to project files unless a file path is given in the wizard.
- It does not accept a semantic token outside the range of a decision: the range is what makes sense for that setting. To change a range, change the pattern in the themes package.
- It does not create tokens that only rename a semantic token.
- It does not generate component code, styles or markup.
- It does not invent values. If Orchestra has no token for something, it is listed as a gap.
`})))()}function d(e){return p.jsxs(p.Fragment,{children:[p.jsx(n,{title:`Tools/Design tokens CLI`}),`
`,p.jsx(t,{children:s(l,`packages/design-tokens-cli/README.md`)})]})}function f(e={}){let{wrapper:t}={...i(),...e.components};return t?p.jsx(t,{...e,children:p.jsx(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),a(),r(),c(),u()})))()}m();export{f as default};