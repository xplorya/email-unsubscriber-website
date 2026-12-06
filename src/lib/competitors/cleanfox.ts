import { PRICE } from '$lib/utilities/constants'
import { COMPETITORS } from '$lib/utilities/comparison-data'
import type { CompetitorPage } from './types'

const them = COMPETITORS.find((c) => c.name === 'Cleanfox')!

const FAQ_URL = 'https://www.cleanfox.io/static/faq/en.html'
const NIQ_URL = 'https://www.research-live.com/article/news/nielseniq_acquires_foxintelligence/id/5093322'

export const cleanfox: CompetitorPage = {
  slug: 'cleanfox',
  name: 'Cleanfox',
  keyword: 'Cleanfox alternative',
  metaTitle: 'Best Cleanfox Alternative 2026: No Data Selling',
  metaDescription:
    'Cleanfox is free because a market-research firm sells statistics built from your receipts. Email Unsubscriber is free too and never reads your mail. Start now.',
  comparisonName: 'Cleanfox',
  hero: {
    headline: 'The Cleanfox alternative that never sees your receipts',
    subheadline:
      'Email Unsubscriber is the Cleanfox alternative that keeps your email content in your browser, asks for read-only access, and is free without trading on your inbox.',
    bullets: [
      'Your email content never leaves your browser. There is no data panel, because there is no data.',
      'Read-only access that ends with your session, with no standing connection or background trash rule.',
      'Free for everyone, funded by optional donations. Your inbox is never the price.'
    ],
    cta: 'Start unsubscribing now'
  },
  verdict:
    'Email Unsubscriber is the Cleanfox alternative for people who want a free tool that does not trade on their inbox. Cleanfox is a free app funded by anonymized e-receipt statistics its parent company sells. Email Unsubscriber is free too, funded by optional donations. It scans inside your browser with read-only access, never receives your email content, and keeps no refresh token.',
  comparison: {
    heading: 'Email Unsubscriber vs Cleanfox',
    intro:
      'Cleanfox is open about its business model. The comparison below is between two ways of funding the same free job, and both are documented on each company’s own pages.',
    rows: [
      {
        label: 'How the tool is funded',
        us: {
          status: 'yes',
          text: `${PRICE.display}, funded by optional donations. No data monetization.`,
          source: '/pricing'
        },
        them: {
          status: 'no',
          text: 'Free. Parent company sells anonymized statistics built from the e-receipts in users’ inboxes.',
          note: them.pricingNote,
          source: them.pricingSource
        }
      },
      {
        label: 'Does it see your email content?',
        us: { status: 'yes', text: 'No. Content stays in your browser and never reaches our servers.' },
        them: {
          status: 'no',
          text: 'Yes. Order confirmations are read and anonymized to build the statistics.',
          source: FAQ_URL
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
        them: {
          status: 'no',
          text: them.dataAccess + ', needed to move mail to Trash for you.',
          source: FAQ_URL
        }
      },
      {
        label: 'Access after you close the app',
        us: { status: 'yes', text: 'None. There is no refresh token and the session ends in about 1 hour.' },
        them: {
          status: 'no',
          text: 'Standing connection, so unsubscribed senders keep getting trashed.'
        }
      },
      {
        label: 'Opting out of the data use',
        us: { status: 'yes', text: 'Nothing to opt out of. The architecture never collects it.' },
        them: {
          status: 'warn',
          text: 'A settings toggle for the statistics panel. The app still reads the mail.'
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
          text: 'Sends an unsubscribe email to the list owner and trashes the sender’s mail until they stop.',
          source: FAQ_URL
        }
      },
      {
        label: 'Senders who keep mailing you',
        us: {
          status: 'yes',
          text: '“Still Emailing” filter flags them. Every unsubscribe is in your audit log.'
        },
        them: { status: 'neutral', text: 'Mail keeps going to Trash. No violation flag.' }
      },
      {
        label: 'Platforms',
        us: { status: 'neutral', text: 'Web. Personal Gmail and personal Microsoft accounts.' },
        them: {
          status: 'yes',
          text: 'iOS and Android apps. Gmail, Outlook, Yahoo, iCloud, AOL.'
        }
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
    heading: 'What Cleanfox does well',
    body:
      'Cleanfox is a free, well-built phone app. It runs on iOS and Android, connects to Gmail, Outlook, Yahoo, iCloud, and AOL, bulk-deletes old mail, and sends a real unsubscribe request to the list owner rather than only hiding the sender. It is GDPR-compliant, it tells you the statistics panel exists, and it lets you switch that panel off. If you want a free mobile cleaner and you accept the trade knowingly, it does the job.'
  },
  pitfalls: {
    heading: 'Why people look for a Cleanfox alternative',
    intro:
      'The reason is almost always the business model. Cleanfox describes it plainly on its own FAQ page, and plenty of people read that page and go looking for a tool that is not funded by their inbox.',
    items: [
      {
        title: 'Free, because your receipts are the product',
        body:
          'Cleanfox’s FAQ says it was created by Foxintelligence, “a company which job is to anonymize the data contained in the order confirmations (e-receipts) available in the email accounts of Cleanfox’s users in order to publish and sell statistics on e-commerce.” Foxintelligence has belonged to NielsenIQ, a market-research group, since December 2021. The app is free because the aggregated shopping data inside your inbox has a buyer.',
        source: { label: 'Cleanfox FAQ', url: FAQ_URL }
      },
      {
        title: 'It has to read and delete to work',
        body:
          'To build statistics from order confirmations, the app reads the content of those emails on its servers. To keep trashing mail from senders you unsubscribed from, it needs write access and a standing connection to your account. Both are more than an unsubscribe needs. Both stay in place until you revoke them.',
        source: { label: 'NielsenIQ acquisition of Foxintelligence', url: NIQ_URL }
      },
      {
        title: 'The opt-out is a toggle, not a design',
        body:
          'You can switch the statistics panel off in settings, and that opt-out is real. You are then trusting a settings switch at a market-research company to hold, while the app keeps the same access to the same mail. A tool whose architecture cannot collect the data in the first place asks nothing of your trust.'
      }
    ]
  },
  fixes: {
    heading: 'How Email Unsubscriber fixes each of these',
    intro:
      'We fund the tool with optional donations so that your mail is never the product. Each point below is a property of the system you can inspect.',
    items: [
      {
        title: 'Your email content never reaches us',
        body:
          'Your tab calls the Gmail or Microsoft Graph API directly. Our backend serves the scanning code and never receives a message, a receipt, or the access token. There is no anonymization step because there is no data on our side to anonymize.',
        link: { label: 'See the architecture', href: '/security' }
      },
      {
        title: 'Read-only, and gone in an hour',
        body:
          'The app asks for read-only scopes, so it cannot trash, move, or send anything. It never requests a refresh token, so access ends with your session in about an hour. No background rule keeps a key to your inbox.',
        link: { label: 'How access works', href: '/privacy#how-it-works' }
      },
      {
        title: 'Funded by donations instead of a data trade',
        body:
          'Every feature is free for everyone, with no usage cap and nothing to cancel. The app asks once, after you have unsubscribed from 10 senders, whether you would like to donate, and a donation unlocks nothing extra. The scan runs in your browser, so we never receive your mail to sell.',
        link: { label: 'See how it is funded', href: '/pricing' }
      },
      {
        title: 'Real unsubscribes, with a log and a violation flag',
        body:
          'The app sends the sender’s own RFC 8058 one-click request where it exists and opens the sender’s link or mailto address otherwise. Every action lands in your audit log, and the “Still Emailing” filter flags any sender that ignores your opt-out, instead of quietly trashing their mail forever.',
        link: { label: 'How the scan and unsubscribe work', href: '/#how-it-works' }
      }
    ]
  },
  faq: [
    {
      question: 'Do I need to migrate anything from Cleanfox?',
      answer:
        'No. Delete your mailbox inside Cleanfox’s settings, revoke its access on your Google or Microsoft account permissions page, then sign in to Email Unsubscriber and run a scan. The scan reads your inbox as it is today. Unsubscribes you completed in Cleanfox stay completed.'
    },
    {
      question: 'Is Email Unsubscriber safer than Cleanfox?',
      answer:
        'It sees less. Cleanfox reads the content of your order confirmations on its servers to build statistics. Email Unsubscriber requests read-only access, runs the scan inside your browser, never sends your email content or access token to our servers, and uses no refresh token. The authentication service is open source and the app passed Google’s CASA Tier 2 security assessment.'
    },
    {
      question: 'Is Email Unsubscriber free like Cleanfox?',
      answer:
        'Yes. Every feature is free, with no trial period and no usage cap. The difference is the funding: Cleanfox is paid for by statistics built from your receipts, while Email Unsubscriber is paid for by optional donations and never receives your email content.'
    },
    {
      question: 'Does Cleanfox sell my personal data?',
      answer:
        'Cleanfox states it never shares or sells personal data to a third party, and that its parent company sells anonymized, aggregated statistics instead. That is an honest description. The point of this page is that Email Unsubscriber never receives the content in the first place, so the question does not arise.'
    },
    {
      question: 'Which email accounts does it support?',
      answer:
        'Personal Gmail accounts and personal Microsoft accounts such as Outlook.com, Hotmail, and Live, from a web browser. Work or school Microsoft accounts, Yahoo, iCloud, and AOL are not supported. Cleanfox covers Yahoo, iCloud, and AOL on mobile.'
    }
  ],
  closing: {
    headline: 'The free Cleanfox alternative that never reads your mail',
    body:
      'Connect a personal Gmail or Microsoft account, run one scan in your browser, and clear the senders you never wanted. Free, with no statistics panel or background rule left on your inbox.',
    cta: 'Start unsubscribing now'
  },
  blogSlug: 'cleanfox-alternative',
  card: {
    summary:
      'Free, funded by market-research statistics built from the receipts in your inbox. Compare it with a free, read-only scan that never sees your mail.'
  }
}
