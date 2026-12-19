import { getEntry } from 'astro:content';
import { markdownResponse } from '../lib/content';
export async function GET() {
  const about = (await getEntry('pages', 'about'))!;
  return markdownResponse(`# ${about.data.title}\n\n> ${about.data.description}\n\n${about.body?.trim() ?? ''}\n`);
}
