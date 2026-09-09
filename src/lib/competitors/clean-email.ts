import { PRICE } from '$lib/utilities/constants'
import { COMPETITORS } from '$lib/utilities/comparison-data'
import type { CompetitorPage } from './types'

const them = COMPETITORS.find((c) => c.name === 'Clean Email')!

const PRIVACY_URL = 'https://clean.email/privacy'
const PLANS_URL = 'https://clean.email/plans'

export const cleanEmail: CompetitorPage = {
  slug: 'clean-email',
  name: 'Clean Email',
  keyword: 'Clean Email alternative',
  metaTitle: 'Best Clean Email Alternative 2026: No Subscription',
  metaDescription:
    'Clean Email bills monthly and keeps a standing key to your mailbox. Email Unsubscriber scans in your browser, read-only, for one payment. Start now.',
  comparisonName: 'Clean Email',
  hero: {
    headline: 'The Clean Email alternative with no subscription and no standing access',
    subheadline:
      'Email Unsubscriber is the Clean Email alternative that does the job in your browser, with read-only access and a single payment instead of a subscription.',
    bullets: [
      'The scan runs in your browser and your mail content stays there.',
      'Read-only access that expires in 1hr without holding a standing key.',
      `One payment for ${PRICE.accessDays}d of full access with no renewals or annual plans.`
    ],
    cta: 'Start unsubscribing now'
  },
  verdict:
    `Email Unsubscriber is the Clean Email alternative for a one-time cleanup. Clean Email processes your mail on its cloud, keeps access to run its rules, and charges a monthly or yearly subscription. Email Unsubscriber scans inside your browser with read-only access, keeps no refresh token, and charges once for ${PRICE.accessDays} days.`,
  comparison: {
    heading: 'Email Unsubscriber vs Clean Email',
    intro:
      'Clean Email is honest about its data use. The differences below are architecture and pricing, and both are on each company’s own pages.',
    rows: [
      {
        label: 'Price',
        us: {
          status: 'yes',
          text: `${PRICE.displayWithPeriod}, one payment. Nothing renews.`,
          source: '/pricing'
        },
        them: {
          status: 'no',
          text: them.pricing + ', billed as a subscription.',
          note: `${them.pricingNote} EU price; the page is geo-localized.`,
          source: them.pricingSource
        }
      },
      {
        label: 'Where the scan runs',
        us: { status: 'yes', text: 'In your browser, on your device.' },
        them: {
          status: 'no',
          text: 'On its servers. Envelope and header data is indexed there.',
          note: 'Clean Email states that message bodies are not downloaded.',
          source: PRIVACY_URL
        }
      },
      {
        label: 'Mailbox access requested',
        us: { status: 'yes', text: 'Read-only. The app cannot send, move, or delete mail.' },
        them: {
          status: 'no',
          text: 'Read and control: delete, move, and archive.',
          source: PRIVACY_URL
        }
      },
      {
        label: 'Access after you close the tab',
        us: { status: 'yes', text: 'None. There is no refresh token and the session ends in about 1 hour.' },
        them: {
          status: 'no',
          text: 'Standing access, so Auto Clean rules can keep running.'
        }
      },
      {
        label: 'What happens to your data',
        us: { status: 'yes', text: 'Email content is never read, analyzed, or monetized.' },
        them: {
          status: 'neutral',
          text: 'States it never sells or rents your data. Indexed data is deleted 45 days after your last login if no subscription is active.',
          source: PRIVACY_URL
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
          text: 'Initial sync of the mailbox first, then unsubscribe and cleanup views.'
        }
      },
      {
        label: 'Automation',
        us: {
          status: 'neutral',
          text: 'One-click RFC 8058 unsubscribes sent for you, in bulk, with an undo window. No background rules by design.'
        },
        them: {
          status: 'yes',
          text: 'Auto Clean rules, smart folders, sender blocking, and digests. Needs the standing access above.'
        }
      },
      {
        label: 'Senders who keep mailing you',
        us: {
          status: 'yes',
          text: '“Still Emailing” filter flags them. Every unsubscribe is in your audit log.'
        },
        them: { status: 'neutral', text: 'Block or auto-delete the sender with a rule.' }
      },
      {
        label: 'EU availability and erasure',
        us: { status: 'yes', text: 'Available. GDPR-aligned, with account erasure from the profile screen.' },
        them: { status: 'yes', text: 'Available in the EU.' }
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
    heading: 'What Clean Email does well',
    body:
      'Clean Email is the widest mailbox-management suite in this category. It runs Auto Clean rules, sorts new mail into smart folders, screens first-time senders, blocks addresses, and shows what is eating your storage. It supports Gmail, Outlook, Yahoo, iCloud, and any IMAP mailbox across web, iOS, Android, and Mac, and it states that it never sells or rents your data. If you want a whole platform rather than a cleanup, it is a good one.'
  },
  pitfalls: {
    heading: 'Why people look for a Clean Email alternative',
    intro:
      'People rarely leave Clean Email over trust. They leave over the bill, the standing access, and the size of the tool compared with the size of the job.',
    items: [
      {
        title: 'A monthly bill for a weekend job',
        body:
          'Clean Email charges per connected mailbox, monthly or yearly. That is fair for someone who runs rules all year. If what you want is to clear three years of newsletters on a Saturday afternoon, you are paying for eleven months of a platform you will not open.',
        source: { label: 'Clean Email plans page', url: PLANS_URL }
      },
      {
        title: 'A standing key to your mailbox',
        body:
          'Auto Clean rules only work if the tool can reach your account when you are not there. That means read-and-control access with a persistent connection that stays open until you revoke it. Your envelope and header data is indexed on Clean Email’s servers, and it stays there for 45 days after your last login unless you keep paying.',
        source: { label: 'Clean Email privacy policy', url: PRIVACY_URL }
      },
      {
        title: 'The unsubscribe is one feature among twenty',
        body:
          'Clean Email is a mailbox operating system. Unsubscribing sits beside cleaning suggestions, smart views, screener queues, and storage reports. If you only came for the unsubscribe, the rest is surface area you have to learn, and access you have to grant, for a feature you could get from a smaller tool.'
      }
    ]
  },
  fixes: {
    heading: 'How Email Unsubscriber fixes each of these',
    intro:
      'We built the tool around the opposite trade: fewer features, no standing access, one payment. Each point below is a design decision you can inspect.',
    items: [
      {
        title: 'One payment instead of a subscription',
        body:
          `You pay once. Every feature is yours for ${PRICE.accessDays} days with no usage cap. There are no tiers and no per-mailbox pricing. When the ${PRICE.accessDays} days end, you are not charged again, because nothing was set up to charge you.`,
        link: { label: 'See the price', href: '/pricing' }
      },
      {
        title: 'Read-only access that expires on its own',
        body:
          'The app asks for read-only scopes, so it cannot delete, move, or archive anything. It never requests a refresh token, so the session ends in about an hour and there is no standing connection to revoke. We cannot run rules in the background, and that is the point.',
        link: { label: 'How access works', href: '/privacy#how-it-works' }
      },
      {
        title: 'The scan runs in your browser',
        body:
          'Your tab calls the Gmail or Microsoft Graph API directly. Our backend serves the scanning code and never receives a header, a subject line, or the access token. There is no 45-day retention window because there is no server-side copy to retain.',
        link: { label: 'See the architecture', href: '/security' }
      },
      {
        title: 'One job, done properly',
        body:
          'The app finds every subscription sender, sends the sender’s own RFC 8058 one-click request where it exists, and logs every action. The “Still Emailing” filter flags senders who ignore you, and every one of those flags stays in your audit log until you act on it. It has no smart folders or storage reports. If you want those, Clean Email is the better pick.',
        link: { label: 'How the scan and unsubscribe work', href: '/#how-it-works' }
      }
    ]
  },
  faq: [
    {
      question: 'Do I need to migrate anything from Clean Email?',
      answer:
        'No. Cancel your Clean Email subscription and revoke its access on your Google or Microsoft account permissions page, then sign in to Email Unsubscriber and run a scan. The scan reads your inbox as it is today. Filters and rules you built in Clean Email stop with Clean Email; the unsubscribes you completed there stay completed.'
    },
    {
      question: 'Is Email Unsubscriber as safe as Clean Email?',
      answer:
        'It asks for less. Clean Email needs read-and-control access and keeps a standing connection to run its rules. Email Unsubscriber requests read-only access, runs the scan inside your browser, never sends your email content or access token to our servers, and uses no refresh token. The authentication service is open source and the app passed Google’s CASA Tier 2 security assessment.'
    },
    {
      question: 'Can I try it before I pay?',
      answer:
        `Yes. You can connect a mailbox and run the scan before the payment step, and the homepage has a live preview that connects to nothing. A single payment then unlocks full access for ${PRICE.accessDays} days with no usage cap.`
    },
    {
      question: 'What do I lose by leaving Clean Email?',
      answer:
        'Background automation. Email Unsubscriber has no Auto Clean rules, smart folders, sender screener, or storage analysis, because each of those needs standing read-write access to your mailbox. You keep bulk one-click unsubscribing, violation detection, and an audit log.'
    },
    {
      question: 'Which email accounts does it support?',
      answer:
        'Personal Gmail accounts and personal Microsoft accounts such as Outlook.com, Hotmail, and Live. Work or school Microsoft accounts, Yahoo, iCloud, and IMAP mailboxes are not supported. Clean Email covers those.'
    }
  ],
  closing: {
    headline: 'The Clean Email alternative for people who want the cleanup, not the platform',
    body:
      'Connect a personal Gmail or Microsoft account, run one scan in your browser, and clear the senders you never wanted. One payment, with nothing that renews or keeps running on your mailbox.',
    cta: 'Start unsubscribing now'
  },
  blogSlug: 'clean-email-alternative',
  card: {
    summary:
      'A full mailbox suite on a monthly subscription with standing read-write access. Compare it with a one-job, one-payment scan that runs in your browser.'
  }
}
