import { absolute, entryPath, liveSections, markdownResponse } from '../lib/content';
export async function getStaticPaths() {
  return (await liveSections()).map((s) => ({ params: { section: s.id }, props: { s } }));
}
export async function GET({ props }: { props: { s: Awaited<ReturnType<typeof liveSections>>[number] } }) {
  const { s } = props;
  const lines = [`# ${s.label}`, '', `> ${s.blurb}`, ''];
  for (const e of s.entries) lines.push(`- [${e.data.title}](${absolute(entryPath(s.id, e.id))}.md): ${e.data.description}`);
  return markdownResponse(lines.join('\n') + '\n');
}
