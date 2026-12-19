# Design

HoldOut's design, decided in the design grill on 2026-12-19. The values live in `src/design/tokens.ts`; this file says what they mean and why.

## Goals

Readers should: (0) like it and read easily, because nothing is over-coloured and the important parts stand out; (1) trust that I know what I'm doing; (2) feel it's current, one step ahead; (3) feel calm and secure, "the person to listen to".

## Brand

- **Name: HoldOut.** The wordmark reads **HoldOut** in Geist, with **aviv ohayon** small in Geist Mono beside it.
- **Logo:** a 3x3 data grid shaped as an **H**. The side columns are solid; the top and bottom middle cells are faint outlines (shown when large or on hover, dropped when small); the **center cell is lit in aqua**: the held-out piece. Component: `src/components/Logo.astro`; tab icon: `public/favicon.svg`.
- **Hero drawing:** two learning curves, *dev* (grey, keeps rising) and *holdout* (aqua, tells the truth).

## Palette: deep navy with one aqua accent

| Role | Token | Value |
|---|---|---|
| Page | `--color-bg` | `#0F1626` |
| Bands (hero, footer, code) | `--color-deep` | `#0B111E` |
| Cards / hovered cards | `--color-surface` / `--color-raised` | `#141D30` / `#1A2540` |
| Hairlines / hovered | `--color-line` / `--color-line-strong` | `#22304A` / `#33435F` |
| Titles / reading / supporting / metadata | `--color-text` / `body` / `muted` / `faint` | `#EDF2F8` / `#C9D2DE` / `#A7B3C6` / `#8A96AB` |
| **Accent (aqua)** | `--color-accent` | `#3DE6C8` |
| Chart "dev" and the logo grid | `--color-dev` | `#8E9BB2` |

- Blue reads as trust and calm; aqua reads as current and "signal on a screen". Hot pink was considered and dropped: memorable, but it works against calm and trust.
- **The accent is rare:** small uppercase labels, the logo's lit cell, the current section in the contents list, primary buttons, hovered borders and underlines.
- **Charts:** holdout is always aqua, dev or training is always the grey-blue.
- Dark only at launch; a light theme may come later.

## Type

- **Geist** for reading and titles; **Geist Mono** for anything that is data: labels, dates, read time, tags, section numbers, the byline. Self-hosted through Fontsource.

## Components and interaction

- **Landing page (editorial):** hero (label, one-line promise, two buttons, the curves), featured writing (2–3 cards), "What I work on" (three themes linking to tag pages), selected projects (three cards with a cover), About teaser, footer. Sections show only when they have published content.
- **Contents list:** numbered sections in Geist Mono and a rail that fills in aqua as you read, with a live percentage. Sticky beside the article on wide screens, a collapsible card on phones.
- **Hover language:** text goes grey to white; lines go dark to aqua; links get an aqua underline that grows from the left; cards light their border and lift slightly.

## Articles

- **Title** fades from soft aqua to soft violet on every line, the "night aurora" (`--color-title-start`, `--color-title-end`): two colors only, kept soft. **`##` sections** open like a new chapter: a hairline with a short aqua mark, the section number small in aqua mono above, then a bold heading in a light, near-white cool tone (`--color-heading`). **`###`** are lilac. Body text stays soft grey.
- **Callouts** (`> [!NOTE]`, `[!IDEA]`, `[!ME]`, `[!TRAP]`): an icon, a mono label, a tinted background and a border, in periwinkle, aqua, lilac and amber. Amber is used for traps only.
- **Code blocks:** the HoldOut code theme (`src/design/code-theme.mjs`: lilac keywords, aqua strings, periwinkle functions, amber numbers), a header with the language and a copy button.

## About

- **Hero:** "Hi, I'm Aviv." with the name in the title gradient, a one-line lead and three fact chips. Beside it, the portrait in the HoldOut grid: faint 3x3 lines over the photo and the center cell outlined in aqua (pulsing when motion is rich), caption "fig. 1 · the author, held out". Hovering the photo fades the grid.
- **The photo:** drop it at `public/images/about/aviv.jpg` (square, at least 640px). Until the file exists the frame shows the logo, so the page never has a broken image.
- Then the intro, **How I work** (four numbered principle cards), **The path so far** (a rail with a dot per step, the current one lit aqua), **Why HoldOut** (the story of the name next to the large logo), and links.
- The facts live in `src/content/pages/about.md` (frontmatter), so the Markdown twin carries them too.

## Visuals

- Diagrams and charts are inline SVG drawn in code (`src/visuals`), so they're sharp, light, themeable and accessible.
- **One color meaning everywhere:** grey-blue outline = a script or check, aqua = an AI step, lilac = a person, deep navy = data at rest, amber = a problem or trap. Arrows are faint grey, and aqua where the main path matters.
- Labels in Geist, small notes in Geist Mono. Each visual sits in a deep navy frame with a caption under it.
- Motion uses a named animation type (below). The relation graph is also interactive: select a page to see its type, tags and links.

## Animation types

Named so we can ask for one by name ("draw it as a Cascade Draw").

### 1. Cascade Draw

**What it does:** when a visual scrolls into view, its pieces appear one after another in reading order. Boxes and labels fade up from slightly below; arrows and chart lines draw themselves from start to end. It reads like the diagram being sketched in front of you, in the order you'd explain it.

