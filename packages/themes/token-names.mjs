export const PREFIX = 'orchestra'

/**
 * Mirrors the `name/kebab-no-alias` transform in build.mjs.
 * @param {string} path Dotted token path.
 * @returns {string}
 */
export const toCssVariable = (path) =>
  `--${[PREFIX, ...path.split('.').filter((part) => part !== 'alias')].join('-')}`
