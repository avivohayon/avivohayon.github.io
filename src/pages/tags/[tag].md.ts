import { absolute, allTags, entryPath, markdownResponse } from '../../lib/content';
export async function getStaticPaths() {
  return [...(await allTags())].map(([tag, items]) => ({ params: { tag }, props: { tag, items } }));
}
export function GET({ props }: { props: { tag: string; items: { section: string; entry: { id: string; data: { title: string; description: string } } }[] } }) {
  const lines = [`# #${props.tag}`, ''];
  for (const { section, entry } of props.items) lines.push(`- [${entry.data.title}](${absolute(entryPath(section, entry.id))}.md): ${entry.data.description}`);
  return markdownResponse(lines.join('\n') + '\n');
}
