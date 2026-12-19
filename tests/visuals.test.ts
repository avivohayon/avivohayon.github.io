import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'node-html-parser';
import { VISUALS, renderVisual } from '../src/visuals';
import { VISUAL_PLACEHOLDER, enhanceEntryHtml } from '../src/lib/enhance';

const dir = 'src/content/writing';
const placeholders = readdirSync(dir).filter((f) => f.endsWith('.md')).flatMap((f) =>
  [...readFileSync(`${dir}/${f}`, 'utf8').matchAll(VISUAL_PLACEHOLDER)].map((m) => ({ file: f, id: m[1] })));

describe('article visuals', () => {
  it('every placeholder in the articles has a drawn visual', () => {
    expect(placeholders.length).toBeGreaterThan(0);
    for (const p of placeholders) expect(VISUALS[p.id], `${p.file}: ${p.id}`).toBeDefined();
  });

  it.each(Object.keys(VISUALS))('%s is accessible and uses no literal colors or fonts', (id) => {
    const html = renderVisual(id)!;
    const svg = parse(html).querySelector('svg')!;
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.querySelector('title')?.text.length).toBeGreaterThan(5);
    expect(svg.querySelector('desc')?.text.length).toBeGreaterThan(40);
    expect(parse(html).querySelector('figcaption')?.text.length).toBeGreaterThan(20);
    expect(html).not.toMatch(/#[0-9a-fA-F]{3,8}\b(?!-)/);
    expect(html).not.toMatch(/font-family|fill="(?!none)|stroke="/);
  });

  it('a placeholder with a drawn visual becomes the visual, an unknown one stays a draft box', () => {
    const out = enhanceEntryHtml('<!-- visual: dev-holdout | x --><!-- visual: not-drawn-yet | y -->');
    expect(out).toContain('<figure class="visual" data-visual="dev-holdout" data-anim="cascade-draw">');
    expect(out).toContain('<figure class="visual-slot" data-visual="not-drawn-yet">');
  });
});
