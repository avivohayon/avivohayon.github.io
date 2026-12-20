# Article standard

The rules every article and artifact on this site follows. This file is the single source of truth. The site's own build checks enforce what can be checked by code (marked **[checked]**). The `plugin-personal-site` skills read this file from the repo before they plan, write, design or publish anything, instead of keeping their own copy. Change a rule here, and every future article and skill follows it.

## 1. Message and content

- **One complete piece, published whole.** An article is end-to-end, split into clear sections, not a series released in parts. A later "Part 2" may link back.
- **One message.** The article opens with a "short version" section of 3 to 5 bullets that a reader can stop after.
- **Method, not business.** Teach how we did it, at the level of Dani's series. **Don't name the employer**: write "a large company". No internal scores or numbers, no scale (service, team or repo counts), and no internal service, repo, tool, ticket, team or people names. Public benchmarks may be named. **[checked: `npm run safety`]**
- **Security-neutral.** Describe what a check does, never when it is skipped (no "only runs on risky changes" for a security step). Don't describe real defects, vendor setups or where company data lives. If a reader could ask "where does this data go?", answer it only with facts that were confirmed.
- **Illustrations from another world.** Diagrams with example systems use an unrelated, made-up domain (an online store, a library), never one that resembles the employer's real flows or team names.
- **Credit.** Work built with Dani Shemesh credits him by name near the top (with his OK) and links his [series](https://fullgc.github.io/designing-agentic-development-workflows-part-1/), linking his theory to our hands-on build.
- **Sources.** Every outside idea is named and linked to its original, not to a summary of it. Our own metaphors are marked as ours.
- **Honest status.** Say what is done, what was tried and failed, and what is only a next step.
- **Voice.** "We" for the work, "I" only for a personal line. Plain words, short sentences, no hype.
- **Ending.** A "What we learned" section, then a "What's next" section that links the next article.

## 2. Structure and navigation

- **Title** up to 60 characters; **description** 70 to 160 characters. **[checked]**
- **One `<h1>`**, which the page adds from the title. The body starts at `##`. **[checked]**
- **Reading time** shows under the title, computed from the text (220 words a minute), and goes into the structured data. **[checked]**
- **Table of contents.** Every article with three or more sections gets an "On this page" list: sticky beside the text on wide screens, a collapsible menu at the top on phones. It highlights the section being read. **[checked]**
- **Section links.** Every `##` and `###` heading has an id and a link icon, so any section can be shared as `page#section`. **[checked]**
- **Reading progress** bar at the top, and a **back to top** link at the end. **[checked]**
- **Callouts** set a sentence apart from the text. Start a quote with one of four markers, the same syntax GitHub uses:
  - `> [!NOTE]` background or a definition (periwinkle),
  - `> [!IDEA]` the key idea of a section (aqua),
  - `> [!ME]` a personal "I" moment or opinion (lilac),
  - `> [!TRAP]` a mistake or trap to avoid (amber).
  Use at most one or two per section, or they stop standing out. **[checked]**
- **Code** goes in fenced blocks with a language (```` ```python ````). The page highlights it in the site's colors and adds a header with the language and a copy button. **[checked]**
- **Headings carry color and numbers:** `##` sections open with a line and a small number above them that matches the table of contents; `###` are lilac; the title fades from soft aqua to soft violet. Don't number headings by hand.
- **Short sections.** A screen or two of text per section. Split anything longer with `###` headings.

## 3. Visuals

- **Every key idea gets a visual.** As a rule of thumb: a diagram for each system or flow, a chart for each comparison over numbers, a table only for short side-by-side facts. A long article without visuals isn't finished.
- **Kinds we use:** flows and pipelines, architecture and relation graphs, before/after comparisons, charts, step-by-step animations, short videos, and screenshots of real (public-safe) output.
- **Placeholders while drafting.** Where a visual will go, write `<!-- visual: <id> | <what it shows> -->` on its own line. In `npm run dev` it renders as a visible "visual goes here" box; the Markdown twin and agents don't see it.
- **Drawing a visual.** Add it to `src/visuals/index.ts` under the placeholder's id, built with the toolkit in `src/visuals/kit.ts`. The page swaps the placeholder for the drawing. Use the shared color meaning: grey-blue = script or check, aqua = AI step, lilac = a person, deep = data, amber = a problem. Give it a title, a description and a one-line caption that says the takeaway. Names in diagrams are made up. Visuals animate with the **Cascade Draw** type by default (DESIGN.md, "Animation types"). **[checked: every placeholder has a drawing; every drawing has a title, description and caption and no literal colors]**
- **A published article has no placeholders left.** **[checked: the build test fails]**
- **Every visual is accessible.** Alt text or a caption that says what it shows, readable text in diagrams, and motion that stops under `prefers-reduced-motion`. **[checked: alt text]**
- **Every visual uses the design tokens.** No color or font is written outside `src/design`. **[checked: `npm run check`]**
- **Tables** are styled by the design system: header row, row dividers, aligned columns, and horizontal scroll on phones, never a squeezed column.
- **Visuals are built for the web first.** SVG or HTML so they stay sharp, readable and searchable; images only for photos and screenshots.

## 4. Discoverability

- Search and social: meta description, canonical URL, an Open Graph image generated for each article, structured data (TechArticle, Breadcrumb), sitemap and RSS. **[checked]**
- Agents: a `.md` twin of every page, linked from its head, plus `/llms.txt` and `/llms-full.txt`. **[checked]** See [agent-readiness.md](agent-readiness.md).
- Lighthouse 95 or more in every category on the production build. **[checked: `npm run lighthouse`]**

## 5. Publishing and LinkedIn

- An article ships when `draft: false` is merged to `main` by Aviv. Claude never merges.
- One LinkedIn post per article: a small-to-medium body in the "we" voice, the link to the article, and a credit tag for Dani, shown to him before posting. No carousel or follow-up posts by default.
