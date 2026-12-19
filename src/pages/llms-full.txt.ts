// /llms-full.txt: the full text of every published entry, for an agent that wants everything in one request.
import { SITE } from '../site.config';
import { allPublished, entryMarkdown } from '../lib/content';
export async function GET() {
  const parts = [`# ${SITE.title}: full text`, '', `> ${SITE.description}`, ''];
  for (const { section, entry } of await allPublished()) parts.push('---', '', entryMarkdown(section, entry));
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
