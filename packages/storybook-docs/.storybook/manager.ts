import { addons } from 'storybook/manager-api'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import { themes } from 'storybook/theming'

type ThemeMode = 'light' | 'dark' | 'system'

const isThemeMode = (value: unknown): value is ThemeMode =>
  value === 'light' || value === 'dark' || value === 'system'

const prefersDarkQuery = window.matchMedia('(prefers-color-scheme: dark)')

let currentThemeMode: ThemeMode = 'system'

const resolveTheme = (themeMode: ThemeMode): 'light' | 'dark' =>
  themeMode === 'system'
    ? prefersDarkQuery.matches
      ? 'dark'
      : 'light'
    : themeMode

const applyManagerTheme = (
  themeMode: ThemeMode,
  setOptions: (options: { theme: typeof themes.dark }) => void,
) => {
  setOptions({
    theme: resolveTheme(themeMode) === 'dark' ? themes.dark : themes.light,
  })
}

addons.register('orchestra-docs/theme-sync', (api) => {
  const syncFromValue = (themeValue: unknown) => {
    currentThemeMode = isThemeMode(themeValue) ? themeValue : 'system'
    applyManagerTheme(currentThemeMode, api.setOptions)
  }

  syncFromValue(api.getGlobals()?.['theme'])

  api.on(GLOBALS_UPDATED, ({ globals }: { globals?: { theme?: unknown } }) => {
    syncFromValue(globals?.theme)
  })

  prefersDarkQuery.addEventListener('change', () => {
    if (currentThemeMode === 'system')
      applyManagerTheme('system', api.setOptions)
  })
})
