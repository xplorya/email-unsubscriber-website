import { API_URL } from '$lib/utilities/constants'

export interface CampaignLabel {
  source: string
  medium?: string
  name?: string
  term?: string
  content?: string
}

const MAX_LEN = 200

function field(params: URLSearchParams, key: string): string | undefined {
  const value = params.get(key)?.trim()
  return value ? value.slice(0, MAX_LEN) : undefined
}

/** Campaign label from the landing URL. No utm_source → `{ source: 'none' }` (organic baseline). */
export function readCampaignFromUrl(params: URLSearchParams): CampaignLabel {
  const hasClickId = ['gclid', 'gbraid', 'wbraid'].some((k) => field(params, k))
  // A Google click id with no UTM tags is still a Google Ads click.
  const source = field(params, 'utm_source') ?? (hasClickId ? 'google' : 'none')
  const label: CampaignLabel = { source }
  const medium = field(params, 'utm_medium') ?? (hasClickId && source === 'google' ? 'cpc' : undefined)
  const name = field(params, 'utm_campaign')
  const term = field(params, 'utm_term')
  const content = field(params, 'utm_content')
  if (medium) label.medium = medium
  if (name) label.name = name
  if (term) label.term = term
  if (content) label.content = content
  return label
}

/**
 * Server-side "website_land" funnel ping. Carries no identity and stores
 * nothing on the device, so it is not consent-gated. Fire-and-forget:
 * every failure is swallowed — attribution must never affect the page.
 */
export function pingLand(params: URLSearchParams): void {
  try {
    void fetch(`${API_URL}/funnel/land`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: 'website_land', campaign: readCampaignFromUrl(params) }),
      keepalive: true
    }).catch(() => {})
  } catch {
    // fetch unavailable — nothing to do
  }
}
