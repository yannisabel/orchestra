/**
 * Builds the Orchestra token catalog: every token with its resolved value per
 * theme, plus the usage guidance from `guidance/token-groups.json`.
 *
 * Reads `dist/css` (to check CSS names), so run `build.mjs` first. Writes
 * `dist/catalog.json` and exits with an error when guidance and tokens drift.
 *
 * Usage: `npm run catalog` in packages/themes.
 *
 * @module catalog
 */
import StyleDictionary from 'style-dictionary'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { PREFIX, toCssVariable } from './token-names.mjs'
import { contrastRatio, parseColor } from './contrast.mjs'

const ROOT = dirname(fileURLToPath(import.meta.url))
const THEMES = ['light', 'dark']
const GUIDANCE_DIR = resolve(ROOT, 'guidance')
const GROUPS_PATH = resolve(GUIDANCE_DIR, 'token-groups.json')
const PATTERNS_PATH = resolve(GUIDANCE_DIR, 'component-patterns.json')
const OUTPUT_PATH = resolve(ROOT, 'dist/catalog.json')
const STATUSES = new Set(['draft', 'reviewed'])
const TEXT_AA = 4.5
const NON_TEXT_AA = 3

/**
 * @typedef {{
 *   path: string,
 *   tier: 'primitive' | 'semantic',
 *   type: string,
 *   exported: boolean,
 *   values: Record<string, string>,
 *   aliases: Record<string, string | null>,
 * }} CatalogToken
 */

const tierOf = (filePath) =>
  basename(filePath).startsWith('primitive') ? 'primitive' : 'semantic'

/**
 * Resolves every token for each theme through Style Dictionary.
 * @returns {Promise<CatalogToken[]>}
 */
export const loadTokens = async () => {
  /** @type {Map<string, CatalogToken>} */
  const tokens = new Map()

  for (const theme of THEMES) {
    const sd = new StyleDictionary({
      source: [
        resolve(ROOT, 'tokens/primitive.json'),
        resolve(ROOT, `tokens/semantic.${theme}.json`),
      ],
      log: { verbosity: 'silent' },
      platforms: { css: { transformGroup: 'css' } },
    })

    const walk = (node) => {
      for (const [key, child] of Object.entries(node)) {
        if (key.startsWith('$') || !child || typeof child !== 'object') continue
        if (!('$value' in child)) {
          walk(child)
          continue
        }
        const path = child.path.join('.')
        const tier = tierOf(child.filePath)
        const entry = tokens.get(path) ?? {
          path,
          tier,
          type: child.$type,
          exported: tier !== 'primitive',
          values: {},
          aliases: {},
        }
        const original = child.original?.$value
        const alias =
          typeof original === 'string' ? original.match(/^\{(.+)\}$/) : null
        entry.values[theme] = String(child.$value)
        entry.aliases[theme] = alias ? alias[1] : null
        tokens.set(path, entry)
      }
    }
    walk(await sd.exportPlatform('css'))
  }

  return [...tokens.values()]
}

/**
 * @param {string} path
 * @param {string} prefix
 * @returns {boolean} Whether `prefix` matches whole path segments at the start of `path`.
 */
export const matchesPrefix = (path, prefix) =>
  path === prefix || path.startsWith(`${prefix}.`)

/**
 * Finds the group with the longest matching prefix, so a specific group can
 * carve an exception out of a broader one.
 * @param {string} path
 * @param {Array<{ id: string, match: string[] }>} groups
 */
export const findGroup = (path, groups) => {
  let best
  let bestLength = -1
  for (const group of groups) {
    for (const prefix of group.match) {
      if (matchesPrefix(path, prefix) && prefix.length > bestLength) {
        best = group
        bestLength = prefix.length
      }
    }
  }
  return best
}

const rate = (ratio) =>
  ratio >= TEXT_AA ? 'meets-4.5' : ratio >= NON_TEXT_AA ? 'meets-3' : 'below-3'

// Text colors for highlighted syntax: `content.<role>`, rated on the default container.
const SYNTAX_ROLES = [
  'comment',
  'keyword',
  'string',
  'number',
  'function',
  'attribute',
]

/**
 * Pairs every `...content.<state>` color with the `...container.<state>`
 * sibling and rates the contrast per theme. Muted text has no container of its
 * own, so it is rated on the default and hover containers of its
 * variant. Syntax roles (keyword, string, and so on) are rated on the default
 * container. Transparent containers are skipped: their content is rated against
 * the page and raised surfaces by {@link buildSurfacePairs}.
 * @param {CatalogToken[]} tokens
 */
