import assert from 'node:assert/strict'
import test from 'node:test'

import {
  askDecisions,
  describePattern,
  describeRemainder,
  findContrastFailures,
  listPatterns,
  parseChoices,
  readCatalog,
  renderBrandCss,
  renderBrandFileCss,
  renderBrandJson,
  renderBrandTemplate,
  renderComponentTokens,
  runWizard,
  selectPattern,
} from './generator.mjs'

const cssVariable = (path) => `--orchestra-${path.replaceAll('.', '-')}`
const token = (path) => ({
  path,
  tier: 'semantic',
  platforms: { css: { variable: cssVariable(path) } },
})

const catalog = {
  gaps: [{ id: 'elevation', description: 'No shadow tokens.' }],
  tokens: [
    token('spacing.action.primary.small'),
    token('spacing.action.primary.large'),
    token('spacing.action.secondary.small'),
    token('spacing.action.secondary.large'),
    token('size.action.common.container.small'),
    token('size.action.common.container.large'),
  ],
  componentPatterns: [
    {
      id: 'action',
      summary: 'A control the user presses.',
      examples: ['button'],
      status: 'draft',
      variants: ['primary', 'secondary'],
      tokens: [
        ...['primary', 'secondary'].map((variant) => ({
          variant,
          path: ['container', 'padding-inline'],
          semantic: `spacing.action.${variant}.large`,
          type: 'dimension',
          why: 'Wider than tall.',
          decision: {
            options: [
              { label: 'small', semantic: `spacing.action.${variant}.small` },
              { label: 'large', semantic: `spacing.action.${variant}.large` },
            ],
            default: 'large',
          },
        })),
        {
          path: ['container', 'height'],
          semantic: 'size.action.common.container.small',
          type: 'dimension',
          decision: {
            options: [
              {
                label: 'small',
                semantic: 'size.action.common.container.small',
              },
              {
                label: 'large',
                semantic: 'size.action.common.container.large',
              },
            ],
            default: 'small',
          },
        },
      ],
      useDirectly: [
        { variant: 'primary', prefix: 'color.action.primary', for: 'Colors.' },
        {
          variant: 'secondary',
          prefix: 'color.action.secondary',
          for: 'Colors.',
        },
      ],
      gaps: ['elevation'],
      openQuestions: ['Is large right?'],
    },
    {
      id: 'field',
      summary: 'An editable element.',
      examples: ['input'],
      status: 'draft',
      tokens: [],
      useDirectly: [{ prefix: 'color.edition.field', for: 'Fill and text.' }],
      gaps: [],
      openQuestions: [],
    },
  ],
}

const pathsOf = (entries) =>
  entries.map((entry) => [entry.variant, entry.path.join('.'), entry.semantic])

test('takes the default of every decision and keeps shared decisions once', () => {
  const { entries, decisions } = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary'],
  })
  assert.deepEqual(pathsOf(entries), [
    ['primary', 'container.padding-inline', 'spacing.action.primary.large'],
    [undefined, 'container.height', 'size.action.common.container.small'],
  ])
  assert.equal(
    entries[1].cssVariable,
    '--orchestra-size-action-common-container-small',
  )
  assert.deepEqual(
    decisions.map((item) => [item.key, item.chosen, item.byDefault]),
    [
      ['primary.container.padding-inline', 'large', true],
      ['container.height', 'small', true],
    ],
  )
})

test('applies a choice to every variant, or to one variant only', () => {
  const all = selectPattern({
    catalog,
    pattern: 'action',
    choices: {
      'container.padding-inline': 'small',
      'container.height': 'large',
    },
  })
  assert.deepEqual(
    all.entries.map((entry) => entry.semantic),
    [
      'spacing.action.primary.small',
      'spacing.action.secondary.small',
      'size.action.common.container.large',
    ],
  )

  const one = selectPattern({
    catalog,
    pattern: 'action',
    choices: { 'secondary.container.padding-inline': 'small' },
  })
  assert.deepEqual(
    one.decisions.map((item) => [item.key, item.chosen, item.byDefault]),
    [
      ['primary.container.padding-inline', 'large', true],
      ['secondary.container.padding-inline', 'small', false],
      ['container.height', 'small', true],
    ],
  )
})

