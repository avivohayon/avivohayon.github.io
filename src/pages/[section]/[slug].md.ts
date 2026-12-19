import { entryMarkdown, liveSections, markdownResponse, type Entry } from '../../lib/content';
export async function getStaticPaths() {
  return (await liveSections()).flatMap((s) =>
    s.entries.map((entry) => ({ params: { section: s.id, slug: entry.id }, props: { section: s.id, entry } })),
  );
}
export function GET({ props }: { props: { section: string; entry: Entry } }) {
  return markdownResponse(entryMarkdown(props.section, props.entry));
}
