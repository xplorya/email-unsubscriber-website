/**
 * Blog post types — derived from mdsvex frontmatter + runtime helpers.
 *
 * Authoring schema is documented in `src/content/blog/README.md`.
 */

export interface FaqItem {
  /** The question, rendered as an accordion trigger + JSON-LD `Question.name`. */
  question: string
  /** Plain-text answer. Rendered verbatim in the page AND in FAQPage JSON-LD. */
  answer: string
}

export interface HowToStep {
  /** Short imperative label, rendered as the step heading + JSON-LD `HowToStep.name`. */
  name: string
  /** Plain-text instruction. Rendered verbatim in the page AND in HowTo JSON-LD. */
  text: string
}

export interface HowTo {
  /** Headline for the step list. Defaults to the post title. */
  name?: string
  steps: HowToStep[]
}

export interface Post {
  /** Required frontmatter: post title (used in h1 + meta). */
  title: string
  /** URL-safe slug (derived from filename). */
  slug: string
  /** ISO date string (YYYY-MM-DD). */
  date: string
  /** ISO date of the last substantive revision. Absent until a post is actually revised. */
  updated?: string
  /** Short marketing excerpt shown on cards + og:description. */
  excerpt: string
  /** Author name. Defaults to "Email Unsubscriber Team". */
  author: string
  /** At least one category required. First is the "primary" category. */
  categories: string[]
  /** Optional free-form tags for similarity matching in related posts. */
  tags?: string[]
  /** Path to cover image under `/blog/covers/<slug>.<ext>` (relative to `static/`). */
  cover?: string
  /** Alt text for the cover image; falls back to the title if unset. */
  coverAlt?: string
  /** Mark a single post `true` to highlight it as the hero on `/blog`. */
  featured?: boolean
  /** If true, the post is excluded from every listing + sitemap + route. */
  draft?: boolean
  /** Optional Q&A pairs. Renders a visible FAQ section + FAQPage JSON-LD. */
  faq?: FaqItem[]
  /** Optional authored step list. Renders a visible ordered list + HowTo JSON-LD. */
  howto?: HowTo
  /** Human-readable reading time (written by remark-reading-time). */
  readingTime: string
  /** Compiled Svelte component exported from the .md file. */
  Component: unknown
}

export interface Heading {
  id: string
  text: string
  level: 2 | 3
}
