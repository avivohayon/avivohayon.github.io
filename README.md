# avivohayon.dev

Personal site of Aviv Ohayon: writing, notes, talks and projects on AI engineering, organizational context and evaluation. Built with [Astro](https://astro.build). Work in progress.

## Run it

Needs Node 22.23 or newer (`.nvmrc`). On a Mac with Homebrew's `node@22`:

```bash
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
npm ci
npm run dev        # http://localhost:4321, drafts visible
```

## Checks

| Command | What it checks |
|---|---|
| `npm run check` | Types, and that no color or font is written outside the design tokens |
| `npm test` | Builds the site with test fixtures and checks every page's SEO, preview image, structured data, Markdown twin, llms.txt, robots.txt, RSS and that drafts never ship |
| `npm run lighthouse` | Lighthouse 95+ in every category, on the production build |
| `npm run safety` | Public-safety check against a private term list (runs as a pre-push hook) |

## Writing

Content lives in `src/content/<section>/` as Markdown or MDX: `writing`, `notes`, `talks`, `projects`. Every entry needs a title (≤ 60 characters), a description (70 to 160), tags, a published date and `draft: false` to ship. Drafts show only in `npm run dev`. The body starts at `##`: the page adds the title as its one `<h1>`.

**Every article follows [docs/article-standard.md](docs/article-standard.md)**: message, structure, navigation, visuals and publishing rules. The build tests enforce the parts code can check, and the site's skills read it before they write or design anything.

More: [docs/agent-readiness.md](docs/agent-readiness.md), [docs/public-safety.md](docs/public-safety.md), [DESIGN.md](DESIGN.md).