export const buildContrastPairs = (tokens) => {
  const byPath = new Map(tokens.map((token) => [token.path, token]))
  const pairs = []

  for (const token of tokens) {
    if (token.tier !== 'semantic' || token.type !== 'color') continue
    const segments = token.path.split('.')
    const contentIndex = segments.lastIndexOf('content')
    if (contentIndex === -1) continue
    const state = segments.at(-1)
    const containerPath = (word, name) =>
      [
        ...segments.slice(0, contentIndex),
        word,
        ...segments.slice(contentIndex + 1, -1),
        name,
      ].join('.')
    const backgroundPath = (name) =>
      byPath.has(containerPath('container', name))
        ? containerPath('container', name)
        : containerPath('surface', name)

    const backgrounds = (
      byPath.has(backgroundPath(state))
        ? [state]
        : state === 'muted'
          ? ['default', 'hover']
          : SYNTAX_ROLES.includes(state)
            ? ['default']
            : []
    )
      .map((name) => ({ name, token: byPath.get(backgroundPath(name)) }))
      .filter(({ token: background }) => background)

    for (const { name, token: background } of backgrounds) {
      if (!isOpaque(background)) continue
      const themes = {}
      for (const theme of THEMES) {
        const fg = parseColor(token.values[theme])
        const bg = parseColor(background.values[theme])
        if (!fg || !bg || fg.a < 1) {
          themes[theme] = { ratio: null, rating: 'depends-on-surface' }
          continue
        }
        const ratio = Math.round(contrastRatio(fg, bg) * 100) / 100
        themes[theme] = { ratio, rating: rate(ratio) }
      }
      pairs.push({
        foreground: token.path,
        background: background.path,
        state: name === state ? state : `${state} on ${name}`,
        themes,
      })
    }
  }
  return pairs
}

const SURFACES = [
  'color.global.page.container.default',
  'color.global.raised.container.default',
]

const isOpaque = (token) =>
  THEMES.every((theme) => parseColor(token.values[theme])?.a === 1)

/**
 * Rates text and borders against the page and raised surfaces, per theme.
 * Filled action text sits on its own opaque container and is rated by
 * {@link buildContrastPairs}, so it is skipped here. Text with a transparent
 * or missing container, feedback and global text, and every border are rated.
 * Text needs 4.5:1; borders need 3:1.
 * @param {CatalogToken[]} tokens
 */
export const buildSurfacePairs = (tokens) => {
  const byPath = new Map(tokens.map((token) => [token.path, token]))
  const surfaces = SURFACES.map((path) => byPath.get(path)).filter(Boolean)
  const pairs = []

  for (const token of tokens) {
    if (token.tier !== 'semantic' || token.type !== 'color') continue
    const segments = token.path.split('.')
    const contentIndex = segments.lastIndexOf('content')
    const kind = segments.includes('border')
      ? 'border'
      : contentIndex === -1
        ? null
        : 'text'
    if (!kind) continue
    // Syntax colors only sit on the code surface and are rated by buildContrastPairs.
    if (kind === 'text' && SYNTAX_ROLES.includes(segments.at(-1))) continue

    const sibling =
      contentIndex === -1
        ? undefined
        : byPath.get(segments.with(contentIndex, 'container').join('.'))
    const filled =
      ['action', 'edition'].includes(segments[1]) ||
      (segments[1] === 'global' && !['page', 'raised'].includes(segments[2]))
    if (kind === 'text' && filled) {
      // Global variants (such as inverse muted and highlight) may lack a container of their own: use the default one.
      const fillSibling =
        sibling ??
        (segments[1] === 'global'
          ? byPath.get(
              [...segments.slice(0, contentIndex), 'container', 'default'].join(
                '.',
              ),
            )
          : undefined)
      if (fillSibling && isOpaque(fillSibling)) continue
    }

    for (const surface of surfaces) {
      const sameVariant =
        segments.slice(0, 3).join('.') ===
        surface.path.split('.').slice(0, 3).join('.')
      // A structural pair in buildContrastPairs already rates this text.
      if (kind === 'text' && sameVariant && sibling) continue

      const themes = {}
      for (const theme of THEMES) {
        const fg = parseColor(token.values[theme])
        const bg = parseColor(surface.values[theme])
        if (!fg || !bg || fg.a < 1 || bg.a < 1) {
          themes[theme] = { ratio: null, rating: 'depends-on-surface' }
          continue
        }
        const ratio = Math.round(contrastRatio(fg, bg) * 100) / 100
        themes[theme] = { ratio, rating: rate(ratio) }
      }
      pairs.push({
        foreground: token.path,
        surface: surface.path,
        kind,
        required: kind === 'text' ? TEXT_AA : NON_TEXT_AA,
        themes,
      })
    }
  }
  return pairs
}

