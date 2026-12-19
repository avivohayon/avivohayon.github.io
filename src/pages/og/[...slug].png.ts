// Preview images (1200x630) for link cards on LinkedIn and elsewhere, generated at build time.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { SITE } from '../../site.config';
import { TOKENS } from '../../design/tokens';
import { liveSections } from '../../lib/content';

const require = createRequire(import.meta.url);
const font = (w: number) => readFileSync(require.resolve(`@fontsource/geist/files/geist-latin-${w}-normal.woff`));
const mono = () => readFileSync(require.resolve('@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff'));

export async function getStaticPaths() {
  const pages: { params: { slug: string }; props: { title: string; kicker: string } }[] = [
    { params: { slug: 'site' }, props: { title: 'Building what comes next.', kicker: SITE.tagline } },
  ];
  for (const s of await liveSections()) {
    for (const e of s.entries) pages.push({ params: { slug: `${s.id}/${e.id}` }, props: { title: e.data.title, kicker: s.label } });
  }
  return pages;
}

const el = (style: Record<string, unknown>, children: unknown) => ({ type: 'div', props: { style, children } });

// The HoldOut mark drawn with boxes: side columns, ghost cells (outlined) and the lit center cell.
function mark(c: typeof TOKENS.color, cell: number) {
  const gap = cell / 6;
  const box = (col: number, row: number) => {
    const ghost = col === 1 && row !== 1;
    const lit = col === 1 && row === 1;
    return el({ position: 'absolute', left: col * (cell + gap), top: row * (cell + gap), width: cell, height: cell, borderRadius: cell / 6,
      background: lit ? c.accent : ghost ? 'transparent' : c.dev, border: ghost ? `2px solid ${c.ghost}` : 'none' }, '');
  };
  const cells = [0, 1, 2].flatMap((col) => [0, 1, 2].map((row) => box(col, row)));
  return el({ position: 'relative', display: 'flex', width: 3 * cell + 2 * gap, height: 3 * cell + 2 * gap }, cells);
}

export async function GET({ props }: { props: { title: string; kicker: string } }) {
  const c = TOKENS.color;
  const tree = el(
    { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: c.bg, color: c.text, fontFamily: 'Geist',
      backgroundImage: `linear-gradient(${c.line} 1px, transparent 1px), linear-gradient(90deg, ${c.line} 1px, transparent 1px)`, backgroundSize: '48px 48px' },
    [
      el({ display: 'flex', alignItems: 'center', gap: 20 }, [
        mark(c, 22),
        el({ fontSize: 34, fontWeight: 700 }, SITE.title),
        el({ fontSize: 24, color: c.faint, fontFamily: 'Geist Mono' }, SITE.byline.toLowerCase()),
      ]),
      el({ display: 'flex', flexDirection: 'column', gap: 20 }, [
        el({ fontSize: 24, color: c.accent, fontFamily: 'Geist Mono', letterSpacing: 4, textTransform: 'uppercase' }, props.kicker),
        el({ fontSize: 66, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 }, props.title),
      ]),
      el({ fontSize: 24, color: c.muted, fontFamily: 'Geist Mono' }, 'avivohayon.dev'),
    ],
  );
  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Geist', data: font(400), weight: 400, style: 'normal' },
      { name: 'Geist', data: font(700), weight: 700, style: 'normal' },
      { name: 'Geist Mono', data: mono(), weight: 400, style: 'normal' },
    ],
  });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
