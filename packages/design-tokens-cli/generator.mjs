#!/usr/bin/env node
/**
 * Generates a consumer-owned, component-level token layer from Orchestra
 * semantic tokens, using the rules of the themes package.
 *
 * You say what kind of component you build (`--pattern action`) and give it a
 * name (`--name button`). The component tokens to create come from
 * `componentPatterns` in the catalog of the installed
 * `@orchestra-design-system/themes` package (a peer dependency). A component
 * token is a decision: it takes one semantic token out of a range of at least
 * two that makes sense for that setting (a button height is one of the size
 * steps), with a default from the pattern that you can change with
 * `--choose` or the prompt. A token that would only rename a semantic token is never
 * generated: for those the tool lists the semantic tokens to use directly.
 *
 * Component token paths are `<name>[.<variant>].<part>.<property>`.
 *
 * Usage (from a project that installed @orchestra-design-system/themes):
 *   npx design-tokens-cli --list
 *   npx design-tokens-cli --pattern action --explain
 *   npx design-tokens-cli --pattern action --name button --choose container.height=large
 *
 * Full documentation: README.md
 *
 * @module design-tokens-cli
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { basename, dirname, resolve } from 'node:path'
import {
  contrastRatio,
  parseColor,
} from '@orchestra-design-system/themes/contrast.mjs'
import { createTerminalIo } from './terminal.mjs'
import { fileURLToPath } from 'node:url'

const NAME_PATTERN = /^[a-z][a-z\d]*(?:-[a-z\d]+)*$/
const CATALOG_SPECIFIER = '@orchestra-design-system/themes/catalog.json'

/**
 * The prompts used by the wizard and the decisions: a list, a text line and a
 * log line.
 * @typedef {{
 *   select: (spec: { message: string, options: import('./terminal.mjs').Option[], initial?: number }) => Promise<string>,
 *   multiselect: (spec: { message: string, options: import('./terminal.mjs').Option[], checked?: boolean }) => Promise<string[]>,
 *   ask: (question: string) => Promise<string>,
 *   log: (message: string) => void,
 * }} Io
 */

/**
 * A component token: where it goes in the component, the semantic token it
 * aliases and its DTCG type. `variant` is missing for tokens shared by every
 * variant of a pattern.
 * @typedef {{
 *   variant?: string,
 *   path: string[],
 *   semantic: string,
 *   type: string,
 *   why?: string,
 * }} PatternToken
 */

/**
 * A component pattern resolved by the themes catalog.
 * @typedef {{
 *   id: string,
 *   summary: string,
 *   examples: string[],
 *   status: string,
 *   variants?: string[],
 *   tokens: PatternToken[],
 *   useDirectly: { variant?: string, prefix: string, for: string }[],
 *   gaps: string[],
 *   openQuestions: string[],
 * }} Pattern
 */

/**
 * @typedef {{
 *   componentPatterns?: Pattern[],
 *   gaps?: { id: string, description: string }[],
 *   tokens: { path: string, platforms?: { css?: { variable: string } } }[],
 * }} Catalog
 */

/** Finds the catalog of the themes package installed next to the project. */
const resolveCatalogPath = () => {
  try {
    return createRequire(resolve(process.cwd(), 'noop.js')).resolve(
      CATALOG_SPECIFIER,
    )
  } catch {
    try {
      return createRequire(import.meta.url).resolve(CATALOG_SPECIFIER)
    } catch {
      throw new Error(
        'Could not find @orchestra-design-system/themes. Install it in your project (npm install @orchestra-design-system/themes).',
      )
    }
  }
}

/** @returns {Catalog} */
export const readCatalog = (path = resolveCatalogPath()) => {
  if (!existsSync(path)) {
    throw new Error(
      `Token catalog not found at ${path}. In the Orchestra repository, build the themes package first (npm run build).`,
    )
  }
  const catalog = JSON.parse(readFileSync(path, 'utf8'))
  if (!catalog.componentPatterns) {
    throw new Error(
      'The installed @orchestra-design-system/themes has no component patterns. Update it to a recent version.',
    )
  }
  return catalog
}

/**
 * One line per pattern for `--list`.
 * @param {Pattern[]} patterns
 * @returns {string[]}
 */
