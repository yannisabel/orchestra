import type { Preview } from '@storybook/nextjs-vite'
import { addons } from 'storybook/preview-api'

import '../src/styles/globals.css'
import './globals.css'
import { initMermaid, refreshMermaidDiagrams } from './mermaid'

type ThemeMode = 'light' | 'dark' | 'system'

const isThemeMode = (value: unknown): value is ThemeMode =>
  value === 'light' || value === 'dark' || value === 'system'

const resolveTheme = (theme: ThemeMode): 'light' | 'dark' => {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }

  return theme
}

// Tokens, and so every component, follow the theme class on <html>.
const applyThemeClass = (theme: ThemeMode) => {
  const root = document.documentElement
  root.classList.remove('orchestra-theme--light', 'orchestra-theme--dark')
  root.classList.add(
    resolveTheme(theme) === 'dark'
      ? 'orchestra-theme--dark'
      : 'orchestra-theme--light',
  )
}

let activeTheme: ThemeMode = 'system'

const setActiveTheme = (theme: ThemeMode) => {
  activeTheme = theme
  applyThemeClass(theme)
  refreshMermaidDiagrams()
}

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      toolbar: {
        icon: 'circlehollow',
        dynamicTitle: true,
        items: [
          { value: 'system', title: 'System' },
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'system' },
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i } },
    options: {
      storySort: {
        order: ['Adapters', 'Components'],
      },
    },
  },
  decorators: [
    (story, context) => {
      setActiveTheme(
        isThemeMode(context.globals.theme) ? context.globals.theme : 'system',
      )
      return story()
    },
  ],
}

window
  .matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', () => {
    if (activeTheme === 'system') setActiveTheme('system')
  })

setActiveTheme('system')
initMermaid()

// Docs-only pages render no story, so the decorator does not run for them.
addons.getChannel().on('updateGlobals', ({ globals }) => {
  if (isThemeMode(globals?.theme)) setActiveTheme(globals.theme)
})

export default preview
