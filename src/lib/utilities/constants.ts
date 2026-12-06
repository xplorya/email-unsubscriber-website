export const APP_URL = 'https://app.email-unsubscriber.com'
export const CONTACT_EMAIL = 'contact@email-unsubscriber.com'
export const GDPR_EMAIL = 'gdpr@email-unsubscriber.com'
export const COMPANY_NAME = 'Micro Solutions LLC'
export const COMPANY_UIC = "208705224"
export const SITE_URL = 'https://email-unsubscriber.com'
export const STATS_URL = 'https://stats.email-unsubscriber.com/stats.json'

/**
 * Backend base URL, mirroring the webapp's VITE_ENVIRONMENT switch. `/api` is the
 * weighted live route (stable/canary per rollout). Fallback is `/api` because the
 * CF Pages build sets no variable; `vite dev` targets the local backend so local
 * work never pings production.
 */
export const API_URL = ((): string => {
  const env = import.meta.env
  switch (env?.VITE_ENVIRONMENT) {
    case '.dev': return 'http://localhost:3020'
    case '.dev-deployed': return 'https://api.email-unsubscriber.com/api-dev'
    case '.staging': return 'https://api.email-unsubscriber.com/api-staging'
    case '.prod': return 'https://api.email-unsubscriber.com/api'
  }
  return env?.DEV ? 'http://localhost:3020' : 'https://api.email-unsubscriber.com/api'
})()

const PRICE_AMOUNT = '2.99'
const PRICE_SYMBOL = '€'
const PRICE_CURRENCY = 'EUR'
const ACCESS_DAYS = 30

/**
 * Placeholder price — the only place the number lives. Every surface (pricing
 * card, comparison table, JSON-LD offers, /pricing.md) reads from here.
 */
export const PRICE = {
  /** Machine-readable amount for schema.org `Offer.price` */
  amount: PRICE_AMOUNT,
  /** ISO 4217 code for schema.org `Offer.priceCurrency` */
  currency: PRICE_CURRENCY,
  symbol: PRICE_SYMBOL,
  display: `${PRICE_SYMBOL}${PRICE_AMOUNT}`,
  accessDays: ACCESS_DAYS,
  /** ISO 8601 duration for schema.org `Offer.eligibleDuration` */
  accessDuration: `P${ACCESS_DAYS}D`,
  displayWithPeriod: `${PRICE_SYMBOL}${PRICE_AMOUNT} / ${ACCESS_DAYS} days`
} as const

export const SOCIAL_LINKS = {
  x: 'https://x.com/EUnsubscriber',
  linkedin: 'https://www.linkedin.com/company/emailunsubapp',
  facebook: 'https://www.facebook.com/EmailUnsubApp',
  instagram: 'https://www.instagram.com/emailunsubapp'
} as const

/**
 * Site-wide announcement ribbon, shown sticky under the header on every page.
 * `id` keys the reader's dismissal: change it for a new announcement so it shows
 * again to people who closed the previous one. Set to `null` to hide the ribbon.
 */
export const ANNOUNCEMENT: { id: string; text: string; detail?: string } | null = {
  id: 'now-free-2026-12',
  text: 'Email Unsubscriber is now FREE',
  detail: 'No paywall. Scan and unsubscribe as much as you like.'
}
