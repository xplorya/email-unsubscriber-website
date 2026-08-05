import { PRICE } from './constants'

export interface ComparisonEntry {
  name: string
  privacy: string
  pricing: string
  /** Public page the pricing claim was read from. Rendered as a source link. */
  pricingSource?: string
  /** Provenance / precision caveat shown under the price. */
  pricingNote?: string
  dataAccess: string
  features: string
  persistentAccess: string
}

/**
 * Date the competitor pricing below was last checked against the linked
 * sources. Bump this whenever a `pricing` or `pricingSource` value changes —
 * undated comparative pricing claims are both an AEO and a legal problem.
 *
 * All figures are EU rates. Competitor pricing pages are geo-localized and US
 * visitors are shown different (often lower) numbers, so never patch a value
 * from a US-region reading.
 */
export const COMPETITOR_PRICING_AS_OF = '2026-08-05'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

function formatAsOf(iso: string): string {
  const [year, month, day] = iso.split('-')
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`
}

export const COMPETITOR_PRICING_AS_OF_LABEL = formatAsOf(COMPETITOR_PRICING_AS_OF)

export const US: ComparisonEntry = {
  name: 'Email Unsubscriber',
  privacy: 'On your device in full isolation',
  pricing: PRICE.displayWithPeriod,
  pricingSource: '/pricing',
  dataAccess: 'Read-only, <a href="/privacy#how-it-works" target="_blank" rel="noopener noreferrer" class="underline hover:text-(--color-accent)">browser-contained</a>',
  features: 'Unwanted emails detection<br>' +
    'Real unsubscribing assistance<br>' +
    'Filtering and cleanup assistance<br>' +
    'Unsubscribe Violation Detection<br>' +
    'Coupons & discounts<br>' +
    'Audit Log',
  persistentAccess: 'No, refresh tokens not utilized by design'
}

export const COMPETITORS: ComparisonEntry[] = [
  {
    name: 'Unroll.me',
    privacy: 'On their cloud',
    pricing: 'Free — FTC action over e-receipt sharing (2019)',
    pricingSource: 'https://www.ftc.gov/enforcement/cases-proceedings/172-3139/unrollme-inc-matter',
    pricingNote: 'The FTC alleged it told users it would not "touch" their personal emails while sharing e-receipts with parent company Slice Technologies, which used the purchase data in market-research products it sells. Settlement finalized December 2019.',
    dataAccess: 'Full read/write access',
    features: 'Unsubscribing<br>' +
      'Rollup digest',
    persistentAccess: 'Yes'
  },
  {
    name: 'Clean Email',
    privacy: 'On their cloud',
    pricing: '€11.99 / month',
    pricingSource: 'https://clean.email/plans',
    pricingNote: 'The 1-account plan. Their 5- and 10-account plans cost more.',
    dataAccess: 'Full read/write access',
    features: 'Unsubscribing<br>' +
      'Auto categories and digests<br>' +
      'Cleaning rules<br>' +
      'Sender blocking<br>' +
      'Email size analysis',
    persistentAccess: 'Yes'
  },
  {
    name: 'Leave Me Alone',
    privacy: 'On their cloud',
    pricing: '€17 / 7 days unlimited<br>Or limited features for €8 / month<br>Free tier: 10 unsubscribes',
    pricingSource: 'https://leavemealone.com/pricing/',
    dataAccess: 'Full read/write access',
    features: 'Unsubscribing<br>' +
      'Rollup digests<br>' +
      'Automatic filtering<br>' +
      'Curated blocklists<br>' +
      'Two addresses under one account',
    persistentAccess: 'Yes'
  },
  {
    name: 'Cleanfox',
    privacy: 'On their cloud',
    pricing: 'Free — monetizes anonymized e-receipt data',
    pricingSource: 'https://www.cleanfox.io/static/faq/en.html',
    pricingNote: 'Parent company Foxintelligence (NielsenIQ since December 2021) states it sells aggregated, anonymized market-research statistics rather than personal data.',
    dataAccess: 'Full read/write access',
    features: 'Unsubscribing<br>' +
      'Bulk deletes<br>' +
      'Automatic filtering<br>' +
      'Sources scoring<br>' +
      'Carbon footprint tracker',
    persistentAccess: 'Yes'
  }
]

export const COMPARISON_FEATURES = [
  { label: 'Pricing', key: 'pricing' as const },
  { label: 'Data processing', key: 'privacy' as const },
  { label: 'Granted Permissions', key: 'dataAccess' as const },
  { label: 'Persistent Access', key: 'persistentAccess' as const },
  { label: 'Features', key: 'features' as const }
]
