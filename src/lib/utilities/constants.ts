export const APP_URL = 'https://app.email-unsubscriber.com'
export const CONTACT_EMAIL = 'contact@email-unsubscriber.com'
export const GDPR_EMAIL = 'gdpr@email-unsubscriber.com'
export const COMPANY_NAME = 'Micro Solutions LLC'
export const COMPANY_UIC = "208705224"
export const SITE_URL = 'https://email-unsubscriber.com'
export const STATS_URL = 'https://stats.email-unsubscriber.com/stats.json'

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
