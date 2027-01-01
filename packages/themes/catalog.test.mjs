import assert from 'node:assert/strict'
import test from 'node:test'

import {
  buildContrastPairs,
  buildSurfacePairs,
  findCssVariableMentions,
  findGroup,
  resolveComponentPatterns,
  validate,
} from './catalog.mjs'
import { contrastRatio, parseColor } from './contrast.mjs'

const token = (path, light, dark = light, type = 'color') => ({
  path,
  tier: 'semantic',
  type,
  exported: true,
  values: { light, dark },
  aliases: { light: null, dark: null },
})

const group = (id, match) => ({
  id,
  match,
  status: 'draft',
  summary: 's',
  use: 'u',
})

test('computes WCAG contrast ratios', () => {
  const black = parseColor('#000')
  const white = parseColor('rgb(255, 255, 255)')
  assert.equal(contrastRatio(black, white), 21)
  assert.equal(
    Math.round(contrastRatio(parseColor('#767676'), white) * 100) / 100,
    4.54,
  )
  assert.equal(parseColor('rgba(247, 243, 255, 0)').a, 0)
})

test('rates content/container pairs and skips transparent backgrounds', () => {
  const pairs = buildContrastPairs([
    token('color.action.x.content.default', '#ffffff'),
    token('color.action.x.container.default', '#000000'),
    token('color.action.y.content.hover', '#ffffff'),
    token('color.action.y.container.hover', 'rgba(0, 0, 0, 0)'),
  ])

  assert.deepEqual(
    pairs.map(({ foreground, themes }) => [foreground, themes.light]),
    [['color.action.x.content.default', { ratio: 21, rating: 'meets-4.5' }]],
  )
})

test('rates muted text on the default and hover containers', () => {
  const pairs = buildContrastPairs([
    token('color.edition.field.content.muted', '#767676'),
    token('color.edition.field.container.default', '#ffffff'),
    token('color.edition.field.container.hover', '#808080'),
    token('color.edition.field.container.disabled', '#ffffff'),
  ])

  assert.deepEqual(
    pairs.map(({ state, themes }) => [state, themes.light.rating]),
    [
      ['muted on default', 'meets-4.5'],
      ['muted on hover', 'below-3'],
    ],
  )
})

test('prefers the most specific group and matches whole segments', () => {
  const groups = [
    group('broad', ['color.action']),
    group('narrow', ['color.action.primary']),
  ]
  assert.equal(findGroup('color.action.primary.container', groups).id, 'narrow')
  assert.equal(
    findGroup('color.action.secondary.container', groups).id,
    'broad',
  )
  assert.equal(findGroup('color.actions.x', groups), undefined)
})

test('ignores partial prefixes when looking for CSS variable mentions', () => {
  assert.deepEqual(
    findCssVariableMentions(
      'Names start with `--orchestra-` and `--orchestra-color-` e.g. --orchestra-a-b.',
    ),
    ['--orchestra-a-b'],
  )
})

test('rates text and borders against the page and raised surfaces', () => {
  const tokens = [
    token('color.global.page.container.default', '#ffffff', '#000000'),
    token('color.global.raised.container.default', '#ffffff', '#000000'),
    token('color.global.page.content.default', '#000000', '#ffffff'),
    token('color.global.page.content.muted', '#767676', '#767676'),
    token('color.action.primary.container.default', '#000000'),
    token('color.action.primary.content.default', '#ffffff'),
    token('color.action.inline.content.default', '#d6d2dd', '#d6d2dd'),
    token('color.action.secondary.border.default', '#767676', '#767676'),
  ]
  const pairs = buildSurfacePairs(tokens).map((p) => [
    p.foreground.replace('color.', ''),
    p.surface.split('.')[2],
    p.kind,
    p.themes.light.rating,
  ])

  assert.deepEqual(pairs, [
    // page.content.default is rated on the other surface only: its own pair is structural.
    ['global.page.content.default', 'raised', 'text', 'meets-4.5'],
    // muted has no same-named container, so it is rated on both surfaces.
    ['global.page.content.muted', 'page', 'text', 'meets-4.5'],
    ['global.page.content.muted', 'raised', 'text', 'meets-4.5'],
    // Filled action text (primary) is skipped; transparent-container text is rated.
    ['action.inline.content.default', 'page', 'text', 'below-3'],
    ['action.inline.content.default', 'raised', 'text', 'below-3'],
    ['action.secondary.border.default', 'page', 'border', 'meets-4.5'],
    ['action.secondary.border.default', 'raised', 'border', 'meets-4.5'],
  ])
})

test('reports malformed or duplicate gap notes', () => {
  const issues = validate({
    tokens: [token('color.a.b', '#000')],
    guidance: {
      groups: [group('a', ['color.a'])],
      gaps: [
        {
          id: 'g',
          description: 'd',
          reportedBy: [{ app: 'x', component: 'y' }],
        },
        { id: 'g' },
      ],
    },
    cssVariables: null,
    documents: {},
  })

  assert.deepEqual(issues, [
    'Gap g has a report without need',
    'Gap g has a report without stopgap',
    'Duplicate gap id: g',
    'Gap g is missing description',
  ])
})