test('rejects unknown patterns, variants, decisions and options', () => {
  assert.throws(
    () => selectPattern({ catalog, pattern: 'nope' }),
    /Unknown pattern "nope". Use one of: action, field/,
  )
  assert.throws(
    () => selectPattern({ catalog, pattern: 'action', variants: ['huge'] }),
    /Unknown variants for action: huge. Use: primary, secondary/,
  )
  assert.throws(
    () => selectPattern({ catalog, pattern: 'field', variants: ['primary'] }),
    /has no variants/,
  )
  assert.throws(
    () =>
      selectPattern({ catalog, pattern: 'action', choices: { nope: 'large' } }),
    /Unknown decision "nope" for action. Decisions: container.padding-inline, container.height/,
  )
  assert.throws(
    () =>
      selectPattern({
        catalog,
        pattern: 'action',
        choices: { 'container.height': 'huge' },
      }),
    /Unknown option "huge" for container.height. Use: small, large/,
  )
})

test('parses --choose values', () => {
  assert.deepEqual(
    parseChoices(
      'container.height=large,primary.container.padding-inline=small',
    ),
    {
      'container.height': 'large',
      'primary.container.padding-inline': 'small',
    },
  )
  assert.deepEqual(parseChoices(undefined), {})
  assert.throws(() => parseChoices('container.height'), /Invalid --choose/)
})

test('renders DTCG aliases under the component name and the variant', () => {
  const { entries } = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary'],
  })
  const output = JSON.parse(renderComponentTokens({ entries, name: 'button' }))
  assert.deepEqual(output.button, {
    primary: {
      container: {
        'padding-inline': {
          $type: 'dimension',
          $value: '{spacing.action.primary.large}',
        },
      },
    },
    container: {
      height: {
        $type: 'dimension',
        $value: '{size.action.common.container.small}',
      },
    },
  })
})

test('renders CSS custom properties that alias the chosen semantic variables', () => {
  const { entries } = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary'],
    choices: { 'container.height': 'large' },
  })
  assert.equal(
    renderComponentTokens({
      entries,
      name: 'button',
      format: 'css',
      prefix: 'acme',
    }),
    ':root,\n:host,\n.orchestra-theme--light,\n.orchestra-theme--dark {\n' +
      '  --acme-button-primary-container-padding-inline: var(--orchestra-spacing-action-primary-large);\n' +
      '  --acme-button-container-height: var(--orchestra-size-action-common-container-large);\n}\n',
  )
})

test('prefixes the DTCG root key, like the CSS custom property names', () => {
  const { entries } = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary'],
    choices: { 'container.height': 'large' },
  })
  const output = JSON.parse(
    renderComponentTokens({ entries, name: 'button', prefix: 'acme' }),
  )
  assert.deepEqual(
    Object.keys(output).filter((key) => key !== '$description'),
    ['acme-button'],
  )
})

test('rejects invalid names, prefixes and formats', () => {
  const { entries } = selectPattern({ catalog, pattern: 'action' })
  assert.throws(
    () => renderComponentTokens({ entries, name: 'My Button' }),
    /Invalid component name/,
  )
  assert.throws(
    () =>
      renderComponentTokens({
        entries,
        name: 'button',
        prefix: 'A_B',
        format: 'css',
      }),
    /Invalid prefix/,
  )
  assert.throws(
    () => renderComponentTokens({ entries, name: 'button', format: 'scss' }),
    /Unknown format/,
  )
})

