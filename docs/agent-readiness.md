# Agent readiness

This site is built to be read by AI agents as well as people. Decided on 2026-12-19.

## What the site serves

| File | What it is |
|---|---|
| `/llms.txt` | A Markdown map of the site: who I am, and every published page with a one-line summary. Follows the llms.txt proposal, v2. |
| `/llms-full.txt` | The full text of every published page in one file. |
| `<page>.md` | A Markdown twin of every page, at the same URL plus `.md`. Each HTML page links to its twin with `<link rel="alternate" type="text/markdown">`. |
| `robots.txt` | Allows search, AI answers and AI training, and names the main AI crawlers. |
| JSON-LD | Structured data (`TechArticle`, `BlogPosting`, `Person`, `BreadcrumbList`) that search and AI search engines read. |

The built-site tests in `tests/site.test.ts` check all of this on every build.

## The permission choice

`Content-Signal: search=yes, ai-input=yes, ai-train=yes`. The goal of the site is visibility, and it holds no business data, so every use is allowed: AI search may index it, assistants may read it to answer questions, and models may train on it.

## How the industry sees this (December 2026)

- **llms.txt** is a proposal by Jeremy Howard (Answer.AI), not a standard. Version 2 (August 2026) accepts both `page.md` and `page.html.md` twins and adds link relations for finding them. About 28% of sites publish one; coding agents use it, but no major AI platform has confirmed it reads the file to choose what to cite, and Google says AI Overviews do not use it. It costs nothing here because the content is Markdown already.
- **Content signals** (Cloudflare, 2025) add `search`, `ai-input` and `ai-train` preferences to `robots.txt`. Cloudflare's docs now also list a `use` field. Signals are preferences, not enforcement: a crawler can ignore them.
- **Cloudflare Markdown for Agents** (February 2026) converts HTML to Markdown at the edge for clients that send `Accept: text/markdown`, such as Claude Code. It needs a paid plan and proxied traffic, so this site generates its own twins instead.

## Sources

- [llmstxt.org: the /llms.txt file, v2](https://llmstxt.org/)
- [Search Engine Journal: llms.txt v2](https://www.searchenginejournal.com/llms-txt-v2-formal-markdown-linking-ai-agents/)
- [Ahrefs: 137K-site llms.txt study](https://www.ahrefs.com/blog/llmstxt-study/)
- [Cloudflare blog: Content Signals Policy](https://blog.cloudflare.com/content-signals-policy)
- [Cloudflare docs: managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt)
- [Search Engine Land: will Google comply with content signals?](https://searchengineland.com/cloudflare-content-signals-462538)
- [Cloudflare docs: Markdown for Agents](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents)
