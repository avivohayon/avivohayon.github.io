import { getEntry } from 'astro:content';
import { markdownResponse } from '../lib/content';
import { WHY_HOLDOUT } from '../site.config';
export async function GET() {
  const about = (await getEntry('pages', 'about'))!;
  const d = about.data;
  const parts = [`# ${d.title}`, `> ${d.description}`, about.body?.trim() ?? ''];
  if (d.principles?.length) parts.push('## How I work', d.principles.map((p) => `- **${p.title}.** ${p.text}`).join('\n'));
  if (d.path?.length) parts.push('## The path so far', d.path.map((p) => `- **${p.title}.** ${p.text}`).join('\n'));
  parts.push('## Why HoldOut', WHY_HOLDOUT);
  if (d.links?.length) parts.push('## Elsewhere', d.links.map((l) => `- [${l.label}](${l.href})`).join('\n'));
  return markdownResponse(parts.join('\n\n') + '\n');
}
