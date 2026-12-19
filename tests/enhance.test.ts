// Unit tests for the entry HTML enhancer (docs/article-standard.md §2-3).
import { describe, it, expect } from 'vitest';
import { enhanceEntryHtml } from '../src/lib/enhance';

describe('enhanceEntryHtml', () => {
  it('adds a section link to h2 and h3 headings with an id', () => {
    const out = enhanceEntryHtml('<h2 id="why">Why</h2><h3 id="how">How</h3><h4 id="x">X</h4>');
    expect(out).toContain('<h2 id="why">Why<a class="heading-anchor" href="#why">');
    expect(out).toContain('<a class="heading-anchor" href="#how">');
    expect(out).not.toContain('href="#x"');
  });

  it('wraps tables so they scroll on phones', () => {
    expect(enhanceEntryHtml('<table><tr><td>a</td></tr></table>')).toBe(
      '<div class="table-wrap"><table><tr><td>a</td></tr></table></div>',
    );
  });

  it('turns a visual placeholder into a visible, escaped box', () => {
    const out = enhanceEntryHtml('<!-- visual: rag-vs-wiki | RAG <vs> wiki -->');
    expect(out).toContain('<figure class="visual-slot" data-visual="rag-vs-wiki">');
    expect(out).toContain('RAG &lt;vs&gt; wiki');
  });
});