**The look it animates (the "flow diagram" theme):** a deep navy frame (`--color-deep`, 16px corners, hairline border) with a caption under it; rounded boxes (8px) whose outline color carries the meaning (grey-blue script or check, aqua AI step, lilac person, navy data, amber problem); labels in Geist 13px, notes in Geist Mono 10.5px; faint grey arrows, aqua on the main path; dashed lines for optional or "only sometimes" paths; a small colour key at the bottom.

| Setting | Default | What it controls |
|---|---|---|
| `--cd-stagger` | 45ms | delay between pieces, in drawing order |
| `--cd-cap` | 1.4s | the longest any piece waits, so big visuals still finish quickly |
| `--cd-rise` | 6px | how far below its place a piece starts |
| `--cd-fade` | 500ms | fade-and-rise time per piece |
| `--cd-draw` | 900ms | time for a line to draw itself |
| easing | `--motion-ease` | `cubic-bezier(0.2, 0.7, 0.2, 1)`: fast start, soft landing |
| trigger | 25% visible | it plays once, the first time a visual is a quarter on screen |

**Rules:** the drawing order is the order the code draws pieces, so write a visual in the order you'd explain it. It plays only when motion is `rich`; with `subtle` or `still`, or for readers with "reduce motion", the visual is simply there. Override a setting for one visual with its `style`, as the gradual-discovery visual does to walk through its steps more slowly (`--cd-stagger: 120ms`). Code: `[data-anim="cascade-draw"]` in `src/design/base.css`, the observer in `src/layouts/EntryLayout.astro`.
- On phones a visual keeps its size and scrolls sideways inside its frame.

## Motion

- One switch, `MOTION` in `src/design/tokens.ts`: `'rich'` (now), `'subtle'` or `'still'`.
- Rich: the hero grid drifts, the held-out cell pulses, the curves draw in, sections rise in on load, cards lift on hover.
- Anyone with "reduce motion" turned on gets no animation.

## Rules that already hold

- **Every color, font, size, space and timing lives in `src/design/tokens.ts`.** Pages and components use the CSS variables (`var(--color-text)`, `var(--space-md)`), never literal values.
- `npm run check` fails on a literal color or font outside `src/design`.
- The current values are neutral placeholders.
- Articles follow the visual and navigation rules in [docs/article-standard.md](docs/article-standard.md) §2–3: table of contents, section links, reading time and progress, a visual for every key idea, styled tables, and no visual placeholder left in a published article. The design phase restyles these; it doesn't remove them.

## References (inspiration, never copied)

| Site | What to take | What to leave |
|---|---|---|
| [Dani Shemesh, fullgc](https://fullgc.github.io/designing-agentic-development-workflows-part-1/) | The side table of contents: a monospace "Contents" label, h2 and indented h3 items, a thin left rail with a lit segment on the current section. The hover effects and the "high tech" feel. Uppercase meta line (date · read time), numbered figure captions, monospace "run anatomy" diagrams, symbol-grid comparison tables. | Its exact colors and layout: the site has to feel like its own. |
| [Josh W. Comeau](https://www.joshwcomeau.com/) and his [About page](https://www.joshwcomeau.com/about-josh/) | One accent color that makes important text pop. A creative About page: each fact gets its own small visual or interaction, a cut-out photo instead of a framed headshot, a light/dark toggle. | The characters, dolls and puppets, and anything that makes the page feel crowded. |

### What the screenshots show (from Aviv, 2026-12-19)

**Josh W. Comeau, home page (dark mode)**
- Very dark blue-charcoal background, with layered dark-navy hills behind the hero: depth from a few close tones, not from many colors.
- **Hot pink only for small uppercase, letter-spaced section labels** ("ARTICLES AND TUTORIALS", "BROWSE BY CATEGORY"). Everything else is white or soft grey. That is the "one color that pops".
- A rounded, friendly geometric sans in bold for titles; a quieter grey subtitle under a title.
- The wordmark is a blue-to-violet gradient. Categories are outlined rounded chips. A few line icons in the header (search, sound, theme, RSS).
- A colorful 3D hero with a character: the energy is the reference, the character is not.

**fullgc (Dani), home page**
- Near-black neutral background with **one green accent**: a dot before the wordmark, the active nav item, a short rule under the title, the selected topic chip.
- **Monospace for everything that is data**: the wordmark, "by Dani Shemesh", topic chips, dates ("SEP 2026"), part counts, "62 min total", "23 posts", "Part 1". A clean sans for titles and reading text.
- **A hero graphic that is the brand's own idea**: a garbage-collector memory sawtooth drawn as a thin line, faded at the edges, behind the big title. The name and the picture tell the same story.
- Series shown as a bordered card with one row per part. Hairline dividers. Generous spacing.

### What that meant for HoldOut (first thoughts; the decisions above replace them)

- Dark base built from 2–3 close tones, plus **one accent** used sparingly, like Josh's pink labels and Dani's green details. Hard pink is the candidate.
- Monospace for data (dates, read time, counts, tags, the contents label); a clean sans for reading.
- **A hero line drawing that tells the HoldOut story**, the way the sawtooth tells fullgc's. Idea: two learning curves, a training curve that keeps improving and a holdout curve that tells the truth, drawn as one thin animated line.
- Outlined chips for tags, hairline dividers, bordered rows for a series.

Still open: whether the contents list also shows `###` sections, the About page photo treatment, and the article visuals.