export const listPatterns = (patterns) =>
  patterns.flatMap((pattern, index) => {
    const decisions = new Set(
      pattern.tokens
        .filter((token) => token.decision)
        .map((token) => token.path.join('.')),
    ).size
    const choices = new Set(pattern.useDirectly.map((item) => item.prefix)).size
    const lines = [pattern.id, `  ${pattern.summary}`]
    if (pattern.variants) {
      lines.push(`  Variants: ${pattern.variants.join(', ')}`)
    }
    if (pattern.examples.length) {
      lines.push(`  Examples: ${pattern.examples.join(', ')}`)
    }
    if (decisions) {
      lines.push(
        `  Decisions: ${decisions} component tokens to set (see --pattern ${pattern.id} --explain)`,
      )
    }
    if (choices) {
      const noun = choices === 1 ? 'semantic token' : 'semantic tokens'
      lines.push(
        `  Choices: ${choices} ${noun} to choose from (see --pattern ${pattern.id} --explain)`,
      )
    }
    return index === 0 ? lines : ['', ...lines]
  })

/**
 * Picks the pattern, the tokens of the chosen variants, and the option taken
 * for each decision (a component token with a range of semantic tokens).
 * `choices` maps a decision to an option: `container.height` applies to every
 * variant, `primary.container.padding-block` to one. Decisions left out take
 * the default of the pattern.
 * @param {{
 *   catalog: Catalog,
 *   pattern: string,
 *   variants?: string[],
 *   choices?: Record<string, string>,
 * }} options
 * @returns {{
 *   pattern: Pattern,
 *   entries: (PatternToken & { cssVariable?: string })[],
 *   decisions: { key: string, chosen: string, options: string[], byDefault: boolean, why?: string }[],
 *   useDirectly: Pattern['useDirectly'],
 * }}
 */
export const selectPattern = ({
  catalog,
  pattern: id,
  variants,
  choices = {},
}) => {
  const patterns = catalog.componentPatterns ?? []
  const pattern = patterns.find((item) => item.id === id)
  if (!pattern) {
    throw new Error(
      `Unknown pattern "${id}". Use one of: ${patterns.map((item) => item.id).join(', ')}.`,
    )
  }

  const chosen = variants ?? pattern.variants ?? []
  if (!pattern.variants && chosen.length > 0) {
    throw new Error(`Pattern ${id} has no variants. Remove --variant.`)
  }
  const unknown = chosen.filter((name) => !pattern.variants?.includes(name))
  if (unknown.length > 0) {
    throw new Error(
      `Unknown variants for ${id}: ${unknown.join(', ')}. Use: ${pattern.variants.join(', ')}.`,
    )
  }

  const cssVariables = new Map(
    catalog.tokens.map((token) => [token.path, token.platforms?.css?.variable]),
  )
  const keep = (item) => !item.variant || chosen.includes(item.variant)
  const kept = pattern.tokens.filter(keep)

  const keyOf = (token) =>
    [...(token.variant ? [token.variant] : []), ...token.path].join('.')
  const known = new Set(
    kept
      .filter((token) => token.decision)
      .flatMap((token) => [keyOf(token), token.path.join('.')]),
  )
  for (const key of Object.keys(choices)) {
    if (!known.has(key)) {
      throw new Error(
        `Unknown decision "${key}" for ${id}. Decisions: ${[...new Set(kept.filter((token) => token.decision).map((token) => token.path.join('.')))].join(', ') || 'none'}. Prefix one with a variant (for example primary.) to change that variant only.`,
      )
    }
  }

  const decisions = []
  const entries = kept.map((token) => {
    let { semantic } = token
    if (token.decision) {
      const label =
        choices[keyOf(token)] ??
        choices[token.path.join('.')] ??
        token.decision.default
      const option = token.decision.options.find((item) => item.label === label)
      const typed = isSemanticToken(catalog, label)
      if (!option && !typed) {
        throw new Error(
          `Unknown option "${label}" for ${token.path.join('.')}. Use: ${token.decision.options.map((item) => item.label).join(', ')}, or a semantic token name.`,
        )
      }
      semantic = option ? option.semantic : label
      decisions.push({
        key: keyOf(token),
        path: token.path.join('.'),
        ...(token.variant ? { variant: token.variant } : {}),
        chosen: label,
        options: token.decision.options.map((item) => item.label),
        byDefault: label === token.decision.default,
        ...(token.why ? { why: token.why } : {}),
      })
    }
    return { ...token, semantic, cssVariable: cssVariables.get(semantic) }
  })

  return {
    pattern,
    entries,
    decisions,
    useDirectly: pattern.useDirectly.filter(keep),
  }
}

