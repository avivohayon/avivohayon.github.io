import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { basename, extname } from 'node:path';

// Test builds (SITE_FIXTURES=1) also load tests/fixtures/<section>, so the checks always have content to check.
const withFixtures = process.env.SITE_FIXTURES === '1';

const loaderFor = (section: string) =>
  glob({
    base: '.',
    pattern: [
      `src/content/${section}/**/*.{md,mdx}`,
      ...(withFixtures ? [`tests/fixtures/${section}/**/*.{md,mdx}`] : []),
    ],
    generateId: ({ entry }) => basename(entry, extname(entry)),
  });

const common = z.object({
  title: z.string().min(3).max(60),
  description: z.string().min(70).max(160),
  tags: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(6),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  draft: z.boolean().default(true),
  canonical: z.url().optional(),
});

export const collections = {
  writing: defineCollection({ loader: loaderFor('writing'), schema: common }),
  notes: defineCollection({ loader: loaderFor('notes'), schema: common }),
  talks: defineCollection({
    loader: loaderFor('talks'),
    schema: common.extend({ artifactUrl: z.url().optional(), event: z.string().optional() }),
  }),
  projects: defineCollection({
    loader: loaderFor('projects'),
    schema: common.extend({
      repo: z.url().optional(),
      stack: z.array(z.string()).default([]),
      video: z.string().regex(/^[\w-]{11}$/, 'a YouTube video id').optional(), // shown as a privacy-friendly embed
    }),
  }),
  pages: defineCollection({
    loader: glob({ base: './src/content/pages', pattern: '*.{md,mdx}' }),
    schema: z.object({
      title: z.string(),
      description: z.string().min(70).max(160),
      // About page extras (optional): the photo, how I work, the path so far, links.
      photo: z.string().optional(),
      photoAlt: z.string().optional(),
      principles: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
      path: z.array(z.object({ title: z.string(), text: z.string(), now: z.boolean().optional() })).optional(),
      links: z.array(z.object({ label: z.string(), href: z.url() })).optional(),
    }),
  }),
};
