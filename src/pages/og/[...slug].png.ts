// Preview images (1200x630) for link cards on LinkedIn and elsewhere, generated at build time.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { SITE } from '../../site.config';
import { TOKENS } from '../../design/tokens';
import { liveSections } from '../../lib/content';

const require = createRequire(import.meta.url);
const font = (w: number) => readFileSync(require.resolve(`@fontsource/inter/files/inter-latin-${w}-normal.woff`));

export async function getStaticPaths() {
  const pages: { params: { slug: string }; props: { title: string; kicker: string } }[] = [
    { params: { slug: 'site' }, props: { title: SITE.title, kicker: SITE.tagline } },
  ];
  for (const s of await liveSections()) {
    for (const e of s.entries) pages.push({ params: { slug: `${s.id}/${e.id}` }, props: { title: e.data.title, kicker: s.label } });
  }
  return pages;
}

const el = (style: Record<string, unknown>, children: unknown) => ({ type: 'div', props: { style, children } });

export async function GET({ props }: { props: { title: string; kicker: string } }) {
  const c = TOKENS.color;
  const tree = el(
    { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: c.bg, color: c.text, fontFamily: 'Inter', borderTop: `16px solid ${c.accent}` },
    [
      el({ fontSize: 30, color: c.muted }, props.kicker),
      el({ fontSize: 68, fontWeight: 700, lineHeight: 1.15 }, props.title),
      el({ fontSize: 30, color: c.accent }, 'avivohayon.dev'),
    ],
  );
  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: font(400), weight: 400, style: 'normal' },
      { name: 'Inter', data: font(700), weight: 700, style: 'normal' },
    ],
  });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
