/**
 * Color parsing and WCAG contrast, shared by the token catalog and the
 * design-tokens-cli brand overrides.
 * @module themes/contrast
 */

/**
 * Parses `#rgb`, `#rrggbb`, `#rrggbbaa`, and `rgb()/rgba()` values.
 * @param {string} value
 * @returns {{ r: number, g: number, b: number, a: number } | null}
 */
export const parseColor = (value) => {
  const hex = value.trim().match(/^#([\da-f]{3,8})$/i)
  if (hex) {
    let digits = hex[1]
    if (digits.length === 3 || digits.length === 4) {
      digits = [...digits].map((digit) => digit + digit).join('')
    }
    if (digits.length !== 6 && digits.length !== 8) return null
    const [r, g, b, a = 255] = digits.match(/../g).map((p) => parseInt(p, 16))
    return { r, g, b, a: a / 255 }
  }
  const fn = value.match(/^rgba?\(([^)]+)\)$/i)
  if (!fn) return null
  const [r, g, b, a = 1] = fn[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number)
  return [r, g, b, a].some(Number.isNaN) ? null : { r, g, b, a }
}

const luminance = ({ r, g, b }) => {
  const [lr, lg, lb] = [r, g, b].map((channel) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}

/**
 * WCAG 2 contrast ratio between two opaque colors.
 * @param {{ r: number, g: number, b: number }} foreground
 * @param {{ r: number, g: number, b: number }} background
 * @returns {number}
 */
export const contrastRatio = (foreground, background) => {
  const [lighter, darker] = [
    luminance(foreground),
    luminance(background),
  ].toSorted((a, b) => b - a)
  return (lighter + 0.05) / (darker + 0.05)
}
