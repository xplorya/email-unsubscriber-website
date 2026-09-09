import { PRICE } from '$lib/utilities/constants'
import { COMPETITORS } from '$lib/utilities/comparison-data'
import type { CompetitorPage } from './types'

const them = COMPETITORS.find((c) => c.name === 'Leave Me Alone')!

const SECURITY_URL = 'https://leavemealone.com/security/'
const PRICING_URL = 'https://leavemealone.com/pricing/'

export const leaveMeAlone: CompetitorPage = {
  slug: 'leave-me-alone',
  name: 'Leave Me Alone',
  keyword: 'Leave Me Alone alternative',
  metaTitle: 'Best Leave Me Alone Alternative 2026: Runs On-Device',
  metaDescription:
    'Leave Me Alone scans on its servers and sells passes or subscriptions. Email Unsubscriber scans in your browser, read-only, for one payment. Start now.',
  comparisonName: 'Leave Me Alone',
  hero: {
    headline: 'The Leave Me Alone alternative that runs on your device and requires no subscription plan',
    subheadline:
      'Email Unsubscriber is the Leave Me Alone alternative that runs the scan on your own device, doesn\'t need write access, sends real unsubscribes, and charges once.',
    bullets: [
      'Scanning runs on your device and your emails never leave it.',
      'We unsubscribe you for real and never act without your consent.',
      `Transparent pricing without confusing tiers - a single payment gives you ${PRICE.accessDays}d of full access, with no ongoing obligations.`
    ],
    cta: 'Start unsubscribing now'
  },
  verdict:
    `Email Unsubscriber is the Leave Me Alone alternative for people who want the scan on their own device. Both tools send real unsubscribes and both serve the EU. Leave Me Alone processes mail on its servers with modify access and charges by pass or subscription. Email Unsubscriber runs in your browser, read-only, with no refresh token, for one payment covering ${PRICE.accessDays} days.`,
  comparison: {
    heading: 'Email Unsubscriber vs Leave Me Alone',
    intro:
      'Both companies publish what they access and what they charge. The rows below come from those pages, and the differences are where the scan runs, what access is kept, and how you pay.',
    rows: [
      {
        label: 'Price',
        us: {
          status: 'yes',
          text: `${PRICE.displayWithPeriod}, one payment. Nothing renews.`,
          source: '/pricing'
        },
        them: {
          status: 'warn',
          text: them.pricing,
          note: 'EU prices; the page is geo-localized. A 14-day money-back guarantee applies to paid plans.',
          source: them.pricingSource
        }
      },
      {
        label: 'Where the scan runs',
        us: { status: 'yes', text: 'In your browser, on your device.' },
        them: {
          status: 'no',
          text: 'On its servers. Metadata of your subscription emails is stored in its database.',
          source: SECURITY_URL
        }
      },
      {
        label: 'Mailbox access requested',
        us: { status: 'yes', text: 'Read-only. The app cannot send, move, or delete mail.' },
        them: {
          status: 'no',
          text: 'Gmail: “View and modify but not delete your email” plus mail settings. Microsoft: Mail.ReadWrite plus MailboxSettings.ReadWrite.',
          source: SECURITY_URL
        }
      },
      {
        label: 'Access after you close the tab',
        us: { status: 'yes', text: 'None. There is no refresh token and the session ends in about 1 hour.' },
        them: {
          status: 'no',
          text: 'Standing connection, so Rollups, Screener, and Spam Blocker can keep working.'
        }
      },
      {
        label: 'What happens to your data',
        us: { status: 'yes', text: 'Email content is never read, analyzed, or monetized.' },
        them: {
          status: 'neutral',
          text: 'States it never sells your data. Rollups “fetch, encrypt, and store the content” of selected emails.',
          source: SECURITY_URL
        }
      },
      {
        label: 'Time to a clean inbox',
        us: {
          status: 'yes',
          text: 'One scan, then bulk one-click unsubscribes in the same sitting.'
        },
        them: {
          status: 'yes',
          text: 'One scan, then one-click unsubscribes. The first 10 are free.'
        }
      },
      {
        label: 'What "unsubscribe" does',
        us: {
          status: 'yes',
          text: 'Sends the sender’s own RFC 8058 one-click request where it exists, or opens the sender’s unsubscribe link.'
        },
        them: {
          status: 'yes',
          text: 'Sends a real unsubscribe request on your behalf.'
        }
      },
      {
        label: 'Senders who keep mailing you',
        us: {
          status: 'yes',
          text: '“Still Emailing” filter flags them. Every unsubscribe is in your audit log.'
        },
        them: { status: 'yes', text: 'Block the sender; Spam Blocker filters non-compliant mail.' }
      },
      {
        label: 'Automation',
        us: {
          status: 'neutral',
          text: 'Bulk one-click unsubscribes with an undo window. No background features by design.'
        },
        them: {
          status: 'yes',
          text: 'Rollups, Screener, Spam Blocker, Do-not-disturb. Each needs the standing access above.'
        }
      },
      {
        label: 'Proof you can check',
        us: {
          status: 'yes',
          text: 'Open-source auth service. Google CASA Tier 2 validated.',
          source: '/security'
        },
        them: {
          status: 'neutral',
          text: 'Google Verified Application with annual security audits. Closed source.',
          source: SECURITY_URL
        }
      }
    ]
  },
  credit: {
    heading: 'What Leave Me Alone does well',
    body:
      'Leave Me Alone earns its reputation. It sends real unsubscribe requests instead of hiding senders, gives you 10 unsubscribes free with no card, backs paid plans with a 14-day money-back guarantee, states that it never sells your data, and encrypts what it stores. It connects to Gmail, Outlook, Yahoo, iCloud, and IMAP mailboxes, serves EU users, and its two founders answer support themselves. If you want rollup digests and a screener and accept cloud processing, it is a strong pick.'
  },
  pitfalls: {
    heading: 'Why people look for a Leave Me Alone alternative',
    intro:
      'Nobody leaves Leave Me Alone over a scandal. They leave over where the scan happens, what access stays open, and a pricing shape built for repeat use.',
    items: [
      {
        title: 'The scan happens on their servers',
        body:
          'Leave Me Alone’s security page says: “When you connect your email account we search and fetch the subscription emails from that account, and store the metadata of these emails in our database.” For Rollups it goes further and stores encrypted email content. The company limits and encrypts what it keeps, which is more than most. The mail is still read somewhere other than your own machine.',
        source: { label: 'Leave Me Alone security page', url: SECURITY_URL }
      },
      {
        title: 'Modify access, kept open',
        body:
          'To move mail into Rollups and create filters, the app asks Google for the gmail.modify scope (“View and modify but not delete your email”) plus mail settings, and asks Microsoft for Mail.ReadWrite plus MailboxSettings.ReadWrite. Those features run when you are not there, so the connection stays open until you revoke it.',
        source: { label: 'Leave Me Alone security page', url: SECURITY_URL }
      },
      {
        title: 'A pass or a subscription, after the first 10',
        body:
          'The free tier stops at 10 unsubscribes. After that you buy a seven-day pass for unlimited unsubscribes, or a monthly or yearly subscription. A pass expires after one burst of cleanup. A subscription fits ongoing use and renews until you stop it. Neither is one payment for a month of full access with nothing to renew.',
        source: { label: 'Leave Me Alone pricing page', url: PRICING_URL }
      }
    ]
  },
  fixes: {
    heading: 'How Email Unsubscriber fixes each of these',
    intro:
      'We kept what people like about Leave Me Alone, the real unsubscribes and the EU availability, and removed the server, the modify scope, and the renewal. Each point below is a design decision you can inspect.',
    items: [
      {
        title: 'The scan runs in your browser',
        body:
          'Your tab calls the Gmail or Microsoft Graph API directly. Our backend serves the scanning code and never receives a message, a subject line, or the access token. No subscription metadata is stored on our side, because none reaches it.',
        link: { label: 'See the architecture', href: '/security' }
      },
      {
        title: 'Read-only scopes and no refresh token',
        body:
          'The app asks for read-only access, so it cannot modify, move, or send mail. It never requests a refresh token, so the session ends on its own in about an hour. It has no Rollup or Screener, because both would need a standing key.',
        link: { label: 'How access works', href: '/privacy#how-it-works' }
      },
      {
        title: 'One payment for the whole month',
        body:
          `You pay once and get every feature for ${PRICE.accessDays} days with no unsubscribe cap. There is no 10-unsubscribe free tier that turns into a pass, and no plan that renews. When the ${PRICE.accessDays} days end, you are not charged again.`,
        link: { label: 'See the price', href: '/pricing' }
      },
      {
        title: 'Real unsubscribes, logged, with a violation flag',
        body:
          'The app sends the sender’s own RFC 8058 one-click request where it exists and opens the sender’s link or mailto address otherwise. Every action lands in your audit log, and the “Still Emailing” filter flags senders who keep mailing after you opted out.',
        link: { label: 'How the scan and unsubscribe work', href: '/#how-it-works' }
      }
    ]
  },
  faq: [
    {
      question: 'Do I need to migrate anything from Leave Me Alone?',
      answer:
        'No. Deactivate your Leave Me Alone account, revoke its access on your Google or Microsoft account permissions page, then sign in to Email Unsubscriber and run a scan. Unsubscribes you completed there stay completed. Rollups stop with Leave Me Alone, so senders you rolled up show up as active subscriptions if they still mail you.'
    },
    {
      question: 'Leave Me Alone is already privacy-focused. What is different?',
      answer:
        'Where the work happens. Leave Me Alone fetches your subscription emails to its servers, stores their metadata, and holds modify access with a standing connection. Email Unsubscriber runs the scan inside your browser, requests read-only access, never sends your email content or access token to our servers, and uses no refresh token. The authentication service is open source and the app passed Google’s CASA Tier 2 security assessment.'
    },
    {
      question: 'Is there a free tier like Leave Me Alone’s 10 free unsubscribes?',
      answer:
        `No free tier. You can connect a mailbox and run the scan before the payment step, and the homepage has a live preview that connects to nothing. A single payment then unlocks full access for ${PRICE.accessDays} days with no unsubscribe cap.`
    },
    {
      question: 'Does Email Unsubscriber work in the EU?',
      answer:
        'Yes. Both tools serve EU and EEA users. Email Unsubscriber is aligned with GDPR and CCPA, and you can erase your account and its records from the profile screen at any time.'
    },
    {
      question: 'Which email accounts does it support?',
      answer:
        'Personal Gmail accounts and personal Microsoft accounts such as Outlook.com, Hotmail, and Live. Work or school Microsoft accounts, Yahoo, iCloud, and IMAP mailboxes are not supported. Leave Me Alone covers those.'
    }
  ],
  closing: {
    headline: 'The Leave Me Alone alternative that keeps the scan on your machine',
    body:
      'Connect a personal Gmail or Microsoft account, run one scan in your browser, and clear the senders you never wanted. One payment and read-only access, with nothing left open on your mailbox.',
    cta: 'Start unsubscribing now'
  },
  blogSlug: 'leave-me-alone-alternative',
  card: {
    summary:
      'Privacy-minded, but it scans on its servers with modify access and sells passes or subscriptions. Compare it with a read-only, pay-once scan that runs in your browser.'
  }
}