const checkName = (value, label) => {
  if (!NAME_PATTERN.test(value)) {
    throw new Error(`Invalid ${label} "${value}". Use lowercase kebab-case.`)
  }
}

/**
 * @param {{
 *   entries: (PatternToken & { cssVariable?: string })[],
 *   name: string,
 *   format?: 'dtcg' | 'css',
 *   prefix?: string,
 * }} options
 * @returns {string}
 */
export const renderComponentTokens = ({
  entries,
  name,
  format = 'dtcg',
  prefix = '',
}) => {
  checkName(name, 'component name')
  if (prefix) checkName(prefix, 'prefix')
  const rootName = [prefix, name].filter(Boolean).join('-')
  const pathOf = ({ variant, path }) => [...(variant ? [variant] : []), ...path]

  if (format === 'css') {
    const lines = entries.map((entry) => {
      if (!entry.cssVariable) {
        throw new Error(`Catalog has no CSS variable for ${entry.semantic}.`)
      }
      return `  --${[rootName, ...pathOf(entry)].join('-')}: var(${entry.cssVariable});`
    })
    return `:root,\n:host,\n.orchestra-theme--light,\n.orchestra-theme--dark {\n${lines.join('\n')}\n}\n`
  }
  if (format !== 'dtcg') throw new Error(`Unknown format "${format}".`)

  const root = {}
  for (const entry of entries) {
    const path = pathOf(entry)
    let node = root
    for (const segment of path.slice(0, -1)) {
      node = node[segment] ??= {}
      if ('$value' in node) {
        throw new Error(
          `Token path conflict at ${[rootName, ...path].join('.')}`,
        )
      }
    }
    const leaf = path.at(-1)
    if (leaf in node) {
      throw new Error(`Token path conflict at ${[rootName, ...path].join('.')}`)
    }
    node[leaf] = { $type: entry.type, $value: `{${entry.semantic}}` }
  }
  return `${JSON.stringify(
    {
      $description:
        'Component tokens generated from Orchestra semantic tokens. Delete what the component does not need.',
      [rootName]: root,
    },
    null,
    2,
  )}\n`
}

/**
 * What the generator does not create, and what it decided: the options taken
 * for each decision, the semantic tokens to use directly and the known gaps.
 * @param {{
 *   pattern: Pattern,
 *   decisions: ReturnType<typeof selectPattern>['decisions'],
 *   useDirectly: Pattern['useDirectly'],
 *   catalog: Catalog,
 * }} options
 * @returns {string}
 */
export const describeRemainder = ({
  pattern,
  decisions = [],
  useDirectly,
  catalog,
}) => {
  const lines = []
  if (decisions.length > 0) {
    lines.push(
      'Decisions (set with --choose <decision>=<option>, or answer the prompt):',
    )
    for (const item of decisions) {
      lines.push(
        `  ${item.key} = ${item.chosen}  (${item.options.join(' | ')})${item.byDefault ? ', default' : ''}`,
      )
    }
  }
  if (useDirectly.length > 0) {
    lines.push(
      'Semantic tokens to choose from (no component token needed for these):',
    )
    for (const item of useDirectly) lines.push(`  ${item.prefix}  ${item.for}`)
  }
  const gaps = (catalog.gaps ?? []).filter((gap) =>
    pattern.gaps.includes(gap.id),
  )
  if (gaps.length > 0) {
    lines.push('Not covered by tokens yet (see gaps in the catalog):')
    for (const gap of gaps) lines.push(`  ${gap.id}  ${gap.description}`)
  }
  return lines.join('\n')
}

const parseArgs = (argv) => {
  const options = {}
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--list' || arg === '--help' || arg === '--explain') {
      options[arg.slice(2)] = true
    } else if (arg.startsWith('--')) {
      const value = argv[(i += 1)]
      if (value === undefined || value.startsWith('--')) {
        throw new Error(`Missing value for ${arg}`)
      }
      options[arg.slice(2)] = value
    } else throw new Error(`Unexpected argument: ${arg}`)
  }
  return options
}

const splitList = (value) => value?.split(',').map((item) => item.trim())

/** Parses `a.b=small,c.d=large` into `{ 'a.b': 'small', 'c.d': 'large' }`. */
export const parseChoices = (value) => {
  const choices = {}
  for (const item of splitList(value) ?? []) {
    const [key, option, ...extra] = item.split('=')
    if (!key || !option || extra.length > 0) {
      throw new Error(
        `Invalid --choose "${item}". Use <decision>=<option>, for example container.height=large.`,
      )
    }
    choices[key] = option
  }
  return choices
}

