// A tiny SVG toolkit for article visuals (docs/article-standard.md §3, DESIGN.md "Visuals").
// Colors and fonts come only from CSS classes in src/design/base.css, never from here.
// Node kinds share one meaning across every visual:
//   code  = a deterministic step (a script, a check)      -> grey-blue outline
//   ai    = a step a model does                           -> aqua
//   human = a person decides                              -> lilac
//   store = data at rest (sources, a store, a wiki)       -> deep fill
//   warn  = a problem or trap                             -> amber
//   plain = neutral
export type Kind = 'code' | 'ai' | 'human' | 'store' | 'warn' | 'plain';

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let order = 0;
/** Animation order: each drawn piece gets the next index, so visuals draw in reading order. */
const next = () => order++;

/** Call before drawing a visual, so its pieces animate in order from zero. */
export function startVisual() { order = 0; }

export function svg(id: string, w: number, h: number, title: string, desc: string, body: string[]): string {
  const inner = body.join('');
  return `<svg class="v" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-t ${id}-d" xmlns="http://www.w3.org/2000/svg">` +
    `<title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)}</desc>` +
    `<defs><marker id="${id}-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="v-ah" d="M0 1 L9 5 L0 9 z"/></marker>` +
    `<marker id="${id}-ahx" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="v-ah-x" d="M0 1 L9 5 L0 9 z"/></marker></defs>` +
    inner.replace(/MARKER/g, `${id}-ah`) + `</svg>`;
}

/** A box with a centered label (one or more lines) and an optional small mono sub-label. */
export function box(x: number, y: number, w: number, h: number, label: string | string[], kind: Kind = 'plain', sub?: string, extra = ''): string {
  const lines = Array.isArray(label) ? label : [label];
  const lh = 16;
  const total = lines.length * lh + (sub ? 14 : 0);
  let ty = y + h / 2 - total / 2 + 12;
  const t = lines.map((l) => { const s = `<text class="v-t" x="${x + w / 2}" y="${ty}" text-anchor="middle">${esc(l)}</text>`; ty += lh; return s; }).join('');
  const s = sub ? `<text class="v-s" x="${x + w / 2}" y="${ty + 1}" text-anchor="middle">${esc(sub)}</text>` : '';
  return `<g class="v-node v-${kind}" style="--i:${next()}" ${extra}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${t}${s}</g>`;
}

/** An arrow along a path. Pass points; a two-point arrow is a straight line, more points make an elbow. */
export function arrow(points: [number, number][], opts: { accent?: boolean; dashed?: boolean; label?: string; lx?: number; ly?: number } = {}): string {
  const d = 'M' + points.map((p) => p.join(' ')).join(' L');
  const cls = ['v-edge', opts.accent ? 'v-edge-x' : '', opts.dashed ? 'v-dash' : ''].join(' ').trim();
  const marker = opts.accent ? 'MARKERx' : 'MARKER';
  const label = opts.label ? `<text class="v-s v-elabel" x="${opts.lx}" y="${opts.ly}" text-anchor="middle">${esc(opts.label)}</text>` : '';
  // pathLength lets solid lines draw in; dashed lines keep real lengths so their dashes stay visible.
  const len = opts.dashed ? '' : ' pathLength="1"';
  return `<g class="v-node" style="--i:${next()}"><path class="${cls}"${len} d="${d}" marker-end="url(#${marker})"/>${label}</g>`;
}

/** A free text line. cls: 'v-t' (label), 'v-s' (small mono), 'v-h' (panel heading), 'v-k' (kicker in accent). */
export function text(x: number, y: number, s: string, cls = 'v-t', anchor: 'start' | 'middle' | 'end' = 'start'): string {
  return `<text class="${cls} v-node" style="--i:${next()}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(s)}</text>`;
}

/** A small numbered badge, used to mark problems or steps. */
export function badge(x: number, y: number, n: number | string, kind: Kind = 'warn'): string {
  return `<g class="v-node v-badge v-${kind}" style="--i:${next()}"><circle cx="${x}" cy="${y}" r="10"/><text class="v-s" x="${x}" y="${y + 4}" text-anchor="middle">${esc(String(n))}</text></g>`;
}

/** A panel: a faint rounded frame with a heading, to group a side of a comparison. */
export function panel(x: number, y: number, w: number, h: number, heading: string, kicker?: string): string {
  return `<g class="v-node v-panel" style="--i:${next()}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>` +
    (kicker ? `<text class="v-k" x="${x + 16}" y="${y + 22}">${esc(kicker)}</text>` : '') +
    `<text class="v-h" x="${x + 16}" y="${y + (kicker ? 42 : 26)}">${esc(heading)}</text></g>`;
}

/** The colour key: which kinds a visual uses. */
export function legend(x: number, y: number, kinds: Kind[]): string {
  const names: Record<Kind, string> = { code: 'script / check', ai: 'AI step', human: 'person', store: 'data', warn: 'problem', plain: 'step' };
  let cx = x;
  return `<g class="v-legend v-node" style="--i:${next()}">` + kinds.map((k) => {
    const s = `<g class="v-${k}"><rect x="${cx}" y="${y - 9}" width="12" height="12" rx="3"/><text class="v-s" x="${cx + 18}" y="${y + 1}">${names[k]}</text></g>`;
    cx += 30 + names[k].length * 7;
    return s;
  }).join('') + `</g>`;
}

/** A free path (curves, chart lines, outlines). */
export function path(d: string, cls: string, attrs = ''): string {
  return `<path class="${cls} v-node" style="--i:${next()}" pathLength="1" d="${d}" ${attrs}/>`;
}

export function rect(x: number, y: number, w: number, h: number, cls: string, rx = 4): string {
  return `<rect class="${cls} v-node" style="--i:${next()}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
}

export function circle(cx: number, cy: number, r: number, cls: string, attrs = ''): string {
  return `<circle class="${cls} v-node" style="--i:${next()}" cx="${cx}" cy="${cy}" r="${r}" ${attrs}/>`;
}
