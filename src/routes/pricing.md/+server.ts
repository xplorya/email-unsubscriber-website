import { SITE_URL, APP_URL, PRICE } from '$lib/utilities/constants'

export const prerender = true

export function GET() {
  const body = `# Email Unsubscriber — Pricing

Email Unsubscriber is a privacy-first email unsubscribe tool for Gmail and personal Microsoft/Outlook accounts. It is free, with no paywall and no subscription.

## Price

- **Price:** ${PRICE.display} (${PRICE.amount} ${PRICE.currency})
- **Billing:** none. Not a subscription — nothing recurs and there is nothing to cancel.
- **Tiers:** none. Everyone gets every feature.
- **Usage limits:** none. Unlimited scans and unlimited unsubscribes.
- **Funding:** optional one-time donations, offered once in the app after you have unsubscribed from 10 senders. A donation unlocks nothing extra. The product is never funded by user data.

### What is included

- In-browser inbox scanning — email content is processed on your device and never reaches our servers.
- RFC 8058 one-click unsubscribes, plus assisted unsubscribing for senders without one-click support.
- Unsubscribe violation detection ("Still Emailing") for senders that keep mailing after you unsubscribe.
- An audit log of every unsubscribe action you take.

### Access and permissions

Donating does not grant Email Unsubscriber access to your mailbox. The scan runs in your browser under read-only OAuth scopes, the email access token is never sent to our backend, and no refresh tokens are used — access expires with your session.

Work and school Microsoft accounts are not supported. Personal Microsoft accounts and Gmail only.

## Links

- Pricing page: ${SITE_URL}/pricing
- Product overview: ${SITE_URL}/
- Security and architecture: ${SITE_URL}/security
- Privacy policy: ${SITE_URL}/privacy
- Terms of service: ${SITE_URL}/terms
- App: ${APP_URL}
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  })
}
