import assert from 'node:assert/strict'
import test from 'node:test'

import {
  colorDistance,
  DISABLED_MIN_DELTA_E,
  readContrastFindings,
} from './monitoring.mjs'

const themes = (light, dark = light) => ({
  light: { ratio: light, rating: 'x' },
  dark: { ratio: dark, rating: 'x' },
})

test('reports contrast that is not approved and exempts disabled states', () => {
  const findings = readContrastFindings({
    contrast: [
      {
        foreground: 'color.a.content.default',
        background: 'color.a.container.default',
        themes: {
          light: { ratio: 2, rating: 'below-3' },
          dark: { ratio: 7, rating: 'meets-4.5' },
        },
      },
      {
        foreground: 'color.a.content.disabled',
        background: 'color.a.container.disabled',
        themes: { light: { ratio: 1.2, rating: 'below-3' } },
      },
      {
        foreground: 'color.t.content.default',
        background: 'color.t.container.default',
        themes: { light: { ratio: null, rating: 'depends-on-surface' } },
      },
    ],
    contrastOnSurface: [
      {
        foreground: 'color.b.border.default',
        surface: 'color.global.page.container.default',
        kind: 'border',
        required: 3,
        themes: themes(2.5, 4),
      },
      {
        foreground: 'color.b.content.muted',
        surface: 'color.global.raised.container.default',
        kind: 'text',
        required: 4.5,
        themes: themes(4.4, 6),
      },
    ],
  })

  assert.deepEqual(
    [...findings],
    [
      [
        'color.a.content.default',
        ['On color.a.container.default, light: 2:1 (below-3).'],
      ],
      [
        'color.t.content.default',
        [
          'On color.t.container.default, light: depends on the surface (depends-on-surface).',
        ],
      ],
      [
        'color.b.border.default',
        [
          'Border on color.global.page.container.default, light: 2.5:1, needs 3:1.',
        ],
      ],
      [
        'color.b.content.muted',
        [
          'Text on color.global.raised.container.default, light: 4.4:1, needs 4.5:1.',
        ],
      ],
    ],
  )
})

test('measures how far apart two colors look, whatever the notation', () => {
  assert.equal(colorDistance('#7639b6', '#7639b6'), 0)
  assert.equal(colorDistance('#7639b6', 'rgb(118, 57, 182)'), 0)
  // The old disabled and default dark primary were the same color; one grey step is about 10.
  assert.ok(colorDistance('#d6d2dd', '#e9e6f1') < DISABLED_MIN_DELTA_E.dark)
  assert.ok(colorDistance('#7639b6', '#49464f') > DISABLED_MIN_DELTA_E.dark)
  assert.ok(colorDistance('#ffffff', '#000000') > 90)
})

test('does not compare transparent or unreadable colors', () => {
  assert.equal(colorDistance('rgba(247, 243, 255, 0)', '#ffffff'), null)
  assert.equal(colorDistance('#7639b680', '#ffffff'), null)
  assert.equal(colorDistance(undefined, '#ffffff'), null)
  assert.equal(colorDistance('var(--x)', '#ffffff'), null)
})