test('lists patterns with their decisions and the semantic tokens to choose from', () => {
  const lines = listPatterns(catalog.componentPatterns)
  assert.equal(lines[0], 'action')
  assert.ok(lines.includes('  Variants: primary, secondary'))
  assert.ok(
    lines.includes(
      '  Decisions: 2 component tokens to set (see --pattern action --explain)',
    ),
  )
  const field = lines.indexOf('field')
  assert.ok(lines[field + 3].startsWith('  Choices: '))
  assert.ok(
    !lines.slice(field, field + 4).some((line) => line.includes('Decisions:')),
  )
})

const fakeIo = ({ picks = [], multi = [], texts = [] }) => {
  const logged = []
  return {
    select: async (spec) => {
      const pick = picks.shift()
      if (pick === 'default') return spec.options[spec.initial ?? 0].value
      if (pick === 'other') return spec.options.at(-1).value
      return spec.options[pick].value
    },
    multiselect: async (spec) =>
      multi.shift() ?? spec.options.map((option) => option.value),
    ask: async () => texts.shift(),
    log: (message) => logged.push(message),
    logged,
  }
}

test('asks each decision once from a list, or with a typed semantic token', async () => {
  const { decisions } = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary', 'secondary'],
  })
  const io = fakeIo({
    picks: [0, 'default', 'other'],
    texts: ['size.action.common.container.small'],
  })
  const choices = await askDecisions({ decisions, catalog, io })
  assert.deepEqual(choices, {
    'primary.container.padding-inline': 'small',
    'secondary.container.padding-inline': 'large',
    'container.height': 'size.action.common.container.small',
  })
  const selection = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary', 'secondary'],
    choices,
  })
  assert.ok(
    selection.entries.some(
      (entry) => entry.semantic === 'size.action.common.container.small',
    ),
  )
})

test('asks again until the typed answer is a semantic token', async () => {
  const { decisions } = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary'],
  })
  const io = fakeIo({
    picks: ['other'],
    texts: ['nope', 'size.action.common.container.small'],
  })
  const choices = await askDecisions({
    decisions: decisions.slice(0, 1),
    catalog,
    io,
  })
  assert.deepEqual(choices, {
    'primary.container.padding-inline': 'size.action.common.container.small',
  })
  assert.equal(
    io.logged.filter((message) => message.includes('Try again')).length,
    1,
  )
})

test('asks every question when run without options, and retries invalid answers', async () => {
  const io = fakeIo({
    picks: [0, 0, 0, 'default', 1],
    multi: [['primary']],
    texts: ['Button', 'button', 'Acme', 'acme', ''],
  })
  const answer = await runWizard({ catalog, io })
  assert.deepEqual(answer, {
    pattern: 'action',
    name: 'button',
    variants: ['primary'],
    choices: {
      'primary.container.padding-inline': 'small',
      'container.height': 'small',
    },
    format: 'css',
    prefix: 'acme',
    out: undefined,
  })
  assert.ok(
    io.logged.some((message) => message.includes('Invalid name "Button"')),
  )
  assert.ok(
    io.logged.some((message) => message.includes('Invalid prefix "Acme"')),
  )
})

test('takes the defaults when every question is answered with Enter', async () => {
  const io = fakeIo({
    picks: [0, 0, 'default', 'default', 'default', 'default', 0],
    texts: ['button', '', ''],
  })
  const answer = await runWizard({ catalog, io })
  assert.equal(answer.format, 'dtcg')
  assert.equal(answer.prefix, '')
  assert.equal(answer.variants, undefined)
  assert.equal(answer.out, undefined)
})

