# Design

Not designed yet. The design phase fills this in through the `site-design-system` skill (init mode): the brand and logo first, then palette, type, layout, components and motion. This file records what Aviv already asked for, so nothing is lost before then.

## Brand (decided)

- **Name: HoldOut.** The wordmark in the header reads **HoldOut**, with **Aviv Ohayon** next to it in small type, as a byline mark.
- **Logo** used everywhere the brand appears: header, the browser tab icon (favicon, which replaces the placeholder), the social preview images and the newsletter. The tab icon must be recognizable at 16 pixels.

## Look and feel (Aviv's direction)

- **Minimal but rich.** Few elements, each done with care: depth, light, motion. Creative, but not busy: no mascots, dolls or puppet characters.
- **Dark base with one standout accent.** A mostly dark palette, plus one strong "pop" color (a hard pink is the reference) used only where something matters: key phrases, the current section, calls to action. Our own palette, not a copy.
- **"High tech" feeling.** Monospace accents for labels and metadata, fine borders and grid lines, careful hover effects.

## References (inspiration, never copied)

| Site | What to take | What to leave |
|---|---|---|
| [Dani Shemesh, fullgc](https://fullgc.github.io/designing-agentic-development-workflows-part-1/) | The side table of contents: a monospace "Contents" label, h2 and indented h3 items, a thin left rail with a lit segment on the current section. The hover effects and the "high tech" feel. Uppercase meta line (date · read time), numbered figure captions, monospace "run anatomy" diagrams, symbol-grid comparison tables. | Its exact colors and layout: the site has to feel like its own. |
| [Josh W. Comeau](https://www.joshwcomeau.com/) and his [About page](https://www.joshwcomeau.com/about-josh/) | One accent color that makes important text pop. A creative About page: each fact gets its own small visual or interaction, a cut-out photo instead of a framed headshot, a light/dark toggle. | The characters, dolls and puppets, and anything that makes the page feel crowded. |

Open questions for the design grill: the exact palette and accent, fonts, whether the table of contents also lists `###` sections (the fullgc reference does), the logo concept, light mode or dark only, and how much motion.

## Rules that already hold

- **Every color, font, size, space and timing lives in `src/design/tokens.ts`.** Pages and components use the CSS variables (`var(--color-text)`, `var(--space-md)`), never literal values.
- `npm run check` fails on a literal color or font outside `src/design`.
- The current values are neutral placeholders.
- Articles follow the visual and navigation rules in [docs/article-standard.md](docs/article-standard.md) §2–3: table of contents, section links, reading time and progress, a visual for every key idea, styled tables, and no visual placeholder left in a published article. The design phase restyles these; it doesn't remove them.
