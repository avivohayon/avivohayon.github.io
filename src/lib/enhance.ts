// Post-processes an entry's rendered HTML (see docs/article-standard.md):
// - section links on every h2/h3 that has an id,
// - tables wrapped so they scroll sideways on phones instead of squeezing,
// - visual placeholders (<!-- visual: id | what it shows -->) shown as boxes while drafting.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const VISUAL_PLACEHOLDER = /<!--\s*visual:\s*([a-z0-9-]+)\s*\|\s*([\s\S]*?)\s*-->/g;

export function enhanceEntryHtml(html: string): string {
  return html
    .replace(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g, (_m, level, id, inner) =>
      `<h${level} id="${id}">${inner}<a class="heading-anchor" href="#${id}"><span aria-hidden="true">#</span><span class="sr-only">Link to this section</span></a></h${level}>`)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(VISUAL_PLACEHOLDER, (_m, id, what) =>
      `<figure class="visual-slot" data-visual="${esc(id)}"><figcaption><strong>Visual to design:</strong> ${esc(what)}</figcaption></figure>`);
}
