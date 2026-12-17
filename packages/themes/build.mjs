import StyleDictionary from 'style-dictionary'
import { outputReferencesFilter } from 'style-dictionary/utils'
import { rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { formats, transformTypes, transforms } from 'style-dictionary/enums'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PREFIX = 'orchestra'
const { sizePxToRem } = transforms

StyleDictionary.registerTransform({
  ...StyleDictionary.hooks.transforms[sizePxToRem],
  name: sizePxToRem,
  type: transformTypes.value,
  transitive: true,
  filter: (token, options) => {
    const value = options.usesDtcg ? token.$value : token.value
    return (
      typeof value === 'string' &&
      value.trim().endsWith('px') &&
      !token.disablePxToRem
    )
  },
})

StyleDictionary.registerTransform({
  name: 'name/kebab-no-alias',
  type: transformTypes.name,
  transform: (token) => {
    const path = token.path.filter((part) => part !== 'alias')
    return [PREFIX, ...path].join('-')
  },
})

// CSS variables plus a reduced-motion block that zeroes every duration token.
StyleDictionary.registerFormat({
  name: 'css/variables-reduced-motion',
  format: async (args) => {
    const base = await StyleDictionary.hooks.formats[formats.cssVariables](args)
    const durations = args.dictionary.allTokens
      .filter((token) => (token.$type ?? token.type) === 'duration')
      .map((token) => `    --${token.name}: 0ms;`)
      .join('\n')
    return `${base}\n@media (prefers-reduced-motion: reduce) {\n  ${args.options.reducedMotionSelector} {\n${durations}\n  }\n}\n`
  },
})

StyleDictionary.registerTransformGroup({
  name: 'themes/css-extended',
  transforms: [
    ...StyleDictionary.hooks.transformGroups.css,
    sizePxToRem,
    'name/kebab-no-alias',
  ],
})

const themes = [
  {
    name: 'light',
    selector: `:root, :host, .${PREFIX}-theme--light`,
    input: ['./tokens/primitive.json', './tokens/semantic.light.json'],
  },
  {
    name: 'dark',
    selector: `:host, .${PREFIX}-theme--dark`,
    input: ['./tokens/primitive.json', './tokens/semantic.dark.json'],
  },
]

rmSync(resolve(__dirname, 'dist'), { recursive: true, force: true })

for (const theme of themes) {
  const sd = new StyleDictionary({
    source: theme.input.map((file) => resolve(__dirname, file)),
    platforms: {
      css: {
        transformGroup: 'themes/css-extended',
        buildPath: resolve(__dirname, 'dist/css/'),
        files: [
          {
            destination: `${theme.name}.css`,
            format: 'css/variables-reduced-motion',
            filter: (token) => !token.filePath.includes('primitive'),
            options: {
              selector: `${theme.selector} { color-scheme: ${theme.name}; }\n\n${theme.selector}`,
              reducedMotionSelector: theme.selector,
              outputReferences: outputReferencesFilter,
            },
          },
        ],
      },
    },
  })

  await sd.buildAllPlatforms()
}
