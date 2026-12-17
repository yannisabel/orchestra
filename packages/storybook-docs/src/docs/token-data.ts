import catalog from '../../../themes/dist/catalog.json'

type Tier = 'semantic' | 'primitive'
type Token = (typeof catalog.tokens)[number]

const SWATCH = {
  display: 'inline-block',
  verticalAlign: 'middle',
  height: '1.5rem',
  borderRadius: '0.25rem',
  border: '1px solid #827e88',
  marginRight: '0.5rem',
}

export const sectionsFor = (tier: Tier) =>
  catalog.groups
    .filter((group) =>
      catalog.tokens.some((t) => t.group === group.id && t.tier === tier),
    )
    .map((group) => ({
      group,
      tokens: catalog.tokens.filter(
        (t) => t.group === group.id && t.tier === tier,
      ),
    }))

export const cssName = (token: Token): string | null =>
  (token.platforms as { css?: { variable?: string } })?.css?.variable ?? null

// Inline style for the swatch (color), corner sample (radius) or size bar (dimension) of one theme value.
export const swatchStyle = (token: Token, theme: 'light' | 'dark') => {
  const value = (token.values as Record<string, string>)[theme]
  if (token.type === 'color')
    return { ...SWATCH, width: '2.5rem', background: value }
  if (token.path.startsWith('radius.'))
    return {
      display: 'block',
      width: '2.5rem',
      height: '2.5rem',
      borderTop: '2px solid #7639b6',
      borderLeft: '2px solid #7639b6',
      borderTopLeftRadius: value,
      marginBottom: '0.5rem',
    }
  return {
    display: 'inline-block',
    verticalAlign: 'middle',
    height: '0.75rem',
    borderRadius: '0.125rem',
    background: '#7639b6',
    marginRight: '0.5rem',
    width: `min(${value}, 12rem)`,
  }
}

export const valueOf = (token: Token, theme: 'light' | 'dark') =>
  (token.values as Record<string, string>)[theme]

// Text roles of the font size tokens, for example caption, paragraph and title.
export const typographyRoles = () => [
  ...new Set(
    catalog.tokens
      .filter((t) => t.path.startsWith('font.text.font-size.'))
      .map((t) => t.path.split('.').pop() as string),
  ),
]

// Semantic token of one typography kind (font-size or line-height) for a role.
export const typographyToken = (kind: string, role: string) =>
  catalog.tokens.find((t) => t.path === `font.text.${kind}.${role}`)

// Semantic tokens whose light or dark alias points at this primitive.
export const usedByOf = (path: string): string[] =>
  catalog.tokens
    .filter(
      (t) =>
        t.tier === 'semantic' &&
        (t.aliases.light === path || t.aliases.dark === path),
    )
    .map((t) => t.path)