const brandCatalog = {
  groups: [
    { id: 'global-page', summary: 'The base surface of a page.' },
    { id: 'action', summary: 'Buttons and other actions.' },
  ],
  tokens: [
    {
      path: 'color.action.primary.container.default',
      tier: 'semantic',
      type: 'color',
      exported: true,
      group: 'action',
      values: { light: '#0b5cad', dark: '#5aa2f0' },
      platforms: {
        css: { variable: '--orchestra-color-action-primary-container-default' },
      },
    },
    {
      path: 'color.global.page.container.default',
      tier: 'semantic',
      type: 'color',
      exported: true,
      group: 'global-page',
      values: { light: '#ffffff', dark: '#0c0a11' },
      platforms: {
        css: { variable: '--orchestra-color-global-page-container-default' },
      },
    },
    {
      path: 'color.global.page.content.default',
      tier: 'semantic',
      type: 'color',
      exported: true,
      group: 'global-page',
      values: { light: '#17141c', dark: '#e9e6f1' },
      platforms: {
        css: { variable: '--orchestra-color-global-page-content-default' },
      },
    },
  ],
  contrast: [
    {
      foreground: 'color.global.page.content.default',
      background: 'color.global.page.container.default',
      state: 'default',
      themes: {},
    },
  ],
  contrastOnSurface: [],
}

test('asks for a brand, the tokens to override and the contrast gate', async () => {
  const io = fakeIo({
    picks: [1, 0],
    multi: [['global-page'], ['color.global.page.content.default']],
    texts: ['acme', '#000000', '', ''],
  })
  const answer = await runWizard({ catalog: brandCatalog, io })
  assert.deepEqual(answer, {
    brand: {
      brand: 'acme',
      overrides: { 'color.global.page.content.default': { light: '#000000' } },
      contrast: true,
      out: undefined,
    },
  })
})

test('lists the tokens of several selected groups in one list', async () => {
  const lists = []
  const io = fakeIo({
    picks: [1, 0],
    multi: [
      ['global-page', 'action'],
      ['color.action.primary.container.default'],
    ],
    texts: ['acme', '#1a2b3c', '', ''],
  })
  const originalMultiselect = io.multiselect
  io.multiselect = async (spec) => {
    lists.push(spec.options.map((option) => option.value))
    return originalMultiselect(spec)
  }
  const answer = await runWizard({ catalog: brandCatalog, io })
  assert.deepEqual(lists[1], [
    'color.action.primary.container.default',
    'color.global.page.container.default',
    'color.global.page.content.default',
  ])
  assert.deepEqual(answer.brand.overrides, {
    'color.action.primary.container.default': { light: '#1a2b3c' },
  })
})

test('skips the contrast gate when the consumer chooses to check it alone', async () => {
  const io = fakeIo({
    picks: [1, 1],
    multi: [['global-page'], ['color.global.page.content.default']],
    texts: ['acme', '#000000', '', ''],
  })
  const answer = await runWizard({ catalog: brandCatalog, io })
  assert.equal(answer.brand.contrast, false)
})

test('reports the overridden pairs that fail contrast, in each theme', () => {
  const failures = findContrastFailures({
    catalog: brandCatalog,
    overrides: { 'color.global.page.content.default': { light: '#808080' } },
  })
  assert.deepEqual(failures, [
    {
      foreground: 'color.global.page.content.default',
      background: 'color.global.page.container.default',
      required: 4.5,
      theme: 'light',
      ratio: 3.95,
    },
  ])
})

test('writes CSS blocks that select the theme and the brand, with only the changed tokens', () => {
  const css = renderBrandCss({
    brand: 'acme',
    catalog: brandCatalog,
    overrides: { 'color.global.page.content.default': { light: '#000000' } },
  })
  assert.equal(
    css,
    '.orchestra-theme--light.orchestra-brand--acme {\n  --orchestra-color-global-page-content-default: #000000;\n}\n',
  )
})

test('writes a brand file: an empty palette, and one map of CSS variables per theme', () => {
  const json = renderBrandJson({
    catalog: brandCatalog,
    overrides: {
      'color.global.page.content.default': {
        light: '#000000',
        dark: '#ffffff',
      },
      'color.global.page.container.default': { dark: '#111111' },
    },
  })
  assert.deepEqual(JSON.parse(json), {
    palette: {},
    light: { '--orchestra-color-global-page-content-default': '#000000' },
    dark: {
      '--orchestra-color-global-page-content-default': '#ffffff',
      '--orchestra-color-global-page-container-default': '#111111',
    },
  })
})