/**
 * Expands the component pattern rules against the semantic tokens.
 *
 * A component token only exists when it is a decision: it takes one semantic
 * token out of a range of at least two (`range`), with a recommended
 * `default`. The options must differ in exactly one segment (for example the
 * size step), and each option is labeled with that segment. A single mapping
 * from one semantic token would only rename it, so it is not allowed: such
 * tokens are used directly (`useDirectly`).
 *
 * `{variant}` in a range or default is filled with each variant of the
 * pattern and the component token gets that variant in its path. A range
 * without `{variant}` is one decision shared by every variant. A variant that
 * has none of the options is skipped.
 * @param {{ patterns: any[], tokens: CatalogToken[], gapIds: Set<string> }} input
 * @returns {{ resolved: any[], issues: string[] }}
 */
export const resolveComponentPatterns = ({ patterns, tokens, gapIds }) => {
  const issues = []
  const resolved = []
  const semantic = tokens.filter((token) => token.tier === 'semantic')
  const ids = new Set()
  const placeholderOf = (segment) => /^\{([a-z-]+)\}$/.exec(segment)?.[1]
  const names = (template) =>
    template.split('.').map(placeholderOf).filter(Boolean)

  for (const pattern of patterns) {
    const label = `Pattern ${pattern.id}`
    if (ids.has(pattern.id)) issues.push(`Duplicate pattern id: ${pattern.id}`)
    ids.add(pattern.id)
    for (const field of ['summary', 'examples']) {
      if (!pattern[field]) issues.push(`${label} is missing ${field}`)
    }
    for (const gap of pattern.gaps ?? []) {
      if (!gapIds.has(gap)) issues.push(`${label} names an unknown gap: ${gap}`)
    }

    const variants = pattern.variants?.length ? pattern.variants : [undefined]
    const entries = []
    const seen = new Set()

    for (const rule of pattern.tokens ?? []) {
      // A range rule is a decision: the consumer picks one of the listed
      // semantic tokens, and `default` is the rule's recommendation.
      if (rule.range) {
        const usesVariant = rule.range.some((template) =>
          template.includes('{variant}'),
        )
        if (!rule.to || names(rule.to).length > 0 || !rule.default) {
          issues.push(
            `${label} range rule ${rule.to}: needs a to without placeholders and a default`,
          )
          continue
        }
        if (rule.range.length < 2) {
          issues.push(
            `${label} range rule ${rule.to}: a range needs at least two options, otherwise the token only renames a semantic token`,
          )
          continue
        }
        if (!rule.range.includes(rule.default)) {
          issues.push(
            `${label} range rule ${rule.to}: default must be one of the range`,
          )
          continue
        }
        if (usesVariant && !pattern.variants?.length) {
          issues.push(`${label} uses {variant} but has no variants`)
          continue
        }

        let matched = false
        const issuesBefore = issues.length
        for (const variant of usesVariant ? variants : [undefined]) {
          const options = rule.range.map((template) => {
            const path = template.replace('{variant}', variant ?? '')
            return {
              template,
              token: semantic.find((item) => item.path === path),
            }
          })
          if (options.every((option) => !option.token)) continue
          const missing = options.find((option) => !option.token)
          if (missing) {
            issues.push(
              `${label} range option ${missing.template} does not exist${variant ? ` for ${variant}` : ''}`,
            )
            continue
          }
          const split = options.map((option) => option.token.path.split('.'))
          const differing = split[0]
            .map((_, index) => index)
            .filter((index) => new Set(split.map((s) => s[index])).size > 1)
          if (
            split.some((s) => s.length !== split[0].length) ||
            differing.length !== 1
          ) {
            issues.push(
              `${label} range rule ${rule.to}: options must differ in exactly one segment`,
            )
            continue
          }
          if (new Set(options.map((option) => option.token.type)).size > 1) {
            issues.push(
              `${label} range rule ${rule.to}: options must have the same type`,
            )
            continue
          }

          matched = true
          const labelOf = (option) => option.token.path.split('.')[differing[0]]
          const chosen = options.find(
            (option) => option.template === rule.default,
          )
          const path = rule.to.split('.')
          const key = [variant, ...path].filter(Boolean).join('.')
          if (seen.has(key)) {
            issues.push(`${label} maps two rules to ${key}`)
            continue
          }
          seen.add(key)
          entries.push({
            ...(variant ? { variant } : {}),
            path,
            semantic: chosen.token.path,
            type: chosen.token.type,
            decision: {
              options: options.map((option) => ({
                label: labelOf(option),
                semantic: option.token.path,
              })),
              default: labelOf(chosen),
            },
            ...(rule.why ? { why: rule.why } : {}),
          })
        }
        // A rule that already reported a problem is not also reported as unmatched.
        if (!matched && issues.length === issuesBefore) {
          issues.push(
            `${label} range rule ${rule.to} matches no semantic token`,
          )
        }
        continue
      }

      issues.push(
        `${label} rule ${rule.to ?? '?'} has no range: a single mapping only renames a semantic token, so use it directly (useDirectly) or give the decision a range of at least two`,
      )
    }

    const useDirectly = []
    for (const item of pattern.useDirectly ?? []) {
      let matched = false
      for (const variant of variants) {
        const prefix = item.from.replace('{variant}', variant ?? '')
        if (
          semantic.some(
            (token) =>
              token.path === prefix || token.path.startsWith(`${prefix}.`),
          )
        ) {
          matched = true
          useDirectly.push({
            ...(variant ? { variant } : {}),
            prefix,
            for: item.for,
          })
        }
      }
      if (!matched) {
        issues.push(
          `${label} useDirectly ${item.from} matches no semantic token`,
        )
      }
    }

    resolved.push({
      id: pattern.id,
      summary: pattern.summary,
      examples: pattern.examples,
      status: pattern.status ?? 'draft',
      ...(pattern.variants?.length ? { variants: pattern.variants } : {}),
      tokens: entries,
      useDirectly,
      gaps: pattern.gaps ?? [],
      openQuestions: pattern.openQuestions ?? [],
    })
  }
  return { resolved, issues }
}

