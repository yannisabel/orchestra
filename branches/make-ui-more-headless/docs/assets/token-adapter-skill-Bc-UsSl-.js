import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,o as n,s as r}from"./blocks-BOdzVbnk.js";import{i,r as a}from"./react-CGCvvqCI.js";import{s as o}from"./chunk-242VQQM5-BdiU3H9q.js";import{n as s,t as c}from"./resolve-doc-links-Dg6HusjT.js";var l;function u(){return(u=e((()=>{l=`---
name: token-adapter
description: 'Write a stack adapter that maps Orchestra design tokens to a platform (for example React Native, Flutter, Tailwind, SwiftUI, or a Storybook library). Use when adding an adapter doc under guidance/adapters, writing a library-specific token bridge, or deciding how a token path becomes a platform name. Covers name mapping, theme loading, state mapping, gaps and docs.'
argument-hint: "Describe the target stack (e.g., 'React Native', 'Flutter theme', 'Vue with CSS variables')"
user-invocable: true
---

# Writing a stack adapter

An adapter answers one question: how does a token path become a value in a given stack? It does not decide which token to use. That is in [AI-GUIDE.md](../../../packages/themes/guidance/AI-GUIDE.md) and is the same for every stack.

Two kinds of adapter exist, and this skill covers both:

- **Guidance adapter** - a doc under [guidance/adapters/](../../../packages/themes/guidance/adapters/), such as [web-css.md](../../../packages/themes/guidance/adapters/web-css.md). It is read by AI and by consumers, and it describes the mapping for a platform, not a library.
- **Library adapter** - a stylesheet or file in a Storybook package (\`src/styles/orchestra-theme.css\`, \`src/styles/orchestra-material.css\`) that bridges tokens to one library's theming variables. It is a showcase and may contain workarounds for that library's internals.

Start with the guidance adapter. Write a library adapter only when a Storybook needs one, and document it in that package.

## 1. Read the rules

- [AI-GUIDE.md](../../../packages/themes/guidance/AI-GUIDE.md): sources of authority, the must and must-not rules, contrast and gaps.
- [web-css.md](../../../packages/themes/guidance/adapters/web-css.md): the reference structure (name mapping, theme loading, usage, component layer).
- [component-layer.md](../../../packages/themes/guidance/component-layer.md) if the stack needs consumer component tokens.

## 2. Find the source of each value

- Resolve values and names from \`dist/catalog.json\` (\`npm run build\` first). Do not read \`tokens/*.json\` for resolved values.
- Each token has \`platforms\` in the catalog. Today only \`css\` is generated (\`catalog.mjs\`, \`platforms: { css: { variable } }\`). A new platform name is not in the catalog yet.
- If the target stack needs a new output format, stop and ask the user before changing the themes build. Adding a Style Dictionary platform in \`packages/themes/build.mjs\` and a catalog platform in \`catalog.mjs\` is a change to the themes package and must be agreed.
- Use DTCG JSON only as a source for a consumer's own Style Dictionary run (the web-css adapter describes this path).

## 3. Map names without building them by hand

- Use the catalog name for each token. Do not rebuild names from paths, because the catalog is the contract.
- If a name has to be derived (for example a camelCase form for a JS object), write the rule once and state it in the adapter doc, with one example per category: \`color\`, \`spacing\`, \`radius\`, \`size\`.
- Drop \`alias\` and \`component\` segments only as the existing mapping does, and say so.
- Primitive tokens are not exported. Do not map them.

## 4. Load and switch themes

- Provide both themes: the catalog lists them in \`themes\`. Light is the default unless the stack says otherwise.
- Describe how the consumer switches theme in that stack (a class, a context value, a media query, a prop). Do not invent a mechanism the stack does not have.
- Check that the active theme changes every mapped value, and that no value is copied from one theme into the code.

## 5. Map states

- Map every state the catalog gives for a token group (\`default\`, \`hover\`, \`focus\`, \`active\`, \`disabled\`, \`readonly\`, and others in the group).
- Take foreground and background from the same variant and state. Never mix them across variants.
- If the stack has no state concept for a part (for example a native platform without hover), say so and list which state is not supported. Do not fake it with another state's color.
- For library states that draw a layer over the color (a state layer with opacity, as in Material), override the layer so each state uses its own token. Document the override.

## 6. Handle gaps

- Use the rules in AI-GUIDE.md: no invented tokens, no primitive values, closest token only when the group's \`use\` allows it.
- A local value the adapter needs goes in one file, clearly marked, and is recorded as a gap with \`reportedBy\` in [token-groups.json](../../../packages/themes/guidance/token-groups.json). The themes skill covers the gap workflow.

## 7. Document fragility

- Say which parts depend on library internals (selectors, private classes, undocumented variables) and which version was tested.
- Keep a list of workarounds with the reason for each. This is what a reviewer needs when the library upgrades.

## 8. Verify

- \`npm run build\` in \`packages/themes\`, then \`npm test\` and \`npm run monitoring:themes\` when names or values changed.
- Render a sample in each theme and state, and measure the pairs the adapter uses. Report any pair rated \`below-3\` or \`depends-on-surface\` in the catalog, ignoring disabled states.
- Check that every name in the adapter doc exists in the catalog. The catalog check already fails for \`--orchestra-*\` names that do not exist in the CSS; apply the same check to the names your adapter doc uses.
- Run \`npm run check:docs\` after any doc change.

## 9. Update the docs in the same change

- Add the adapter doc under \`packages/themes/guidance/adapters/\`, following web-css.md, and link it from [packages/themes/README.md](../../../packages/themes/README.md) (the guidance list) and from the adapters list in [AI-GUIDE.md](../../../packages/themes/guidance/AI-GUIDE.md).
- For a library adapter, add or update the MDX page in its Storybook \`src/docs/\` that explains the mapping, the gaps it covers, its fragile parts and the steps to adapt tokens to that stack. Keep repo-wide docs in \`packages/storybook-docs\` and AI-only guidance out of Storybook pages.
- Add the new adapter to [consumer-token-usage](../consumer-token-usage/SKILL.md) step 1 if it should be found when building components.
- Run the cross-file check from [monorepo-workflows](../monorepo-workflows/SKILL.md) for every file you changed.
- Add \`check:docs\` and the file list in \`scripts/check-docs-sync.mjs\` only if the new doc is a required source of truth. Do not add it by default.

## Output to produce

- The adapter doc or library adapter, with its name mapping, theme loading and state table.
- Gaps recorded and fragile parts listed.
- Verification run: build, tests, monitoring, and the rendered pairs measured, with any non-approved pair.
- Docs updated, and any platform or build change that needs the user's approval.
`})))()}function d(e){return p.jsxs(p.Fragment,{children:[p.jsx(n,{title:`Adapters/Writing an adapter`}),`
`,p.jsx(t,{children:m})]})}function f(e={}){let{wrapper:t}={...i(),...e.components};return t?p.jsx(t,{...e,children:p.jsx(d,{...e})}):d(e)}var p,m;function h(){return(h=e((()=>{p=o(),a(),r(),c(),u(),m=s(l.slice(l.indexOf(`---`,3)+3).trimStart(),`.github/skills/token-adapter/SKILL.md`)})))()}h();export{f as default,m as guide};