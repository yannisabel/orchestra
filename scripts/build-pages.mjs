import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'

// Assembles the GitHub Pages site in ./pages from the two built Storybooks
// and the landing page. Run `npm run build:storybooks` first (or use
// `npm run build:pages`, which does both).
const repoRoot = process.cwd()
const out = path.join(repoRoot, 'pages')

const storybooks = [
  ['storybook-next-shadcn', 'next-shadcn'],
  ['storybook-angular-material', 'angular-material'],
  ['storybook-docs', 'docs'],
]

rmSync(out, { recursive: true, force: true })
mkdirSync(out)
cpSync(
  path.join(repoRoot, '.github/pages/index.html'),
  path.join(out, 'index.html'),
)

for (const [pkg, destination] of storybooks) {
  const built = path.join(repoRoot, 'packages', pkg, 'storybook-static')
  if (!existsSync(built)) {
    console.error(`Missing ${built}. Build the Storybooks first.`)
    process.exit(1)
  }
  cpSync(built, path.join(out, destination), { recursive: true })
}

console.log(`Pages site written to ${path.relative(repoRoot, out)}/`)
