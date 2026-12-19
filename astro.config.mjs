import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { holdoutCodeTheme } from './src/design/code-theme.mjs';

export default defineConfig({
  site: 'https://avivohayon.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  markdown: { shikiConfig: { theme: holdoutCodeTheme } },
  integrations: [mdx(), sitemap({ filter: (page) => !/\.(md|txt|xml|png)$/.test(page) && !page.includes('/og/') && !page.endsWith('/404') })],
});