test('reports uncovered tokens, stale groups, and unknown CSS names in docs', () => {
  const tokens = [token('color.a.b', '#000'), token('color.z.b', '#fff')]
  const issues = validate({
    tokens,
    guidance: { groups: [group('a', ['color.a']), group('stale', ['nope'])] },
    cssVariables: new Set(['--orchestra-color-a-b']),
    documents: {
      'guide.md': 'Use --orchestra-color-a-b and --orchestra-made-up',
    },
  })

  assert.deepEqual(issues, [
    'No guidance group covers token: color.z.b',
    'Group stale matches no tokens (stale guidance)',
    'CSS variable --orchestra-color-z-b is not in the built theme output',
    'guide.md mentions --orchestra-made-up, which is not an exported token',
  ])
})

const gapIds = new Set(['elevation'])

const rangeTokens = [
  ...['primary', 'secondary'].flatMap((variant) =>
    ['small', 'medium', 'large'].map((step) =>
      token(`spacing.action.${variant}.${step}`, '1rem', '1rem', 'dimension'),
    ),
  ),
  ...['small', 'large'].map((step) =>
    token(`size.action.common.container.${step}`, '2rem', '2rem', 'dimension'),
  ),
]
const range = (prefix, steps) => steps.map((step) => `${prefix}.${step}`)

test('resolves a range rule into a decision with labeled options and a default', () => {
  const { resolved, issues } = resolveComponentPatterns({
    tokens: rangeTokens,
    gapIds,
    patterns: [
      {
        id: 'action',
        summary: 's',
        examples: ['button'],
        variants: ['primary', 'secondary'],
        tokens: [
          {
            to: 'container.padding-inline',
            range: range('spacing.action.{variant}', [
              'small',
              'medium',
              'large',
            ]),
            default: 'spacing.action.{variant}.large',
            why: 'Wider than tall.',
          },
          {
            to: 'container.height',
            range: range('size.action.common.container', ['small', 'large']),
            default: 'size.action.common.container.small',
          },
        ],
      },
    ],
  })

  assert.deepEqual(issues, [])
  const [inlinePrimary, inlineSecondary, height] = resolved[0].tokens
  assert.deepEqual(inlinePrimary, {
    variant: 'primary',
    path: ['container', 'padding-inline'],
    semantic: 'spacing.action.primary.large',
    type: 'dimension',
    decision: {
      options: [
        { label: 'small', semantic: 'spacing.action.primary.small' },
        { label: 'medium', semantic: 'spacing.action.primary.medium' },
        { label: 'large', semantic: 'spacing.action.primary.large' },
      ],
      default: 'large',
    },
    why: 'Wider than tall.',
  })
  assert.equal(inlineSecondary.variant, 'secondary')
  // A range without {variant} is one decision shared by every variant.
  assert.equal(height.variant, undefined)
  assert.deepEqual(
    height.decision.options.map((option) => option.label),
    ['small', 'large'],
  )
  assert.equal(height.decision.default, 'small')
})

test('reports range rules with a default outside the range, missing options or unrelated options', () => {
  const { issues } = resolveComponentPatterns({
    tokens: [
      ...rangeTokens,
      token('color.action.primary.container.default', '#000'),
      token('spacing.action.primary.content', '1rem', '1rem', 'dimension'),
    ],
    gapIds,
    patterns: [
      {
        id: 'broken',
        summary: 's',
        examples: ['x'],
        variants: ['primary'],
        tokens: [
          {
            to: 'a',
            range: range('spacing.action.{variant}', ['small', 'large']),
            default: 'spacing.action.{variant}.medium',
          },
          {
            to: 'b',
            range: range('spacing.action.{variant}', ['small', 'huge']),
            default: 'spacing.action.{variant}.small',
          },
          {
            to: 'c',
            range: [
              'spacing.action.primary.small',
              'spacing.action.primary.content',
            ],
            default: 'spacing.action.primary.small',
          },
          {
            to: 'd',
            range: [
              'spacing.action.primary.small',
              'color.action.primary.container.default',
            ],
            default: 'spacing.action.primary.small',
          },
          {
            to: 'e',
            range: ['spacing.action.primary.small'],
            default: 'spacing.action.primary.small',
          },
          {
            to: 'g.{x}',
            range: [
              'spacing.action.primary.small',
              'spacing.action.primary.large',
            ],
            default: 'spacing.action.primary.small',
          },
          {
            to: 'f',
            range: ['spacing.nope.small', 'spacing.nope.large'],
            default: 'spacing.nope.small',
          },
          { to: 'h', from: 'radius.action.primary.container' },
        ],
        useDirectly: [{ from: 'color.nope', for: 'x' }],
        gaps: ['missing'],
      },
    ],
  })

  assert.deepEqual(issues, [
    'Pattern broken names an unknown gap: missing',
    'Pattern broken range rule a: default must be one of the range',
    'Pattern broken range option spacing.action.{variant}.huge does not exist for primary',
    'Pattern broken range rule d: options must differ in exactly one segment',
    'Pattern broken range rule e: a range needs at least two options, otherwise the token only renames a semantic token',
    'Pattern broken range rule g.{x}: needs a to without placeholders and a default',
    'Pattern broken range rule f matches no semantic token',
    'Pattern broken rule h has no range: a single mapping only renames a semantic token, so use it directly (useDirectly) or give the decision a range of at least two',
    'Pattern broken useDirectly color.nope matches no semantic token',
  ])
})
