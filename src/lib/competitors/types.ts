/**
 * Data contract for the programmatic "<competitor> alternative" landing pages.
 * One `CompetitorPage` object per competitor drives `/[slug]-alternative`
 * and the `/alternatives` hub. Copy lives in the data files, layout in
 * `$lib/components/alternatives/*`.
 */

export type CellStatus = 'yes' | 'no' | 'warn' | 'neutral'

export interface ComparisonCell {
  status: CellStatus
  /** Rendered with `{@html}` so a `<br>` or inline link is allowed. Static, first-party copy only. */
  text: string
  /** Small print under the text (provenance, caveat). */
  note?: string
  /** Public page the claim was read from. Rendered as a "Source" link with `nofollow`. */
  source?: string
}

export interface ComparisonRow {
  label: string
  us: ComparisonCell
  them: ComparisonCell
}

export interface SourcedItem {
  title: string
  body: string
  source?: { label: string; url: string }
}

export interface FixItem {
  title: string
  body: string
  link?: { label: string; href: string }
}

export interface FaqItem {
  question: string
  answer: string
}

export interface CompetitorPage {
  /** URL segment: the page is served at `/${slug}-alternative`. */
  slug: string
  /** Display name, e.g. "Unroll.me". */
  name: string
  /** Exact target phrase, e.g. "Unroll.me alternative". Used in headings and the breadcrumb. */
  keyword: string
  /** `<title>`. Under 60 characters and includes "2026". */
  metaTitle: string
  /** `<meta name="description">`. Under 155 characters. */
  metaDescription: string
  /** `name` of the matching `COMPETITORS` entry in `comparison-data.ts` (single source of EU pricing). */
  comparisonName: string
  hero: {
    headline: string
    subheadline: string
    bullets: readonly [string, string, string]
    cta: string
  }
  /** 40-60 word direct answer rendered right under the hero. Answer engines quote this block. */
  verdict: string
  comparison: {
    heading: string
    intro: string
    rows: ComparisonRow[]
  }
  /** What the competitor does well. Keeps the page fair and every negative claim defensible. */
  credit: { heading: string; body: string }
  pitfalls: { heading: string; intro: string; items: SourcedItem[] }
  fixes: { heading: string; intro: string; items: FixItem[] }
  faq: FaqItem[]
  closing: { headline: string; body: string; cta: string }
  /** Slug of the long-form post under `/blog/` for this competitor. */
  blogSlug: string
  /** Hub card copy on `/alternatives`. */
  card: { summary: string }
}
