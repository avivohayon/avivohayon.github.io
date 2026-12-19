# Design

Not designed yet. The design phase fills this in through the `site-design-system` skill (init mode): the brand (working name: HoldOut) and logo first, then palette, type, layout, components and motion.

## Rules that already hold

- **Every color, font, size, space and timing lives in `src/design/tokens.ts`.** Pages and components use the CSS variables (`var(--color-text)`, `var(--space-md)`), never literal values.
- `npm run check` fails on a literal color or font outside `src/design`.
- The current values are neutral placeholders.
- Articles follow the visual and navigation rules in [docs/article-standard.md](docs/article-standard.md) §2–3: table of contents, section links, reading time and progress, a visual for every key idea, styled tables, and no visual placeholder left in a published article. The design phase restyles these; it doesn't remove them.
