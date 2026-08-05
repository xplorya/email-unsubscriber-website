import { SITE_URL, APP_URL, PRICE } from '$lib/utilities/constants'

export const prerender = true

export function GET() {
  const body = `# Email Unsubscriber — Pricing

Email Unsubscriber is a privacy-first email unsubscribe tool for Gmail and personal Microsoft/Outlook accounts. It has one paid tier and no subscription.

## Full Access

- **Price:** ${PRICE.display} (${PRICE.amount} ${PRICE.currency})
- **Billing:** one-off payment. Not a subscription — nothing recurs and there is nothing to cancel.
- **Access period:** ${PRICE.accessDays} days from purchase.
- **Tiers:** none. One price, one level of access.
- **Usage limits:** none. Unlimited scans and unlimited unsubscribes for the ${PRICE.accessDays} days.

### What is included

- In-browser inbox scanning — email content is processed on your device and never reaches our servers.
- RFC 8058 one-click unsubscribes, plus assisted unsubscribing for senders without one-click support.
- Unsubscribe violation detection ("Still Emailing") for senders that keep mailing after you unsubscribe.
- An audit log of every unsubscribe action you take.
- Referral program: earn discount coupons when people who sign up through your referral link pay.

### What happens after ${PRICE.accessDays} days

Paid access ends. You are not charged again and no subscription continues in the background.

### Access and permissions

Paying does not grant Email Unsubscriber access to your mailbox. The scan runs in your browser under read-only OAuth scopes, the email access token is never sent to our backend, and no refresh tokens are used — access expires with your session.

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
