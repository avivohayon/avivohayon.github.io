import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://avivohayon.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx(), sitemap({ filter: (page) => !/\.(md|txt|xml|png)$/.test(page) && !page.includes('/og/') && !page.endsWith('/404') })],
});
