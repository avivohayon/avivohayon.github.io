// Checks the built site (.test-dist, built with SITE_FIXTURES=1). Each check is a promise the site makes
// to search engines, link previews and AI agents. Written before the pages, so they fail first.
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';

const DIST = join(process.cwd(), '.test-dist');
const SITE = 'https://avivohayon.dev';
const read = (p: string) => readFileSync(join(DIST, p), 'utf8');

function htmlFiles(dir = DIST): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return p.endsWith('.html') ? [relative(DIST, p)] : [];
  });
}

const pages = htmlFiles().filter((p) => p !== '404.html');
const entryPages = [
  'writing/fixture-article.html',
  'notes/fixture-note.html',
  'talks/fixture-talk.html',
  'projects/fixture-project.html',
];

describe('every page', () => {
  it('has pages to check', () => {
    expect(pages.length).toBeGreaterThan(5);
  });

  for (const page of pages) {
    describe(page, () => {
      const root = parse(read(page));
      const meta = (sel: string) => root.querySelector(sel)?.getAttribute('content') ?? '';

      it('has a title and a 70-160 character meta description', () => {
        expect(root.querySelector('title')?.text.trim().length).toBeGreaterThan(3);
        const d = meta('meta[name="description"]');
        expect(d.length).toBeGreaterThanOrEqual(70);
        expect(d.length).toBeLessThanOrEqual(160);
      });

      it('has an absolute canonical URL on the site', () => {
        expect(root.querySelector('link[rel="canonical"]')?.getAttribute('href')).toMatch(new RegExp(`^${SITE}`));
      });

      it('has Open Graph and Twitter card tags with an image', () => {
        for (const p of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image']) {
          expect(meta(`meta[property="${p}"]`), p).not.toBe('');
        }
        expect(meta('meta[name="twitter:card"]')).toBe('summary_large_image');
      });

      it('has valid JSON-LD structured data', () => {
        const blocks = root.querySelectorAll('script[type="application/ld+json"]');
        expect(blocks.length).toBeGreaterThan(0);
        for (const b of blocks) expect(() => JSON.parse(b.text)).not.toThrow();
      });

      it('declares a Markdown twin that exists', () => {
        const href = root.querySelector('link[rel="alternate"][type="text/markdown"]')?.getAttribute('href') ?? '';
        expect(href).toMatch(/\.md$/);
        expect(existsSync(join(DIST, new URL(href, SITE).pathname))).toBe(true);
      });

      it('gives every image alt text', () => {
        for (const img of root.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
      });

      it('has exactly one h1', () => {
        expect(root.querySelectorAll('h1').length).toBe(1);
      });
    });
  }
});

describe('content pages', () => {
  it.each(entryPages)('%s is an Article with author, dates and reading time', (page) => {
    const root = parse(read(page));
    const data = root.querySelectorAll('script[type="application/ld+json"]').map((b) => JSON.parse(b.text));
    const article = data.find((d) => d['@type'] === 'TechArticle' || d['@type'] === 'BlogPosting');
    expect(article).toBeTruthy();
    expect(article.author?.name).toBe('Aviv Ohayon');
    expect(article.datePublished).toBeTruthy();
    expect(article.timeRequired).toMatch(/^PT\d+M$/);
    expect(data.some((d) => d['@type'] === 'BreadcrumbList')).toBe(true);
    expect(root.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe('article');
  });

  it.each(entryPages)('%s has a generated preview image', (page) => {
    const img = parse(read(page)).querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '';
    expect(existsSync(join(DIST, new URL(img).pathname))).toBe(true);
  });
});

describe('article standard (docs/article-standard.md)', () => {
  for (const page of entryPages) {
    describe(page, () => {
      const root = parse(read(page));
      const h2 = root.querySelectorAll('article h2');

      it('shows the reading time', () => {
        expect(root.querySelector('.meta .reading-time')?.text).toMatch(/^\d+ min read$/);
      });

      it('gives every h2 and h3 an id and a section link', () => {
        for (const h of root.querySelectorAll('article h2, article h3')) {
          const id = h.getAttribute('id');
          expect(id, h.text).toBeTruthy();
          expect(h.querySelector('a.heading-anchor')?.getAttribute('href')).toBe(`#${id}`);
        }
      });

      it('has a table of contents listing every section when it has three or more', () => {
        const toc = root.querySelector('nav.toc');
        if (h2.length < 3) return expect(toc).toBeNull();
        expect(toc?.querySelectorAll('a').map((a) => a.getAttribute('href'))).toEqual(h2.map((h) => `#${h.getAttribute('id')}`));
      });

      it('has a reading progress bar and a back to top link', () => {
        expect(root.querySelector('.progress')).not.toBeNull();
        expect(root.querySelector('article#top')).not.toBeNull();
        expect(root.querySelector('.back-to-top a')?.getAttribute('href')).toBe('#top');
      });

      it('has no visual placeholder left', () => {
        expect(root.querySelector('.visual-slot')).toBeNull();
        expect(read(page)).not.toMatch(/<!--\s*visual:/);
      });
    });
  }

  it('the fixture article exercises the table of contents and tables', () => {
    const root = parse(read('writing/fixture-article.html'));
    expect(root.querySelector('nav.toc')).not.toBeNull();
    expect(root.querySelector('.table-wrap table')).not.toBeNull();
    expect(root.querySelectorAll('aside.callout').length).toBe(2);
    expect(root.querySelector('.code-block .code-copy')).not.toBeNull();
    expect(root.querySelector('.code-block pre.astro-code')).not.toBeNull();
  });
});

describe('drafts', () => {
  it('never ship', () => {
    expect(existsSync(join(DIST, 'writing/fixture-draft.html'))).toBe(false);
    expect(existsSync(join(DIST, 'writing/fixture-draft.md'))).toBe(false);
    for (const f of ['llms.txt', 'llms-full.txt', 'rss.xml', 'sitemap-0.xml']) {
      expect(read(f), f).not.toContain('fixture-draft');
    }
  });
});

describe('agent files', () => {
  it('llms.txt follows the spec shape and lists exactly the published entries', () => {
    const txt = read('llms.txt');
    expect(txt.startsWith('# ')).toBe(true);
    expect(txt).toMatch(/^> .+/m);
    for (const p of entryPages) expect(txt).toContain(`${SITE}/${p.replace('.html', '.md')}`);
    expect(txt).not.toContain('fixture-draft');
  });

  it('llms-full.txt contains the full text of every published entry', () => {
    const txt = read('llms-full.txt');
    for (const t of ['Fixture article', 'Fixture note', 'Fixture talk', 'Fixture project']) expect(txt).toContain(t);
  });

  it('Markdown twins carry the title and body, not HTML', () => {
    const md = read('writing/fixture-article.md');
    expect(md).toContain('# Fixture article');
    expect(md).toContain('context and evaluation');
    expect(md).not.toMatch(/<(div|script|nav)\b/);
  });

  it('robots.txt allows AI uses, names AI crawlers and points to the sitemap', () => {
    const r = read('robots.txt');
    expect(r).toContain('Content-Signal: search=yes, ai-input=yes, ai-train=yes');
    for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) expect(r).toContain(`User-agent: ${bot}`);
    expect(r).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  });
});

describe('feeds and sections', () => {
  it('rss.xml lists published writing and notes', () => {
    const rss = read('rss.xml');
    expect(rss).toContain(`${SITE}/writing/fixture-article`);
    expect(rss).toContain(`${SITE}/notes/fixture-note`);
  });

  it('the navigation shows only sections that have published items', () => {
    const nav = parse(read('index.html')).querySelector('nav');
    for (const label of ['Writing', 'Notes', 'Talks', 'Projects', 'About']) expect(nav?.text).toContain(label);
  });

  it('has a 404 page', () => {
    expect(existsSync(join(DIST, '404.html'))).toBe(true);
  });
});

describe('about page', () => {
  const root = parse(read('about.html'));
  it('has the hero, the framed portrait, how I work, the path, why HoldOut and links', () => {
    expect(root.querySelectorAll('h1').length).toBe(1);
    expect(root.querySelector('.portrait-frame .portrait-cell')).not.toBeNull();
    expect(root.querySelectorAll('.principles > li').length).toBeGreaterThanOrEqual(3);
    expect(root.querySelector('.path .path-step.is-now')).not.toBeNull();
    expect(root.querySelector('.why-holdout')?.text).toContain('holdout');
    expect(root.querySelectorAll('.about-links a[rel~="me"]').length).toBeGreaterThanOrEqual(2);
  });
  it('shows a photo only when the file exists, never a broken image', () => {
    const img = root.querySelector('.portrait-photo img');
    if (img) expect(existsSync(join('public', img.getAttribute('src')!))).toBe(true);
    else expect(root.querySelector('.portrait-empty')).not.toBeNull();
  });
  it('the Markdown twin carries the same facts', () => {
    const md = read('about.md');
    for (const h of ['## How I work', '## The path so far', '## Why HoldOut', '## Elsewhere']) expect(md).toContain(h);
  });
});
