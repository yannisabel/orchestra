import type { Preview } from '@storybook/html-vite'
import { addons } from 'storybook/preview-api'

import { initMermaid, refreshMermaidDiagrams } from './mermaid'
import '@orchestra-design-system/themes/light.css'
import '@orchestra-design-system/themes/dark.css'
import './globals.css'

type ThemeMode = 'light' | 'dark' | 'system'

const isThemeMode = (value: unknown): value is ThemeMode =>
  value === 'light' || value === 'dark' || value === 'system'

// Docs pages use the token theme classes so the examples show real token values.
const applyThemeClass = (theme: ThemeMode) => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const dark = theme === 'dark' || (theme === 'system' && prefersDark)
  const root = document.documentElement
  root.classList.remove('orchestra-theme--light', 'orchestra-theme--dark')
  root.classList.add(dark ? 'orchestra-theme--dark' : 'orchestra-theme--light')
  refreshMermaidDiagrams()
}

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Token theme for the documentation',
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
}

applyThemeClass('system')
initMermaid()

addons.getChannel().on('updateGlobals', ({ globals }) => {
  if (isThemeMode(globals?.theme)) applyThemeClass(globals.theme)
})

export default preview
