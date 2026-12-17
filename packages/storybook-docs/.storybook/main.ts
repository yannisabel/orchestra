import type { StorybookConfig } from '@storybook/html-vite'

const config: StorybookConfig = {
  stories: ['../src/docs/**/*.mdx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', './story-sort.ts'],
  framework: '@storybook/html-vite',
  async viteFinal(viteConfig) {
    const { mergeConfig } = await import('vite')
    return mergeConfig(viteConfig, {
      // The docs import Markdown from the themes, CLI and repo root (../../..).
      server: { fs: { allow: ['../..'] } },
    })
  },
}

export default config