/**
 * Names that appear as `--orchestra-*` in a document, ignoring partial
 * prefixes such as `--orchestra-` or `--orchestra-color-`.
 * @param {string} text
 * @returns {string[]}
 */
export const findCssVariableMentions = (text) => [
  ...new Set(text.match(/--orchestra-[a-z\d]+(?:-[a-z\d]+)*(?![\w-])/g) ?? []),
]

/**
 * Lists problems between tokens, guidance, and generated CSS.
 * @param {{
 *   tokens: CatalogToken[],
 *   guidance: { groups: any[], gaps?: any[] },
 *   patterns?: any[],
 *   cssVariables: Set<string> | null,
 *   documents: Record<string, string>,
 * }} input
 * @returns {string[]}
 */
export const validate = ({
  tokens,
  guidance,
  patterns = [],
  cssVariables,
  documents,
}) => {
  const issues = []
  const { groups } = guidance
  const ids = new Set()

  for (const group of groups) {
    if (ids.has(group.id)) issues.push(`Duplicate group id: ${group.id}`)
    ids.add(group.id)
    if (!STATUSES.has(group.status)) {
      issues.push(`Group ${group.id} has invalid status: ${group.status}`)
    }
    for (const field of ['summary', 'use']) {
      if (!group[field]) issues.push(`Group ${group.id} is missing ${field}`)
    }
  }

  const gapIds = new Set()
  for (const gap of guidance.gaps ?? []) {
    if (gapIds.has(gap.id)) issues.push(`Duplicate gap id: ${gap.id}`)
    gapIds.add(gap.id)
    if (!gap.description) issues.push(`Gap ${gap.id} is missing description`)
    for (const report of gap.reportedBy ?? []) {
      for (const field of ['app', 'component', 'need', 'stopgap']) {
        if (!report[field]) {
          issues.push(`Gap ${gap.id} has a report without ${field}`)
        }
      }
    }
  }

  issues.push(...resolveComponentPatterns({ patterns, tokens, gapIds }).issues)

  const used = new Set()
  for (const token of tokens) {
    const group = findGroup(token.path, groups)
    if (!group) issues.push(`No guidance group covers token: ${token.path}`)
    else used.add(group.id)
  }
  for (const group of groups) {
    if (!used.has(group.id)) {
      issues.push(`Group ${group.id} matches no tokens (stale guidance)`)
    }
  }

  if (cssVariables) {
    for (const token of tokens.filter((entry) => entry.exported)) {
      const name = toCssVariable(token.path)
      if (!cssVariables.has(name)) {
        issues.push(`CSS variable ${name} is not in the built theme output`)
      }
    }
  }

  const known = new Set(
    tokens.filter((t) => t.exported).map((t) => toCssVariable(t.path)),
  )
  for (const [file, text] of Object.entries(documents)) {
    for (const name of findCssVariableMentions(text)) {
      if (!known.has(name)) {
        issues.push(`${file} mentions ${name}, which is not an exported token`)
      }
    }
  }
  return issues
}

