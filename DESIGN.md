# Design

Not designed yet. The design phase fills this in through the `site-design-system` skill (init mode): the brand (working name: HoldOut) and logo first, then palette, type, layout, components and motion.

## Rules that already hold

- **Every color, font, size, space and timing lives in `src/design/tokens.ts`.** Pages and components use the CSS variables (`var(--color-text)`, `var(--space-md)`), never literal values.
- `npm run check` fails on a literal color or font outside `src/design`.
- The current values are neutral placeholders.
