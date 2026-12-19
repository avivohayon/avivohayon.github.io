// Single source of truth for site-wide facts. Pages, SEO, feeds and agent files read from here.
export const SITE = {
  url: 'https://avivohayon.dev',
  title: 'HoldOut',
  byline: 'Aviv Ohayon',
  tagline: 'AI, technology and what comes next',
  description:
    'Aviv Ohayon builds AI solutions for real engineering work and writes about context, AI workflows, defining and measuring success, and where tech is heading.',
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

/** Landing page themes. Each links to its tag page once that tag has a published entry. */
export const THEMES = [
  { tag: 'ai-solutions', title: 'AI solutions', blurb: 'AI that does real work inside a real company: what to build, how it fits, and what it changes.' },
  { tag: 'context-engineering', title: 'Organizational context', blurb: 'Giving every AI tool the knowledge a teammate would have: curated, fresh and cited.' },
  { tag: 'evaluation', title: 'Defining and measuring success', blurb: 'Deciding what good looks like, then measuring AI systems so they improve on purpose, not by feel.' },
  { tag: 'future-of-tech', title: 'Technology, now and next', blurb: "Thoughts on today's hardest problems in technology, and where the solutions are heading." },
] as const

/** The four content sections, in navigation order. A section with no published item is hidden. */
export const SECTIONS = [
  { id: 'writing', label: 'Writing', blurb: 'Long-form articles, each complete on its own.' },
  { id: 'notes', label: 'Notes', blurb: 'Short thoughts and ideas.' },
  { id: 'talks', label: 'Talks & Artifacts', blurb: 'Talks, decks and interactive pages.' },
  { id: 'projects', label: 'Projects', blurb: 'Things I built, and the story behind each.' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];

/** The story behind the name, shown on the About page and in its Markdown twin. */
export const WHY_HOLDOUT =
  "In machine learning, the holdout is the set of examples you never train or tune on. It's the honest test: it tells you whether an improvement is real or only looks real. That's the idea behind this site: ideas tested against something they weren't built to please. The logo is an H made of nine cells, and the lit one in the middle is the piece held out.";
