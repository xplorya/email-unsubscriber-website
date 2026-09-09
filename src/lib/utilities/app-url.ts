import { APP_URL } from './constants'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const
const CLICK_ID_KEYS = ['gclid', 'gbraid', 'wbraid'] as const

export type CampaignDefaults = Partial<Record<(typeof UTM_KEYS)[number], string>>

/**
 * Build the app URL, forwarding any UTM params from the current page so the
 * blog -> homepage -> app funnel stays attributable across the two PostHog
 * persons (website and app don't stitch). When the landing URL carries no
 * utm_source, stamp a default so direct website -> app hops are still
 * attributed: the caller's `defaults` when given (e.g. a competitor page
 * naming itself), otherwise the homepage-referral pair. Google click ids
 * (gclid/gbraid/wbraid) ride along so a paid purchase can be matched back to
 * its click. Only non-PII campaign strings are forwarded.
 *
 * Pass `undefined` (e.g. during SSR/prerender, where searchParams isn't
 * available) to get the default-stamped URL.
 */
export function buildAppUrl(params?: URLSearchParams, defaults?: CampaignDefaults): string {
  const forwarded = new URLSearchParams()

  if (params) {
    for (const key of [...UTM_KEYS, ...CLICK_ID_KEYS]) {
      const value = params.get(key)
      if (value) forwarded.set(key, value)
    }
  }

  if (!forwarded.has('utm_source')) {
    const stamp: CampaignDefaults = defaults?.utm_source
      ? defaults
      : { utm_source: 'homepage', utm_medium: 'referral' }
    for (const key of UTM_KEYS) {
      const value = stamp[key]
      if (value) forwarded.set(key, value)
    }
  }

  return `${APP_URL}?${forwarded.toString()}`
}