/**
 * Explains a pattern: its decisions with their ranges and defaults.
 * @param {ReturnType<typeof selectPattern> & { catalog: Catalog }} selection
 * @returns {string}
 */
export const describePattern = ({ pattern, decisions, catalog }) => {
  const lines = [`${pattern.id} - ${pattern.summary}`]
  if (pattern.variants) lines.push(`Variants: ${pattern.variants.join(', ')}`)

  const shown = new Set()
  const choices = decisions.filter((item) => {
    if (shown.has(item.path)) return false
    shown.add(item.path)
    return true
  })
  if (choices.length > 0) {
    lines.push(
      '',
      'Decisions (asked when you generate, or set with --choose <decision>=<option>):',
    )
    for (const item of choices) {
      lines.push(
        `  ${item.path}: ${item.options.join(' | ')}  (default ${item.chosen})`,
      )
      if (item.why) lines.push(`    ${item.why}`)
    }
  }
  const remainder = describeRemainder({
    pattern,
    decisions: [],
    useDirectly: pattern.useDirectly.filter(
      (item, index, all) =>
        all.findIndex((other) => other.prefix === item.prefix) === index,
    ),
    catalog,
  })
  if (remainder) lines.push('', remainder)
  if (pattern.openQuestions.length > 0) {
    lines.push('', 'Open questions:')
    for (const question of pattern.openQuestions) lines.push(`  ${question}`)
  }
  return lines.join('\n')
}

const HELP = `Usage: design-tokens-cli [options]
  --list                    List the component patterns you can generate for
  --pattern <id>            The kind of component, e.g. action, select (see --list)
  --explain                 With --pattern: show its decisions, ranges and defaults, then exit
  --name <name>             Your component name, lowercase kebab-case
  --choose <a=x,b=y>        Set decisions without the prompt (for scripts), e.g. container.height=large
  --variant <a,b>           Variants to generate (default: all variants of the pattern)
  --format <dtcg|css>       dtcg (default) or css custom properties
  --prefix <prefix>         Prefix for token names: CSS custom properties and the DTCG root key
  --out <file>              Write to a file instead of stdout
  --brand-template <name>   Write a brand template (JSON) with every semantic color at its current value, then exit
  --from <file>             Render a brand file (JSON) to CSS; the brand name is the file name, e.g. brand/acme.json

The pattern defines which tokens exist and the range of semantic tokens each
decision can take. You choose within the range; defaults come from the pattern.

Run with no options in a terminal to answer the questions one by one.

Examples:
  design-tokens-cli --list
  design-tokens-cli --pattern action --explain
  design-tokens-cli --pattern action --name button --choose container.height=large
  design-tokens-cli --pattern action --name button --variant primary --format css --prefix acme --out button.css
  design-tokens-cli --brand-template acme --out brand/acme.json
  design-tokens-cli --from brand/acme.json --out styles/brand.css

Docs: README of @orchestra-design-system/design-tokens-cli
`

/**
 * Is this a semantic token of the catalog? A decision can take one by name.
 * @param {Catalog} catalog
 * @param {string} path
 * @returns {boolean}
 */
const isSemanticToken = (catalog, path) =>
  catalog.tokens.some(
    (token) => token.tier === 'semantic' && token.path === path,
  )

const OTHER_TOKEN = '__other__'

/**
 * Asks each decision in turn with a list of the semantic tokens that fit. The
 * last entry lets the consumer type any semantic token name instead.
 * @param {{
 *   decisions: { key: string, chosen: string, options: string[] }[],
 *   catalog: Catalog,
 *   io: Io,
 * }} input
 * @returns {Promise<Record<string, string>>}
 */
export const askDecisions = async ({ decisions, catalog, io }) => {
  const choices = {}
  for (const item of decisions) {
    if (item.key in choices) continue
    const picked = await io.select({
      message: `${item.key}`,
      options: [
        ...item.options.map((option) => ({
          value: option,
          label: option,
          hint: option === item.chosen ? '(default)' : undefined,
        })),
        { value: OTHER_TOKEN, label: 'Other: type a semantic token name' },
      ],
      initial: Math.max(0, item.options.indexOf(item.chosen)),
    })
    if (picked !== OTHER_TOKEN) {
      choices[item.key] = picked
      continue
    }
    for (;;) {
      const typed = (await io.ask('Semantic token name')).trim()
      if (isSemanticToken(catalog, typed)) {
        choices[item.key] = typed
        break
      }
      io.log(`"${typed}" is not a semantic token. Try again.`)
    }
  }
  return choices
}

