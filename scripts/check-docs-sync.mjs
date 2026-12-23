import fs from 'node:fs'
import path from 'node:path'

const repoRoot = process.cwd()
const expectedPackages = [
  '@orchestra-design-system/themes',
  '@orchestra-design-system/design-tokens-cli',
  '@orchestra-design-system/storybook-next-shadcn',
  '@orchestra-design-system/storybook-angular-material',
  '@orchestra-design-system/storybook-docs',
]

// Packages that were removed. Docs must not point to them any more.
const removedPackages = [
  'core',
  'react',
  'vue',
  'angular',
  'storybook',
  'icons-library',
]

const docs = [
  'README.md',
  'ARCHITECTURE.md',
  'WORKFLOWS.md',
  '.github/DEPLOYMENT.md',
  'AGENTS.md',
  'packages/themes/README.md',
  'packages/storybook-next-shadcn/README.md',
  'packages/storybook-angular-material/README.md',
  'packages/storybook-docs/README.md',
  'packages/themes/guidance/AI-GUIDE.md',
  'packages/themes/guidance/component-layer.md',
  'packages/design-tokens-cli/README.md',
  'packages/themes/guidance/adapters/web-css.md',
  ...fs
    .readdirSync(path.join(repoRoot, '.github/skills'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join('.github/skills', entry.name, 'SKILL.md')),
]

const issues = []

for (const doc of docs) {
  const filePath = path.join(repoRoot, doc)
  if (!fs.existsSync(filePath)) {
    issues.push(`Missing source-of-truth file: ${doc}`)
  }
}

for (const pkg of expectedPackages) {
  const pkgPath = path.join(repoRoot, 'packages')
  const names = fs
    .readdirSync(pkgPath)
    .map((name) => {
      const manifestPath = path.join(pkgPath, name, 'package.json')
      if (!fs.existsSync(manifestPath)) return null
      try {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
        return manifest.name
      } catch {
        return null
      }
    })
    .filter(Boolean)

  if (!names.includes(pkg)) {
    issues.push(`Package name missing from workspace: ${pkg}`)
  }
}

const removedPattern = new RegExp(
  `(?:@orchestra-design-system/|packages/)(?:${removedPackages.join('|')})(?![\\w-])`,
)
for (const doc of docs) {
  const filePath = path.join(repoRoot, doc)
  if (!fs.existsSync(filePath)) continue
  const match = fs.readFileSync(filePath, 'utf8').match(removedPattern)
  if (match) {
    issues.push(`${doc} mentions a removed package: ${match[0]}`)
  }
}

for (const name of removedPackages) {
  if (fs.existsSync(path.join(repoRoot, 'packages', name))) {
    issues.push(`Removed package still exists: packages/${name}`)
  }
}

const rootPkg = JSON.parse(
  fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'),
)
const scriptNames = Object.keys(rootPkg.scripts || {})
if (!scriptNames.includes('check:docs')) {
  issues.push('Root package.json is missing the check:docs script')
}

const readme = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8')
if (
  !readme.includes('Canonical repo references') ||
  !readme.includes('check:docs')
) {
  issues.push('README.md is missing the canonical docs or checks guidance')
}

const instructions = fs.readFileSync(path.join(repoRoot, 'AGENTS.md'), 'utf8')
if (
  !instructions.includes('source of truth') &&
  !instructions.includes('canonical source of truth')
) {
  issues.push(
    'AI instructions do not declare the repo docs as the canonical source of truth',
  )
}

if (issues.length > 0) {
  console.error('Documentation sync check failed:')
  for (const issue of issues) {
    console.error(`- ${issue}`)
  }
  process.exit(1)
}

console.log('Documentation sync check passed.')
