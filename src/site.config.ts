// Single source of truth for site-wide facts. Pages, SEO, feeds and agent files read from here.
export const SITE = {
  url: 'https://avivohayon.dev',
  title: 'Aviv Ohayon',
  tagline: 'AI engineering, organizational context and evaluation',
  description:
    'Aviv Ohayon writes about AI engineering: organizational context for AI tools, measuring and improving AI workflows, and the systems behind them.',
  lang: 'en',
  locale: 'en_US',
  author: {
    name: 'Aviv Ohayon',
    jobTitle: 'AI Solutions Software Engineer',
    url: 'https://avivohayon.dev/about',
    sameAs: ['https://www.linkedin.com/in/aviv-ohayon-197993200/', 'https://github.com/avivohayon'],
  },
  social: {
    github: 'https://github.com/avivohayon',
    linkedin: 'https://www.linkedin.com/in/aviv-ohayon-197993200/',
  },
} as const;

/** The four content sections, in navigation order. A section with no published item is hidden. */
export const SECTIONS = [
  { id: 'writing', label: 'Writing', blurb: 'Long-form articles, each complete on its own.' },
  { id: 'notes', label: 'Notes', blurb: 'Short thoughts and ideas.' },
  { id: 'talks', label: 'Talks & Artifacts', blurb: 'Talks, decks and interactive pages.' },
  { id: 'projects', label: 'Projects', blurb: 'Things I built, and the story behind each.' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];
