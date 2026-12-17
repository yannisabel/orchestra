# Orchestra Design System documentation

The official documentation for Orchestra, built as a private Storybook. It renders the repo's own Markdown (README, themes README, guidance, adapters, CLI, architecture and deployment docs), so the docs stay in sync with the source files.

## Pages

- **Introduction**: what Orchestra is and how it is organized.
- **Design tokens**: the token model (primitive and semantic tiers), the AI guidance for choosing tokens, and the semantic and primitive token pages (every token with its name, CSS variable and appearance in both themes).
- **Adapters**: the stack-agnostic web CSS adapter and how to write a new one.
- **Tools**: the design tokens CLI.
- **Infrastructure**: architecture, and how the Storybooks are deployed.

## Commands

```bash
npm run storybook:docs    # dev server on port 6007 (build tokens first)
npm run build:storybooks  # builds all Storybooks, including this one
```

The Storybook reads the generated theme CSS from `packages/themes/dist`, so run `npm run build` first.