/**
 * The questions asked when the CLI runs without options in a terminal: the
 * pattern, the name, the prefix, the variants, the decisions, the format and
 * the output. Enter takes the default of each question.
 * @param {{
 *   catalog: Catalog,
 *   io: Io,

 *   name: string,
 *   variants?: string[],
 *   choices: Record<string, string>,
 *   format: 'dtcg' | 'css',
 *   prefix: string,
 *   out?: string,
 * }>}
 */
export const runWizard = async ({ catalog, io }) => {
  const goal = await io.select({
    message: 'What do you want to create?',
    options: [
      {
        value: 'component',
        label: 'Component-level design tokens',
        hint: 'Tokens for one kind of component, when the semantic tokens are not enough.',
      },
      {
        value: 'brand',
        label: 'Brand design token overrides',
        hint: 'Override semantic tokens to build your own brand.',
      },
    ],
  })
  if (goal === 'brand') {
    const brand = await runBrandWizard({ catalog, io })
    return brand && { brand }
  }

  const patterns = catalog.componentPatterns ?? []
  const id = await io.select({
    message: 'What kind of component do you build?',
    options: patterns.map((item) => ({
      value: item.id,
      label: item.id,
      hint: item.summary,
    })),
  })
  const pattern = patterns.find((item) => item.id === id)

  let name = ''
  while (!NAME_PATTERN.test(name)) {
    const examples = pattern.examples.length
      ? ` (${pattern.examples.join(', ')})`
      : ''
    name = (
      await io.ask(`Component name, lowercase kebab-case${examples}`)
    ).trim()
    if (!NAME_PATTERN.test(name)) {
      io.log(`Invalid name "${name}". Use lowercase kebab-case.`)
    }
  }

  let prefix = ''
  for (;;) {
    prefix = (
      await io.ask(
        'Prefix for token names, lowercase kebab-case (acme), Enter for none',
      )
    ).trim()
    if (prefix === '' || NAME_PATTERN.test(prefix)) break
    io.log(`Invalid prefix "${prefix}". Use lowercase kebab-case.`)
  }

  let variants
  if (pattern.variants) {
    const kept = await io.multiselect({
      message: 'Which variants do you need?',
      options: pattern.variants.map((value) => ({ value, label: value })),
    })
    if (kept.length < pattern.variants.length) variants = kept
  }

  const { decisions } = selectPattern({ catalog, pattern: id, variants })
  const choices = await askDecisions({ decisions, catalog, io })

  const format = await io.select({
    message: 'Output format',
    options: [
      { value: 'dtcg', label: 'dtcg', hint: 'DTCG JSON, for Style Dictionary' },
      { value: 'css', label: 'css', hint: 'CSS custom properties' },
    ],
  })

  const extension = format === 'css' ? 'css' : 'json'
  const out = (
    await io.ask(
      `Type a ${extension} file path (e.g. src/${name}.${extension}), or leave empty to print in the terminal`,
    )
  ).trim()

  return {
    pattern: id,
    name,
    variants,
    choices,
    format,
    prefix,
    out: out || undefined,
  }
}

const BRAND_THEMES = ['light', 'dark']
const TEXT_AA = 4.5

const isOpaqueColor = (value) => parseColor(value)?.a === 1

const askColor = async (io, path, theme, current) => {
  for (;;) {
    const answer = (
      await io.ask(`${path} (${theme}), hex color, Enter to keep ${current}`)
    ).trim()
    if (answer === '') return current
    if (isOpaqueColor(answer)) return answer
    io.log(
      `Invalid color "${answer}". Use an opaque hex value such as #1a2b3c.`,
    )
  }
}

/**
 * Asks for a brand name, the semantic color tokens to override (by role group,
 * with a color per theme) and whether to run the color contrast gate.
 * Only the tokens that change are kept: the others inherit from the theme.
 * @param {{ catalog: Catalog, io: Io }} input
 * @returns {Promise<{ brand: string, overrides: Record<string, Partial<Record<'light' | 'dark', string>>>, contrast: boolean, out?: string } | null>}
 */
