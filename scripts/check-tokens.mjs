// Fails when a color or font is written outside src/design. Everything visual must come from the design tokens,
// so the site keeps one look. Allowed: var(--...) references. Run by `npm run check` and in CI.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const SCAN = ['src'];
const ALLOWED_DIR = join('src', 'design');
const EXT = /\.(astro|css|ts|tsx|mdx|md)$/;
const RULES = [
  { name: 'hex color', re: /#[0-9a-fA-F]{3,8}\b(?![\w-])/g },
  { name: 'rgb/hsl color', re: /\b(rgba?|hsla?|oklch|oklab)\(/g },
  { name: 'font-family', re: /font-family\s*:/g },
];

const files = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : EXT.test(p) ? [p] : [];
  });

const hits = [];
for (const file of SCAN.flatMap((d) => files(join(ROOT, d)))) {
  const rel = relative(ROOT, file);
  if (rel.startsWith(ALLOWED_DIR)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    // Markdown headings and links like [x](#anchor) are not colors.
    const text = line.replace(/\]\(#[^)]*\)/g, '').replace(/href="#[^"]*"/g, '');
    for (const r of RULES) if (text.match(r.re)) hits.push(`${rel}:${i + 1}  ${r.name}: ${line.trim()}`);
  });
}
if (hits.length) {
  console.error(`Design token check failed. Use the tokens in ${ALLOWED_DIR} instead:\n` + hits.join('\n'));
  process.exit(1);
}
console.log('Design token check passed: no colors or fonts outside src/design.');
