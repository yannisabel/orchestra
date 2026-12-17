// Full story titles in sidebar order. The index sorts with the storySorts preset hook,
// because nested storySort group orders are not applied to the sidebar.
const STORY_ORDER = [
  'Introduction',
  'Infrastructure/Architecture',
  'Infrastructure/Deployment',
  'Design tokens/Overview',
  'Design tokens/Guidance',
  'Design tokens/Component layer',
  'Design tokens/Semantic tokens',
  'Design tokens/Primitive tokens',
  'Adapters/Web CSS',
  'Adapters/Writing an adapter',
  'Tools/Design tokens CLI',
]

const rank = (title: string) => {
  const index = STORY_ORDER.indexOf(title)
  return index === -1 ? STORY_ORDER.length : index
}

export const storySorts = (existing: unknown[] = []) => [
  ...existing,
  (a: { title: string }, b: { title: string }) =>
    rank(a.title) - rank(b.title) || a.title.localeCompare(b.title),
]
