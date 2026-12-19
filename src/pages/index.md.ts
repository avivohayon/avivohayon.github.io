import { SITE } from '../site.config';
import { absolute, entryPath, liveSections, markdownResponse } from '../lib/content';
export async function GET() {
  const sections = await liveSections();
  const lines = [`# ${SITE.title}`, '', `> ${SITE.description}`, ''];
  for (const s of sections) {
    lines.push(`## ${s.label}`, '');
    for (const e of s.entries) lines.push(`- [${e.data.title}](${absolute(entryPath(s.id, e.id))}.md): ${e.data.description}`);
    lines.push('');
  }
  lines.push(`- [About](${absolute('/about.md')})`, '');
  return markdownResponse(lines.join('\n'));
}
