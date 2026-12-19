// Post-processes an entry's rendered HTML (see docs/article-standard.md):
// - section links on every h2/h3 that has an id,
// - tables wrapped so they scroll sideways on phones instead of squeezing,
// - visual placeholders (<!-- visual: id | what it shows -->) replaced by the drawn visual from src/visuals,
//   or shown as a box while that visual isn't drawn yet,
// - callouts: a quote that starts with [!NOTE], [!IDEA], [!ME] or [!TRAP] becomes a styled box,
// - code blocks get a header with the language and a copy button.
import { renderVisual } from '../visuals';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const VISUAL_PLACEHOLDER = /<!--\s*visual:\s*([a-z0-9-]+)\s*\|\s*([\s\S]*?)\s*-->/g;

const ICON: Record<string, string> = {
  note: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  idea: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  trap: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
};
export const CALLOUTS: Record<string, { kind: string; label: string }> = {
  NOTE: { kind: 'note', label: 'Note' },
  IDEA: { kind: 'idea', label: 'Key idea' },
  ME: { kind: 'me', label: 'From me' },
  TRAP: { kind: 'trap', label: 'Trap' },
};

function callout(type: string, body: string): string {
  const c = CALLOUTS[type];
  const icon = `<svg class="callout-icon" viewBox="0 0 24 24" aria-hidden="true">${ICON[c.kind]}</svg>`;
  return `<aside class="callout callout-${c.kind}" aria-label="${c.label}">${icon}<div class="callout-body"><p class="callout-label">${c.label}</p>${body}</div></aside>`;
}

export function enhanceEntryHtml(html: string): string {
  return html
    .replace(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g, (_m, level, id, inner) =>
      `<h${level} id="${id}">${inner}<a class="heading-anchor" href="#${id}"><span aria-hidden="true">#</span><span class="sr-only">Link to this section</span></a></h${level}>`)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<blockquote>\s*<p>\[!(NOTE|IDEA|ME|TRAP)\]\s*(?:<br\s*\/?>)?\s*([\s\S]*?)<\/blockquote>/g, (_m, type, rest) =>
      callout(type, `<p>${rest.trim()}`))
    .replace(/<pre class="astro-code([^"]*)"([^>]*?)data-language="([^"]*)"([^>]*)>([\s\S]*?)<\/pre>/g, (_m, cls, a, lang, b, code) =>
      `<figure class="code-block"><figcaption class="code-head"><span class="code-lang">${esc(lang)}</span><button type="button" class="code-copy">Copy</button></figcaption><pre class="astro-code${cls}"${a}data-language="${lang}"${b}>${code}</pre></figure>`)
    .replace(VISUAL_PLACEHOLDER, (_m, id, what) => renderVisual(id) ??
      `<figure class="visual-slot" data-visual="${esc(id)}"><figcaption><strong>Visual to design:</strong> ${esc(what)}</figcaption></figure>`);
}
