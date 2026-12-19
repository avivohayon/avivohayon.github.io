// Design tokens: the only place colors, fonts, spacing and motion values may be written.
// HoldOut design (DESIGN.md): deep navy base, one aqua accent used sparingly, Geist and Geist Mono.
export const TOKENS = {
  color: {
    bg: '#0F1626', // page
    deep: '#0B111E', // hero and footer bands
    surface: '#141D30', // cards
    raised: '#1A2540', // hovered cards, code blocks
    line: '#22304A', // hairlines
    lineStrong: '#33435F', // hovered hairlines
    text: '#EDF2F8', // titles and strong text
    body: '#C9D2DE', // reading text
    muted: '#A7B3C6', // supporting text
    faint: '#8A96AB', // metadata, labels
    accent: '#3DE6C8', // aqua: the one accent, and "holdout" in every chart
    accentSoft: 'rgba(61, 230, 200, 0.14)', // accent wash behind selected items
    dev: '#8E9BB2', // "dev / training" in charts, the logo's grid
    ghost: '#5A6B88', // the logo's ghost cells
    // Article colors (DESIGN.md, "Articles"): a cool family that pops without competing with the accent.
    titleStart: '#AEEFE2', // article title gradient, night aurora: soft aqua
    titleEnd: '#B7A4FF', // to soft violet
    heading: '#EEF3FA', // section headings (##): a light, near-white cool tone
    periwinkle: '#A8C7FF', // NOTE callouts
    lilac: '#C9B8FF', // sub-headings (###), FROM ME callouts
    amber: '#FFC983', // TRAP callouts only
    noteSoft: 'rgba(168, 199, 255, 0.08)',
    noteLine: 'rgba(168, 199, 255, 0.35)',
    ideaSoft: 'rgba(61, 230, 200, 0.07)',
    ideaLine: 'rgba(61, 230, 200, 0.35)',
    meSoft: 'rgba(201, 184, 255, 0.08)',
    meLine: 'rgba(201, 184, 255, 0.35)',
    trapSoft: 'rgba(255, 201, 131, 0.07)',
    trapLine: 'rgba(255, 201, 131, 0.35)',
  },
  font: {
    sans: "'Geist', system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  size: {
    xs: '0.75rem', small: '0.875rem', text: '1.0625rem', lead: '1.25rem',
    h3: '1.25rem', h2: '1.625rem', h1: '2.75rem', display: 'clamp(2.5rem, 6vw, 4.5rem)',
  },
  space: { xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '2rem', xl: '4rem', xxl: '7rem' },
  layout: { content: '42rem', wide: '72rem' },
  radius: { sm: '6px', md: '10px', lg: '16px' },
  motion: { fast: '150ms', base: '250ms', slow: '1800ms', ease: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
} as const;

/** Motion level (DESIGN.md): 'rich' (moving grid, pulsing cell, draw-ins), 'subtle' (draw-ins once) or 'still'. */
export const MOTION: 'rich' | 'subtle' | 'still' = 'rich';

/** Renders the tokens as CSS custom properties: --color-bg, --font-sans, --space-md, ... */
export function tokensToCss(): string {
  const kebab = (k: string) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const vars = Object.entries(TOKENS).flatMap(([group, values]) =>
    Object.entries(values).map(([k, v]) => `--${group}-${kebab(k)}:${v};`),
  );
  return `:root{${vars.join('')}}`;
}
