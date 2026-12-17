// Rewrites relative Markdown links so they open the matching Storybook page.
// Links to files that have no docs page point to the file on GitHub.

const REPO_BLOB_URL = 'https://github.com/yannisabel/orchestra/blob/main/'

// Repo-relative Markdown file -> Storybook story id of the page that renders it.
const PAGE_IDS: Record<string, string> = {
  'README.md': 'introduction--docs',
  'packages/themes/README.md': 'design-tokens-overview--docs',
  'packages/themes/guidance/AI-GUIDE.md': 'design-tokens-guidance--docs',
  'packages/themes/guidance/component-layer.md':
    'design-tokens-component-layer--docs',
  'packages/themes/guidance/adapters/web-css.md': 'adapters-web-css--docs',
  'packages/design-tokens-cli/README.md': 'tools-design-tokens-cli--docs',
  'ARCHITECTURE.md': 'infrastructure-architecture--docs',
  '.github/DEPLOYMENT.md': 'infrastructure-deployment--docs',
  '.github/skills/token-adapter/SKILL.md': 'adapters-writing-an-adapter--docs',
}

const resolvePath = (sourcePath: string, target: string) => {
  const segments = sourcePath.split('/').slice(0, -1)
  for (const part of target.split('/')) {
    if (part === '..') segments.pop()
    else if (part !== '.' && part !== '') segments.push(part)
  }
  return segments.join('/')
}

// `sourcePath` is the repo-relative path of the Markdown file being rendered.
export const resolveDocLinks = (markdown: string, sourcePath: string) =>
  markdown.replace(
    /\]\((?!https?:|mailto:|#)([^)\s]+?\.md)(#[^)\s]*)?\)/g,
    (_match, target: string, hash: string = '') => {
      const path = resolvePath(sourcePath, target)
      const id = PAGE_IDS[path]
      return id ? `](?path=/docs/${id})` : `](${REPO_BLOB_URL}${path}${hash})`
    },
  )
