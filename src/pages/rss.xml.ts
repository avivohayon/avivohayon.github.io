import rss from '@astrojs/rss';
import { SITE } from '../site.config';
import { entryPath, getPublished } from '../lib/content';
export async function GET() {
  const items = [];
  for (const section of ['writing', 'notes'] as const) {
    for (const e of await getPublished(section)) {
      items.push({ title: e.data.title, description: e.data.description, pubDate: e.data.published, link: entryPath(section, e.id), categories: [...e.data.tags] });
    }
  }
  items.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
  return rss({ title: SITE.title, description: SITE.description, site: SITE.url, items, customData: `<language>${SITE.lang}</language>` });
}
