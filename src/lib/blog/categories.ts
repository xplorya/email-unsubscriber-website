import { getAllPosts } from './posts'
import type { Post } from './types'

export interface CategoryMeta {
  /**
   * URL segment under `/blog/category/`. Always explicit — slugifying the
   * labels produces junk for "AI & I" and "Privacy & Safety".
   */
  slug: string
  /** Visible intro paragraph on the hub page. */
  intro: string
  /** `<meta name="description">` for the hub page. Keep under 160 chars. */
  description: string
}

/**
 * Every category the authoring guide sanctions (`src/content/blog/README.md`).
 * Categories not listed here still work as `/blog` filters but get no hub page.
 */
export const CATEGORY_META: Record<string, CategoryMeta> = {
  'Privacy & Safety': {
    slug: 'privacy-safety',
    intro:
      'Every marketing email carries more than a message: tracking pixels, forwarding chains, and a data trail you never agreed to. These posts cover what senders can see, which tools quietly resell it, and how to close the gaps.',
    description:
      'How senders track you through your inbox, what unsubscribe tools collect, and how to hand over less of it.'
  },
  Guides: {
    slug: 'guides',
    intro:
      'Practical walkthroughs, written to be followed once and then forgotten. Each one takes a specific inbox problem — a sender that will not stop, a folder that never empties — and shows the shortest route out of it.',
    description:
      'Step-by-step walkthroughs for cleaning up Gmail and Outlook, from a single sender to a full inbox reset.'
  },
  'Your Inbox': {
    slug: 'your-inbox',
    intro:
      'Unsubscribing is the first pass. What keeps an inbox quiet afterwards is structure: filters that hold, folders you actually open, and a few habits worth keeping.',
    description:
      'Filters, folders, and habits that keep an inbox usable once the unsubscribing is done.'
  },
  'Your Rights': {
    slug: 'your-rights',
    intro:
      'You have more leverage than most senders let on. These posts explain what the law requires of anyone who emails you, how long they have to comply, and where to report them when they do not.',
    description:
      'What CAN-SPAM, GDPR, and CCPA require of senders — and what you can do when they ignore it.'
  },
  'Behind the Scenes': {
    slug: 'behind-the-scenes',
    intro:
      'Notes from building the product in the open: architecture calls, security audits, pricing decisions, and the reasoning we would want to read if we were the ones evaluating a tool that touches our inbox.',
    description:
      'How Email Unsubscriber is built — engineering decisions, security reviews, and the trade-offs behind them.'
  },
  'AI & I': {
    slug: 'ai-and-i',
    intro:
      'AI now sits on both ends of your inbox: writing the marketing you receive and summarising it once it arrives. These posts look at what that changes for you specifically, not for the marketers.',
    description:
      'How AI in Gmail, Apple Mail, and marketing tools is changing what lands in your inbox.'
  },
  Tools: {
    slug: 'tools',
    intro:
      'Reviews and comparisons of the tools people reach for when the inbox gets loud — what they actually do with your mailbox access, what they charge, and where ours fits.',
    description:
      'Honest comparisons of unsubscribe tools and inbox cleaners, including the ones that sell your data.'
  },
  News: {
    slug: 'news',
    intro:
      'Short posts on things that changed: sender-policy updates from Google and Yahoo, compliance milestones, and inbox-facing news worth knowing about but not worth a deep dive.',
    description:
      'Deliverability shifts, compliance milestones, and inbox-policy changes worth a short read.'
  },
  Product: {
    slug: 'product',
    intro:
      'What shipped, what we chose not to build, and why. Product notes for people using Email Unsubscriber.',
    description: 'Feature releases and product decisions for Email Unsubscriber.'
  },
  Changelog: {
    slug: 'changelog',
    intro:
      'Dated release notes — what changed in each version of Email Unsubscriber, in plain language.',
    description: 'Release notes for Email Unsubscriber.'
  }
}

const SLUG_TO_CATEGORY: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_META).map(([label, meta]) => [meta.slug, label])
)

export function getCategoryBySlug(slug: string): string | undefined {
  return SLUG_TO_CATEGORY[slug]
}

/** Label → slug, for turning `/blog` filter chips into crawlable links. */
export function getCategorySlugMap(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(CATEGORY_META).map(([label, meta]) => [label, meta.slug])
  )
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((p) => p.categories.includes(category))
}

export interface CategoryHub {
  label: string
  slug: string
  count: number
}

/** Categories that have at least one published post AND a slug entry. */
export function getCategoryHubs(): CategoryHub[] {
  const counts: Record<string, number> = {}
  for (const p of getAllPosts()) {
    for (const c of p.categories) counts[c] = (counts[c] ?? 0) + 1
  }

  const hubs: CategoryHub[] = []
  for (const [label, count] of Object.entries(counts)) {
    const meta = CATEGORY_META[label]
    if (!meta) {
      if (import.meta.env.DEV) {
        console.warn(`[blog] Category "${label}" has no CATEGORY_META entry; no hub page generated.`)
      }
      continue
    }
    hubs.push({ label, slug: meta.slug, count })
  }
  return hubs.sort((a, b) => a.label.localeCompare(b.label))
}