test('writes a brand template with every semantic color at its current value', () => {
  const brand = JSON.parse(
    renderBrandTemplate({ catalog: brandCatalog, brand: 'acme' }),
  )
  assert.deepEqual(brand.palette, {})
  assert.equal(
    brand.light['--orchestra-color-global-page-content-default'],
    brandCatalog.tokens.find(
      (item) => item.path === 'color.global.page.content.default',
    ).values.light,
  )
  assert.ok(brand.dark['--orchestra-color-global-page-container-default'])
})

test('writes a brand file as CSS: the palette on :root, then the theme and brand blocks', () => {
  const css = renderBrandFileCss({
    brand: 'acme',
    source: 'acme.json',
    catalog: brandCatalog,
    brandFile: {
      palette: { '--paper': '#d9d5cf' },
      light: {
        '--orchestra-color-global-page-container-default': 'var(--paper)',
      },
      dark: {
        '--orchestra-color-global-page-container-default':
          'color-mix(in srgb, var(--paper) 10%, black)',
      },
    },
  })
  assert.equal(
    css,
    [
      '/* Generated by design-tokens-cli from acme.json. Do not edit by hand. */',
      ':root {\n  --paper: #d9d5cf;\n}',
      '.orchestra-theme--light.orchestra-brand--acme {\n  --orchestra-color-global-page-container-default: var(--paper);\n}',
      '.orchestra-theme--dark.orchestra-brand--acme {\n  --orchestra-color-global-page-container-default: color-mix(in srgb, var(--paper) 10%, black);\n}',
      '',
    ].join('\n\n'),
  )
})

test('rejects brand files with a token that is not in the catalog, or a palette key without --', () => {
  assert.throws(
    () =>
      renderBrandFileCss({
        brand: 'acme',
        source: 'acme.json',
        catalog: brandCatalog,
        brandFile: {
          light: { '--orchestra-color-global-page-containr-default': '#000' },
        },
      }),
    /Invalid light token in acme.json: --orchestra-color-global-page-containr-default/,
  )
  assert.throws(
    () =>
      renderBrandFileCss({
        brand: 'acme',
        source: 'acme.json',
        catalog: brandCatalog,
        brandFile: { palette: { paper: '#fff' } },
      }),
    /Invalid palette variable in acme.json: paper/,
  )
})

test('reports the decisions taken, the tokens to use directly and the gaps', () => {
  const selection = selectPattern({
    catalog,
    pattern: 'action',
    variants: ['primary'],
    choices: { 'container.height': 'large' },
  })
  assert.equal(
    describeRemainder({ ...selection, catalog }),
    [
      'Decisions (set with --choose <decision>=<option>, or answer the prompt):',
      '  primary.container.padding-inline = large  (small | large), default',
      '  container.height = large  (small | large)',
      'Semantic tokens to choose from (no component token needed for these):',
      '  color.action.primary  Colors.',
      'Not covered by tokens yet (see gaps in the catalog):',
      '  elevation  No shadow tokens.',
    ].join('\n'),
  )
})

test('explains a pattern once per decision, whatever the variants', () => {
  const text = describePattern({
    ...selectPattern({ catalog, pattern: 'action' }),
    catalog,
  })
  assert.match(
    text,
    /container\.padding-inline: small \| large {2}\(default large\)\n {4}Wider than tall\./,
  )
  assert.match(text, /container\.height: small \| large {2}\(default small\)/)
  assert.equal(text.match(/container\.padding-inline:/g).length, 1)
  assert.match(text, /Open questions:\n {2}Is large right\?/)
})

test('asks for a newer themes package when the catalog has no patterns', () => {
  assert.throws(
    () => readCatalog(new URL('./package.json', import.meta.url).pathname),
    /has no component patterns/,
  )
})
