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
    const out = enhanceEntryHtml('<!-- visual: not-drawn-yet | RAG <vs> wiki -->');
    expect(out).toContain('<figure class="visual-slot" data-visual="not-drawn-yet">');
    expect(out).toContain('RAG &lt;vs&gt; wiki');
  });

  it('turns [!NOTE], [!IDEA], [!ME] and [!TRAP] quotes into callouts, and leaves plain quotes alone', () => {
    const out = enhanceEntryHtml('<blockquote>\n<p>[!TRAP]\nA <strong>trap</strong>.</p>\n</blockquote><blockquote><p>Plain.</p></blockquote>');
    expect(out).toContain('<aside class="callout callout-trap" aria-label="Trap">');
    expect(out).toContain('<p class="callout-label">Trap</p><p>A <strong>trap</strong>.</p>');
    expect(out).toContain('<blockquote><p>Plain.</p></blockquote>');
    for (const t of ['NOTE', 'IDEA', 'ME']) expect(enhanceEntryHtml(`<blockquote><p>[!${t}] x</p></blockquote>`)).toContain('class="callout callout-');
  });

  it('gives code blocks a header with the language and a copy button', () => {
    const out = enhanceEntryHtml('<pre class="astro-code holdout" style="x" tabindex="0" data-language="python"><code>a</code></pre>');
    expect(out).toContain('<figure class="code-block"><figcaption class="code-head"><span class="code-lang">python</span><button type="button" class="code-copy">Copy</button>');
    expect(out).toContain('<code>a</code></pre></figure>');
  });
});
