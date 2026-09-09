import { PRICE } from '$lib/utilities/constants'
import { COMPETITORS } from '$lib/utilities/comparison-data'
import type { CompetitorPage } from './types'

const them = COMPETITORS.find((c) => c.name === 'Unroll.me')!

const FTC_URL =
  'https://www.ftc.gov/news-events/news/press-releases/2019/12/ftc-finalizes-settlement-company-misled-consumers-about-how-it-accesses-uses-their-email'
const NYT_URL =
  'https://www.nytimes.com/2017/04/23/technology/travis-kalanick-pushes-uber-and-himself-to-the-precipice.html'
const EU_BLOCK_URL = 'https://gdpr-eu.unroll.me/'
const EU_EXIT_URL =
  'https://www.mediapost.com/publications/article/318847/unrollme-to-stop-serving-eu-users-as-gdpr-looms.html'

export const unrollMe: CompetitorPage = {
  slug: 'unroll-me',
  name: 'Unroll.me',
  keyword: 'Unroll.me alternative',
  metaTitle: 'Best Unroll.me Alternative 2026: Private, Pay Once',
  metaDescription:
    'Unroll.me shared inbox data and still blocks the EU. Email Unsubscriber scans in your browser, read-only, and you pay once. Start unsubscribing now.',
  comparisonName: 'Unroll.me',
  hero: {
    headline: 'The Unroll.me alternative that never reads your mail',
    subheadline:
      'Email Unsubscriber is the Unroll.me alternative that scans your inbox in your browser, works in the EU, and charges once.',
    bullets: [
      'Our servers never see your email content, let alone selling it.',
      'Read-only access that expires in 1hr and needs no revoking.',
      `One payment for ${PRICE.accessDays}d of full access and no ongoing subscriptions.`
    ],
    cta: 'Start unsubscribing now'
  },
  verdict:
    `Email Unsubscriber is the Unroll.me alternative for people who want the cleanup without the data trade. The scan runs in your browser, the app asks for read-only access, and the session expires on its own in about an hour. You pay once for ${PRICE.accessDays} days of full access, and it works in the EU.`,
  comparison: {
    heading: 'Email Unsubscriber vs Unroll.me',
    intro:
      'The rows below are the ones that change your exposure: who reads your mail, what access the tool keeps, what you pay with, and whether you can use it at all where you live.',
    rows: [
      {
        label: 'What happens to your email content',
        us: { status: 'yes', text: 'Never read, analyzed, or monetized. It stays in your browser.' },
        them: {
          status: 'no',
          text: 'Shared users’ e-receipts with its parent company for market-research products.',
          note: 'FTC settlement, finalized December 2019.',
          source: FTC_URL
        }
      },
      {
        label: 'Where the scan runs',
        us: { status: 'yes', text: 'In your browser, on your device.' },
        them: { status: 'no', text: 'On its cloud servers.' }
      },
      {
        label: 'Mailbox access requested',
        us: { status: 'yes', text: 'Read-only. The app cannot send, move, or delete mail.' },
        them: { status: 'no', text: them.dataAccess + '.' }
      },
      {
        label: 'Access after you close the tab',
        us: { status: 'yes', text: 'None. There is no refresh token and the session ends in about 1 hour.' },
        them: { status: 'no', text: 'Persistent connection until you revoke it.' }
      },
      {
        label: 'Price',
        us: {
          status: 'neutral',
          text: `${PRICE.displayWithPeriod}, one payment. Nothing renews.`,
          source: '/pricing'
        },
        them: {
          status: 'warn',
          text: 'Free.',
          note: them.pricingNote,
          source: them.pricingSource
        }
      },
      {
        label: 'EU and EEA availability',
        us: { status: 'yes', text: 'Available. GDPR-aligned, with account erasure from the profile screen.' },
        them: {
          status: 'no',
          text: 'Not available to EU or EEA customers since May 2018.',
          source: EU_BLOCK_URL
        }
      },
      {
        label: 'Time to a clean inbox',
        us: {
          status: 'yes',
          text: 'One scan, then bulk one-click unsubscribes in the same sitting.'
        },
        them: {
          status: 'neutral',
          text: 'One scan, then a daily Rollup digest that keeps arriving.'
        }
      },
      {
        label: 'What "unsubscribe" does',
        us: {
          status: 'yes',
          text: 'Sends the sender’s own RFC 8058 one-click request where it exists, or opens the sender’s unsubscribe link.'
        },
        them: {
          status: 'warn',
          text: 'Rollup moves chosen senders out of your inbox into a digest. The sender keeps your address.'
        }
      },
      {
        label: 'Senders who keep mailing you',
        us: {
          status: 'yes',
          text: '“Still Emailing” filter flags them. Every unsubscribe is in your audit log.'
        },
        them: { status: 'no', text: 'Not offered.' }
      },
      {
        label: 'Proof you can check',
        us: {
          status: 'yes',
          text: 'Open-source auth service. Google CASA Tier 2 validated.',
          source: '/security'
        },
        them: { status: 'neutral', text: 'Closed source.' }
      }
    ]
  },
  credit: {
    heading: 'What Unroll.me does well',
    body:
      'Unroll.me costs nothing, sets up in a minute, and its Rollup digest is a tidy idea for newsletters you want to keep but not in your inbox. It has run since 2011 and connects to the major webmail providers. If you live outside the EU, do not mind full mailbox access, and accept the data model, it still does the basic job.'
  },
  pitfalls: {
    heading: 'Why people look for an Unroll.me alternative',
    intro:
      'Three things push people off Unroll.me. Two are matters of public record, and one is how the product works.',
    items: [
      {
        title: 'It paid for “free” with your inbox',
        body:
          'In April 2017 the New York Times reported that Unroll.me’s parent company pulled Lyft receipts out of users’ mailboxes and sold the anonymized data to Uber. In December 2019 the FTC finalized a settlement alleging that Unrollme “falsely told consumers that it would not ‘touch’ their personal emails” while collecting e-receipts for market-research products. A free inbox tool has to earn its keep somewhere. This one earned it from the mail.',
        source: { label: 'FTC press release, December 2019', url: FTC_URL }
      },
      {
        title: 'It left the EU in 2018 and never came back',
        body:
          'Unroll.me deleted EU accounts on May 24, 2018, one day before GDPR took effect, saying the service “was not designed to comply with all GDPR requirements.” Open unroll.me from a European connection today and you land on a page that reads: “Currently the Unroll.Me service is not available for customers in the EU and the European Economic Area.”',
        source: { label: 'Unroll.me EU notice', url: EU_BLOCK_URL }
      },
      {
        title: 'Rollup hides mail. It does not stop the sender',
        body:
          'The Rollup bundles chosen senders into one daily digest and moves their messages out of your inbox. Your address stays on every one of those lists, the sender keeps mailing, and the digest keeps growing. If you stop using Unroll.me, the flood comes straight back.'
      }
    ]
  },
  fixes: {
    heading: 'How Email Unsubscriber fixes each of these',
    intro:
      'The privacy here is a property of the architecture, not a paragraph in a policy. Each fix below is something you can inspect.',
    items: [
      {
        title: 'The scan runs in your browser',
        body:
          'Your tab calls the Gmail or Microsoft Graph API directly. Our backend serves the scanning code and never receives a message, a subject line, or the access token. There is no server-side copy of your inbox to share, sell, or leak, because one never exists.',
        link: { label: 'See the architecture', href: '/security' }
      },
      {
        title: 'Read-only scopes and no refresh token',
        body:
          'The app asks for read-only access and nothing more, so it cannot send, move, or delete mail. It never requests a refresh token, so the session ends on its own in about an hour. There is no standing key to revoke later.',
        link: { label: 'How access works', href: '/privacy#how-it-works' }
      },
      {
        title: 'Real unsubscribes, with a log',
        body:
          'For senders that support RFC 8058, the app sends the one-click unsubscribe request the sender itself published. For the rest it opens the sender’s own link or mailto address. Every action lands in your audit log, and the “Still Emailing” filter flags any sender that keeps mailing after you opted out.',
        link: { label: 'How the scan and unsubscribe work', href: '/#how-it-works' }
      },
      {
        title: 'You pay once, and you can check the claims',
        body:
          `The authentication service is open source, and Google’s CASA Tier 2 assessment validated the app. One payment covers ${PRICE.accessDays} days of full access, so there is no subscription to cancel and no data-funded free tier behind the product.`,
        link: { label: 'See the price', href: '/pricing' }
      }
    ]
  },
  faq: [
    {
      question: 'Do I need to migrate anything from Unroll.me?',
      answer:
        'No. Revoke Unroll.me’s access on your Google or Microsoft account permissions page, then sign in to Email Unsubscriber and run a scan. The scan reads what is in your inbox today, so senders you rolled up still appear as active subscriptions if they keep mailing you.'
    },
    {
      question: 'Is it safe to connect Email Unsubscriber to my inbox?',
      answer:
        'The app requests read-only access, runs the scan inside your browser, and never sends your email content or your access token to our servers. It uses no refresh token, so access expires with your session in about an hour. The authentication service is open source and the app passed Google’s CASA Tier 2 security assessment, so you can verify the claim rather than take our word for it.'
    },
    {
      question: 'Can I try it before I pay?',
      answer:
        `Yes. You can connect a mailbox and run the scan before the payment step, and the homepage has a live preview that connects to nothing at all. A single payment then unlocks full access for ${PRICE.accessDays} days. There is no subscription and nothing to cancel.`
    },
    {
      question: 'Does Email Unsubscriber work in the EU?',
      answer:
        'Yes. Unlike Unroll.me, it serves EU and EEA users. It is aligned with GDPR and CCPA, and you can erase your account and its records from the profile screen at any time.'
    },
    {
      question: 'Which email accounts does it support?',
      answer:
        'Personal Gmail accounts and personal Microsoft accounts such as Outlook.com, Hotmail, and Live. Work or school Microsoft accounts are not supported.'
    }
  ],
  closing: {
    headline: 'The Unroll.me alternative you can check, not just trust',
    body:
      'Connect a personal Gmail or Microsoft account, run one scan in your browser, and clear the senders you never wanted. Nothing renews or leaves your device.',
    cta: 'Start unsubscribing now'
  },
  blogSlug: 'unroll-me-alternatives',
  card: {
    summary:
      'Free, funded by inbox data, and blocked in the EU since 2018. Compare it with a read-only, pay-once scan that runs in your browser.'
  }
}
