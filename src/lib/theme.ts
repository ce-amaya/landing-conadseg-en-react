import themeConfig from '../config/theme.config.json'

const toKebabCase = (value: string) => value.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)

/** Maps every key in theme.config.json `colors` to a `--color-<kebab-key>` CSS variable on :root. */
export function applyTheme(root: HTMLElement = document.documentElement) {
  for (const [key, value] of Object.entries(themeConfig.colors)) {
    root.style.setProperty(`--color-${toKebabCase(key)}`, value)
  }
  root.style.setProperty('--radius-brand', themeConfig.radius)

  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeConfig.colors.primary)
}