export const runBrandWizard = async ({ catalog, io }) => {
  let brand = ''
  while (!NAME_PATTERN.test(brand)) {
    brand = (await io.ask('Brand name, lowercase kebab-case (acme)')).trim()
    if (!NAME_PATTERN.test(brand)) {
      io.log(`Invalid brand name "${brand}". Use lowercase kebab-case.`)
    }
  }

  const tokens = catalog.tokens.filter(
    (token) =>
      token.tier === 'semantic' &&
      token.type === 'color' &&
      token.exported &&
      token.group,
  )
  const groups = [...new Set(tokens.map((token) => token.group))]
  const selectedGroups = await io.multiselect({
    message: 'Which semantic groups do you want to override?',
    checked: false,
    options: groups.map((id) => ({
      value: id,
      label: id,
      hint: catalog.groups?.find((item) => item.id === id)?.summary,
    })),
  })
  const candidates = tokens.filter((token) =>
    selectedGroups.includes(token.group),
  )
  const picked = await io.multiselect({
    message: 'Which tokens do you want to override?',
    checked: false,
    options: candidates.map((token) => ({
      value: token.path,
      label: token.path,
      hint: `${token.group}, light ${token.values.light}, dark ${token.values.dark}`,
    })),
  })

  const overrides = {}
  for (const path of picked) {
    const token = candidates.find((item) => item.path === path)
    for (const theme of BRAND_THEMES) {
      const current = token.values[theme]
      const value = await askColor(io, path, theme, current)
      if (value !== current) {
        overrides[path] = { ...overrides[path], [theme]: value }
      }
    }
  }

  if (Object.keys(overrides).length === 0) {
    io.log('No token changed, so there is nothing to write.')
    return null
  }

  const gate = await io.select({
    message: 'Run the color contrast gate on your overrides?',
    options: [
      {
        value: 'check',
        label: 'Yes, use the color contrast gate (recommended)',
        hint: 'Stops the output when a text or border color that uses an overridden token fails WCAG contrast.',
      },
      {
        value: 'skip',
        label: 'No, I check the contrast myself',
        hint: 'The overrides are written as they are.',
      },
    ],
  })

  const out = (
    await io.ask(
      `Type a file path: .css for CSS or .json for a brand file (e.g. src/${brand}.css, brand/${brand}.json), or leave empty to print CSS in the terminal`,
    )
  ).trim()

  return {
    brand,
    overrides,
    contrast: gate === 'check',
    out: out || undefined,
  }
}

/**
 * Renders the overrides as CSS. A theme block selects `.orchestra-theme--<theme>`
 * and `.orchestra-brand--<brand>` on the same element, so it wins over the
 * theme's own values, which stay in place for every token not listed.
 * @param {{ brand: string, overrides: Record<string, Partial<Record<'light' | 'dark', string>>>, catalog: Catalog }} input
 * @returns {string}
 */
export const renderBrandCss = ({ brand, overrides, catalog }) => {
  const variables = cssVariables(catalog)
  return BRAND_THEMES.map((theme) => {
    const lines = Object.entries(overrides)
      .filter(([, values]) => values[theme] !== undefined)
      .map(([path, values]) => `  ${variables.get(path)}: ${values[theme]};`)
    if (lines.length === 0) return ''
    return `.orchestra-theme--${theme}.orchestra-brand--${brand} {\n${lines.join('\n')}\n}\n`
  })
    .filter(Boolean)
    .join('\n')
}

/**
 * Renders the overrides as a brand file: `palette` (empty here, the site's own
 * raw colors), and one map per theme from CSS custom property to value. This is
 * the shape read by a project's brand build, which writes the CSS.
 * @param {{ overrides: Record<string, Partial<Record<'light' | 'dark', string>>>, catalog: Catalog }} input
 * @returns {string}
 */
export const renderBrandJson = ({ overrides, catalog }) => {
  const variables = cssVariables(catalog)
  const brand = { palette: {} }
  for (const theme of BRAND_THEMES) {
    brand[theme] = Object.fromEntries(
      Object.entries(overrides)
        .filter(([, values]) => values[theme] !== undefined)
        .map(([path, values]) => [variables.get(path), values[theme]]),
    )
  }
  return `${JSON.stringify(brand, null, 2)}\n`
}

