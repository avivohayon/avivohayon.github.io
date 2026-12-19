import { getCollection, type CollectionEntry } from 'astro:content';
import { SECTIONS, SITE, type SectionId } from '../site.config';

export type Entry = CollectionEntry<SectionId>;

/** Published entries of a section, newest first. Drafts are visible only in `astro dev`. */
export async function getPublished(section: SectionId): Promise<Entry[]> {
  const all = (await getCollection(section)) as Entry[];
  return all
    .filter((e) => import.meta.env.DEV || !e.data.draft)
    .sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** Sections that have at least one published entry, in navigation order. */
export async function liveSections() {
  const counted = await Promise.all(SECTIONS.map(async (s) => ({ ...s, entries: await getPublished(s.id) })));
  return counted.filter((s) => s.entries.length > 0);
}

export async function allPublished() {
  return (await liveSections()).flatMap((s) => s.entries.map((entry) => ({ section: s.id, entry })));
}

export const entryPath = (section: string, id: string) => `/${section}/${id}`;
export const absolute = (path: string) => new URL(path, SITE.url).href;

export function readingMinutes(body = ''): number {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** Markdown twin of an entry: front matter as plain lines, then the body with MDX imports and components removed. */
export function entryMarkdown(section: string, entry: Entry): string {
  const d = entry.data;
  const body = (entry.body ?? '')
    .split('\n')
    .filter((l) => !/^(import|export)\s/.test(l))
    .filter((l) => !/^<!--\s*visual:/.test(l.trim())) // drafting placeholders are not content
    .join('\n')
    .replace(/^#\s+.*\n/, '') // the twin adds its own title
    .trim();
  return [
    `# ${d.title}`,
    '',
    `> ${d.description}`,
    '',
    `- Author: ${SITE.author.name}`,
    `- Published: ${d.published.toISOString().slice(0, 10)}`,
    ...(d.updated ? [`- Updated: ${d.updated.toISOString().slice(0, 10)}`] : []),
    `- Tags: ${d.tags.join(', ')}`,
    `- Web page: ${absolute(entryPath(section, entry.id))}`,
    '',
    body,
    '',
  ].join('\n');
}

export const markdownResponse = (text: string) =>
  new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

export async function allTags() {
  const tags = new Map<string, { section: SectionId; entry: Entry }[]>();
  for (const item of await allPublished()) {
    for (const t of item.entry.data.tags) tags.set(t, [...(tags.get(t) ?? []), item]);
  }
  return tags;
}
