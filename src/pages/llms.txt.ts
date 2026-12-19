// /llms.txt: a map of the site for AI agents, following https://llmstxt.org (v2).
import { SITE } from '../site.config';
import { absolute, entryPath, liveSections } from '../lib/content';
export async function GET() {
  const lines = [
    `# ${SITE.title}`,
    '',
    `> ${SITE.description}`,
    '',
    `Every page has a Markdown version at the same URL plus ".md". ${absolute('/llms-full.txt')} holds the full text of everything published.`,
    '',
  ];
  for (const s of await liveSections()) {
    lines.push(`## ${s.label}`, '');
    for (const e of s.entries) lines.push(`- [${e.data.title}](${absolute(entryPath(s.id, e.id))}.md): ${e.data.description}`);
    lines.push('');
  }
  lines.push('## Optional', '', `- [About ${SITE.author.name}](${absolute('/about.md')})`, `- [RSS feed](${absolute('/rss.xml')})`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