const readCssVariables = () => {
  const files = THEMES.map((theme) => resolve(ROOT, `dist/css/${theme}.css`))
  if (!files.every((file) => existsSync(file))) return null
  return new Set(
    files.flatMap(
      (file) =>
        readFileSync(file, 'utf8').match(/--orchestra-[\w-]+(?=:)/g) ?? [],
    ),
  )
}

const readDocuments = () => {
  const documents = {}
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = resolve(dir, entry.name)
      if (entry.isDirectory()) walk(path)
      else if (entry.name.endsWith('.md')) {
        documents[relative(ROOT, path)] = readFileSync(path, 'utf8')
      }
    }
  }
  walk(GUIDANCE_DIR)
  return documents
}

/**
 * Builds the catalog object written to `dist/catalog.json`.
 * @param {CatalogToken[]} tokens
 * @param {{ version: number, groups: any[], gaps?: any[] }} guidance
 * @param {any[]} [patterns] Component pattern rules from `component-patterns.json`.
 */
export const buildCatalog = (tokens, guidance, patterns = []) => ({
  version: guidance.version,
  themes: THEMES,
  cssAdapter: {
    prefix: `--${PREFIX}-`,
    note: 'See guidance/adapters/web-css.md',
  },
  thresholds: { textContrast: TEXT_AA, nonTextContrast: NON_TEXT_AA },
  gaps: guidance.gaps ?? [],
  componentLayer: {
    guide: 'guidance/component-layer.md',
    generator: 'npx design-tokens-cli',
    generatorPackage: '@orchestra-design-system/design-tokens-cli',
    patterns: 'componentPatterns',
  },
  groups: guidance.groups,
  componentPatterns: resolveComponentPatterns({
    patterns,
    tokens,
    gapIds: new Set((guidance.gaps ?? []).map((gap) => gap.id)),
  }).resolved,
  tokens: tokens.map((token) => ({
    ...token,
    group: findGroup(token.path, guidance.groups)?.id,
    differsByTheme:
      token.values.light !== undefined &&
      token.values.light !== token.values.dark,
    platforms: token.exported
      ? { css: { variable: toCssVariable(token.path) } }
      : {},
  })),
  contrast: buildContrastPairs(tokens),
  contrastOnSurface: buildSurfacePairs(tokens),
})

const main = async () => {
  const guidance = JSON.parse(readFileSync(GROUPS_PATH, 'utf8'))
  const patterns = JSON.parse(readFileSync(PATTERNS_PATH, 'utf8')).patterns
  const tokens = await loadTokens()
  const cssVariables = readCssVariables()
  if (!cssVariables) {
    throw new Error(
      'Theme CSS not found in dist/css. Run `npm run build` first.',
    )
  }

  const issues = validate({
    tokens,
    guidance,
    patterns,
    cssVariables,
    documents: readDocuments(),
  })
  if (issues.length > 0) {
    console.error('Token catalog check failed:')
    for (const issue of issues) console.error(`- ${issue}`)
    process.exitCode = 1
    return
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true })
  writeFileSync(
    OUTPUT_PATH,
    `${JSON.stringify(buildCatalog(tokens, guidance, patterns), null, 2)}\n`,
  )
  const draft = guidance.groups.filter((g) => g.status === 'draft').length
  console.log(
    `Catalog written to ${relative(process.cwd(), OUTPUT_PATH)}: ${tokens.length} tokens, ${guidance.groups.length} groups (${draft} draft).`,
  )
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  await main()
}
