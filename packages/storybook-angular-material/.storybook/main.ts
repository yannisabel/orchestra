import type { StorybookConfig } from '@storybook/angular'

const config: StorybookConfig = {
  stories: [
    '../src/docs/**/*.mdx',
    '../src/components/**/*.mdx',
    '../src/components/**/*.stories.ts',
  ],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/angular', options: {} },
  webpackFinal: async (webpackConfig) => {
    // MDX pages import READMEs and the adapter as text: `./README.md?raw`.
    // Other rules (such as the CSS pipeline) must skip `?raw` imports.
    const rules = (webpackConfig.module?.rules ?? []) as {
      test?: unknown
      resourceQuery?: unknown
    }[]
    for (const rule of rules) {
      if (rule.test instanceof RegExp && rule.test.test('file.css')) {
        rule.resourceQuery = { not: [/raw/] }
      }
    }
    rules.push({
      test: /\.(md|css)$/,
      resourceQuery: /raw/,
      type: 'asset/source',
    } as never)
    return webpackConfig
  },
}

export default config