/**
 * Renders a brand file to CSS. The `palette` goes on `:root`, and each theme
 * map becomes a block that selects `.orchestra-theme--<theme>` and
 * `.orchestra-brand--<brand>`. Every theme key must be a CSS variable of the
 * catalog, so a misspelled token fails instead of being ignored.
 * @param {{ brandFile: { palette?: Record<string, string>, light?: Record<string, string>, dark?: Record<string, string> }, brand: string, source: string, catalog: Catalog }} input
 * @returns {string}
 */
export const renderBrandFileCss = ({ brandFile, brand, source, catalog }) => {
  const known = new Set(cssVariables(catalog).values())
  const declarations = (entries, label, check) =>
    Object.entries(entries).map(([variable, value]) => {
      if (!check(variable)) {
        throw new Error(`Invalid ${label} in ${source}: ${variable}`)
      }
      if (typeof value !== 'string' || value.trim() === '') {
        throw new Error(`Missing value for ${variable} in ${source}`)
      }
      return `  ${variable}: ${value};`
    })

  const blocks = []
  const palette = declarations(
    brandFile.palette ?? {},
    'palette variable',
    (variable) => variable.startsWith('--'),
  )
  if (palette.length > 0) blocks.push(`:root {\n${palette.join('\n')}\n}`)

  for (const theme of BRAND_THEMES) {
    const lines = declarations(
      brandFile[theme] ?? {},
      `${theme} token`,
      (variable) => known.has(variable),
    )
    if (lines.length > 0) {
      blocks.push(
        `.orchestra-theme--${theme}.orchestra-brand--${brand} {\n${lines.join('\n')}\n}`,
      )
    }
  }

  return [
    `/* Generated by design-tokens-cli from ${source}. Do not edit by hand. */`,
    ...blocks,
    '',
  ].join('\n\n')
}

const cssVariables = (catalog) =>
  new Map(
    catalog.tokens.map((token) => [token.path, token.platforms?.css?.variable]),
  )

/**
 * Renders a brand template: every exported semantic color token, with its
 * current light and dark values, as a brand file. Edit the values that change.
 * @param {{ catalog: Catalog }} input
 * @returns {string}
 */
export const renderBrandTemplate = ({ catalog }) => {
  const overrides = Object.fromEntries(
    catalog.tokens
      .filter(
        (token) =>
          token.tier === 'semantic' &&
          token.type === 'color' &&
          token.exported &&
          token.group,
      )
      .map((token) => [
        token.path,
        { light: token.values.light, dark: token.values.dark },
      ]),
  )
  return renderBrandJson({ overrides, catalog })
}

/**
 * Re-rates the catalog's contrast pairs that use an overridden token, with the
 * overridden colors, per theme. Pairs with a semi-transparent color are skipped,
 * as the catalog does: they depend on the surface behind them.
 * @param {{ catalog: Catalog, overrides: Record<string, Partial<Record<'light' | 'dark', string>>> }} input
 * @returns {{ foreground: string, background: string, theme: string, ratio: number, required: number }[]}
 */
export const findContrastFailures = ({ catalog, overrides }) => {
  const byPath = new Map(catalog.tokens.map((token) => [token.path, token]))
  const colorOf = (path, theme) =>
    parseColor(
      overrides[path]?.[theme] ?? byPath.get(path)?.values[theme] ?? '',
    )
  const pairs = [
    ...catalog.contrast.map((pair) => ({
      foreground: pair.foreground,
      background: pair.background,
      required: TEXT_AA,
    })),
    ...(catalog.contrastOnSurface ?? []).map((pair) => ({
      foreground: pair.foreground,
      background: pair.surface,
      required: pair.required,
    })),
  ].filter(
    (pair) => pair.foreground in overrides || pair.background in overrides,
  )

  const failures = []
  for (const pair of pairs) {
    for (const theme of BRAND_THEMES) {
      const foreground = colorOf(pair.foreground, theme)
      const background = colorOf(pair.background, theme)
      if (!foreground || !background || foreground.a < 1 || background.a < 1) {
        continue
      }
      const ratio = contrastRatio(foreground, background)
      if (ratio < pair.required) {
        failures.push({
          ...pair,
          theme,
          ratio: Math.round(ratio * 100) / 100,
        })
      }
    }
  }
  return failures
}

/**
 * Writes the generated output to a file, or prints it.
 * @param {string} output
 * @param {string} [out]
 */
const writeOutput = (output, out) => {
  if (out) {
    mkdirSync(dirname(resolve(out)), { recursive: true })
    writeFileSync(out, output)
    console.log(`Written to ${out}`)
  } else process.stdout.write(output)
}

