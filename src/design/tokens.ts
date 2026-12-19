// Design tokens: the only place colors, fonts, spacing and motion values may be written.
// Placeholder values until the design phase (site-design-system init) fills them in.
export const TOKENS = {
  color: {
    bg: '#ffffff',
    surface: '#f6f6f6',
    text: '#1a1a1a',
    muted: '#595959',
    accent: '#1f5fbf',
    border: '#e3e3e3',
  },
  font: {
    sans: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  size: { text: '1.0625rem', small: '0.875rem', h1: '2.25rem', h2: '1.5rem', h3: '1.2rem' },
  space: { xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '2rem', xl: '4rem' },
  layout: { content: '42rem', wide: '64rem' },
  radius: { sm: '4px', md: '8px' },
  motion: { fast: '120ms', base: '200ms' },
} as const;

/** Renders the tokens as CSS custom properties: --color-bg, --font-sans, --space-md, ... */
export function tokensToCss(): string {
  const vars = Object.entries(TOKENS).flatMap(([group, values]) =>
    Object.entries(values).map(([k, v]) => `--${group}-${k}:${v};`),
  );
  return `:root{${vars.join('')}}`;
}