/**
 * Writes the brand overrides, unless the contrast gate is on and a pair that
 * uses an overridden token fails. Then nothing is written.
 * @param {{ catalog: Catalog, brand: string, overrides: Record<string, any>, contrast: boolean, out?: string }} input
 */
const generateBrand = ({ catalog, brand, overrides, contrast, out }) => {
  if (contrast) {
    const failures = findContrastFailures({ catalog, overrides })
    if (failures.length > 0) {
      console.error(
        'Contrast gate failed, nothing was written. Pick other colors and run again, or skip the gate:',
      )
      for (const failure of failures) {
        console.error(
          `- ${failure.foreground} on ${failure.background} (${failure.theme}): ${failure.ratio}:1, needs ${failure.required}:1`,
        )
      }
      process.exitCode = 1
      return
    }
  }
  const output = out?.endsWith('.json')
    ? renderBrandJson({ overrides, catalog })
    : renderBrandCss({ brand, overrides, catalog })
  writeOutput(output, out)
}

/**
 * Generates the component tokens of a pattern, to a file or to stdout, and
 * prints the notes.
 * @param {{
 *   catalog: Catalog,
 *   pattern: string,
 *   name: string,
 *   variants?: string[],
 *   choices?: Record<string, string>,
 *   format?: 'dtcg' | 'css',
 *   prefix?: string,
 *   out?: string,
 * }} options
 */
const generate = ({
  catalog,
  pattern,
  name,
  variants,
  choices = {},
  format,
  prefix,
  out,
}) => {
  const selection = selectPattern({ catalog, pattern, variants, choices })
  const remainder = describeRemainder({ ...selection, catalog })

  if (selection.entries.length === 0) {
    console.log(
      `The ${selection.pattern.id} pattern needs no component tokens: use the semantic tokens directly.`,
    )
    if (remainder) console.log(remainder)
    return
  }

  const output = renderComponentTokens({
    entries: selection.entries,
    name,
    format,
    prefix,
  })
  writeOutput(output, out)
  // Notes go to stderr so the generated tokens can be piped.
  if (remainder) console.error(`\n${remainder}`)
}

const main = async () => {
  const options = parseArgs(process.argv.slice(2))
  const noOptions = Object.keys(options).length === 0
  const interactive = noOptions && process.stdin.isTTY
  if (options.help || (noOptions && !interactive)) {
    console.log(HELP)
    return
  }

  const catalog = readCatalog()
  if (options.from) {
    const name = basename(options.from, '.json')
    checkName(name, 'brand file name')
    const brandFile = JSON.parse(readFileSync(options.from, 'utf8'))
    writeOutput(
      renderBrandFileCss({
        brandFile,
        brand: name,
        source: basename(options.from),
        catalog,
      }),
      options.out,
    )
    return
  }
  if (options['brand-template']) {
    checkName(options['brand-template'], 'brand name')
    writeOutput(renderBrandTemplate({ catalog }), options.out)
    return
  }
  if (interactive) {
    const answers = await runWizard({ catalog, io: createTerminalIo() })
    if (answers?.brand) generateBrand({ catalog, ...answers.brand })
    else if (answers) generate({ catalog, ...answers })
    return
  }

  if (options.list) {
    for (const line of listPatterns(catalog.componentPatterns)) {
      console.log(line)
    }
    return
  }
  if (options.explain) {
    if (!options.pattern) throw new Error('--explain needs --pattern <id>.')
    console.log(
      describePattern({
        ...selectPattern({
          catalog,
          pattern: options.pattern,
          variants: splitList(options.variant),
        }),
        catalog,
      }),
    )
    return
  }
  if (!options.pattern || !options.name) {
    throw new Error(
      'Both --pattern and --name are needed. Use --list to see the patterns.',
    )
  }
  checkName(options.name, 'component name')

  const base = {
    catalog,
    pattern: options.pattern,
    variants: splitList(options.variant),
  }
  let choices = parseChoices(options.choose)
  if (!options.choose && process.stdin.isTTY) {
    const { decisions } = selectPattern(base)
    choices = await askDecisions({
      decisions,
      catalog,
      io: createTerminalIo(),
    })
  }

  generate({
    ...base,
    name: options.name,
    choices,
    format: options.format,
    prefix: options.prefix,
    out: options.out,
  })
}

// argv[1] is a symlink when run through node_modules/.bin, so compare real paths.
if (
  process.argv[1] &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    await main()
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
