<script lang="ts">
  import { browser } from '$app/environment'
  import { page } from '$app/state'
  import { SITE_URL, PRICE } from '$lib/utilities/constants'
  import { buildAppUrl } from '$lib/utilities/app-url'
  import {
    US as us,
    COMPETITORS as competitors,
    COMPETITOR_PRICING_AS_OF,
    COMPETITOR_PRICING_AS_OF_LABEL
  } from '$lib/utilities/comparison-data'
  import { icons } from '$lib/icons'
  import Pricing from '$lib/components/sections/Pricing.svelte'

  // Forward incoming UTM params through the marketing-site -> app hop (SSR-safe:
  // searchParams is only read in the browser; prerender gets the default).
  const appUrl = $derived(buildAppUrl(browser ? page.url.searchParams : undefined))

  const pageTitle = 'Pricing - Email Unsubscriber'
  const pageDescription =
    'Email Unsubscriber is free: every feature, unlimited scans and unsubscribes, no paywall and no subscription. Funded by optional donations, never by your data.'
  const canonical = `${SITE_URL}/pricing`
  const ORG_ID = `${SITE_URL}#organization`

  // Answers are rendered verbatim below AND emitted as FAQPage JSON-LD from the
  // same strings — Google flags structured data that does not match the page.
  const faq = [
    {
      question: 'Is Email Unsubscriber really free?',
      answer:
        'Yes. Every feature is free for everyone, with no paywall, no trial and no account plan. You can scan and unsubscribe as much as you like.'
    },
    {
      question: 'How does a free unsubscribe tool make money?',
      answer:
        'Through optional one-time donations. After you have unsubscribed from 10 senders, the app asks once whether you would like to chip in. A donation unlocks nothing extra, and saying no changes nothing.'
    },
    {
      question: 'Do you sell my data to stay free?',
      answer:
        'No. The scan runs inside your browser, so your email content never reaches our servers and there is nothing for us to sell. We never read, analyze, or monetize your email content.'
    },
    {
      question: 'Is it a subscription?',
      answer:
        'No. There is no subscription and nothing to cancel. A donation is a single payment that never renews.'
    },
    {
      question: 'Are there tiers, add-ons or usage caps?',
      answer:
        'No. There is one level of access and it includes every feature: in-browser inbox scanning, one-click unsubscribes, unsubscribe violation detection for senders who keep emailing you, and an audit log of every unsubscribe you make.'
    },
    {
      question: 'Does donating give Email Unsubscriber access to my mailbox?',
      answer:
        'No. Donations and mailbox access are separate. The scan runs inside your browser under read-only permissions, your email content never reaches our servers, and the access token is never sent to our backend. We do not use refresh tokens, so access expires with your session.'
    }
  ]

  const productJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Email Unsubscriber',
    description: pageDescription,
    url: canonical,
    category: 'Email management software',
    brand: { '@id': ORG_ID },
    offers: {
      '@type': 'Offer',
      url: canonical,
      price: PRICE.amount,
      priceCurrency: PRICE.currency,
      availability: 'https://schema.org/InStock',
      seller: { '@id': ORG_ID }
    }
  }).replace(/</g, '\\u003c')

  const faqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  }).replace(/</g, '\\u003c')

  const priceRows = [us, ...competitors]
  const pricingNotes = priceRows.filter((entry) => entry.pricingNote)
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <link rel="canonical" href={canonical} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta property="og:url" content={canonical} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Email Unsubscriber" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
  {@html `<script type="application/ld+json">${productJsonLd}</script>`}
  {@html `<script type="application/ld+json">${faqJsonLd}</script>`}
</svelte:head>

<Pricing headingTag="h1" />

<section class="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-4xl mx-auto">
    <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">How that compares</h2>
    <p class="mt-3 text-(--color-text-secondary)">
      EU pricing, checked against each provider's own page on
      <time datetime={COMPETITOR_PRICING_AS_OF}>{COMPETITOR_PRICING_AS_OF_LABEL}</time>.
      These pages are geo-localized, so figures differ outside the EU. Follow each source
      link to see what you would pay.
    </p>

    <div class="mt-8 overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr>
            <th class="p-3 text-sm font-medium text-(--color-text-secondary) border-b border-(--color-border)">Tool</th>
            <th class="p-3 text-sm font-medium text-(--color-text-secondary) border-b border-(--color-border)">What it costs</th>
            <th class="p-3 text-sm font-medium text-(--color-text-secondary) border-b border-(--color-border)">Source</th>
          </tr>
        </thead>
        <tbody>
          {#each priceRows as entry, i (entry.name)}
            <tr class={i === 0 ? 'bg-(--color-accent-light)' : ''}>
              <td class="p-3 text-sm border-b border-(--color-border) {i === 0 ? 'font-semibold text-(--color-text)' : 'text-(--color-text-secondary)'}">
                {entry.name}
              </td>
              <td class="p-3 text-sm border-b border-(--color-border) {i === 0 ? 'font-semibold text-(--color-text)' : 'text-(--color-text-secondary)'}">
                {@html entry.pricing}
                {#if entry.pricingNote}
                  <sup><a href="#note-{pricingNotes.indexOf(entry) + 1}" class="ml-0.5 text-(--color-accent-text) no-underline">{pricingNotes.indexOf(entry) + 1}</a></sup>
                {/if}
              </td>
              <td class="p-3 text-sm border-b border-(--color-border) text-(--color-text-secondary)">
                {#if i === 0}
                  <span class="text-xs">This page</span>
                {:else if entry.pricingSource}
                  <a
                    href={entry.pricingSource}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    class="text-xs underline hover:text-(--color-accent)"
                  >
                    Source
                  </a>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    {#if pricingNotes.length > 0}
      <ol class="mt-6 space-y-2 text-xs text-(--color-text-secondary)">
        {#each pricingNotes as entry, i (entry.name)}
          <li id="note-{i + 1}" class="scroll-mt-24">
            <span class="font-medium text-(--color-text)">{i + 1}. {entry.name}:</span>
            {entry.pricingNote}
          </li>
        {/each}
      </ol>
    {/if}

    <p class="mt-6 text-sm text-(--color-text-secondary)">
      <a href="/#comparison" class="underline hover:text-(--color-accent)">See the full feature and privacy comparison</a>
    </p>
  </div>
</section>

<section class="section-fade-top bg-(--color-bg-secondary) py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-3xl mx-auto">
    <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">Pricing questions</h2>
    <div class="mt-8 flex flex-col gap-3">
      {#each faq as item (item.question)}
        <details class="faq-item rounded-xl border border-(--color-border) bg-(--color-bg-secondary-solid) overflow-hidden">
          <summary class="faq-question flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-semibold text-(--color-text) hover:text-(--color-accent-text)">
            <span>{item.question}</span>
            <span class="faq-chevron inline-flex w-5 h-5 shrink-0 text-(--color-accent) [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">{@html icons.chevronDown}</span>
          </summary>
          <p class="px-5 pb-5 text-(--color-text-secondary) leading-relaxed">{item.answer}</p>
        </details>
      {/each}
    </div>

    <a
      href={appUrl}
      class="mt-10 inline-block px-6 py-3.5 text-lg font-semibold rounded-lg bg-(--color-accent) text-white hover:bg-(--color-accent-hover) transition-colors duration-200"
    >
      Get Started
    </a>
  </div>
</section>

<style>
  .faq-item[open] {
    border-color: var(--color-accent-border);
  }

  .faq-question {
    list-style: none;
  }

  .faq-question::-webkit-details-marker {
    display: none;
  }

  .faq-question:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: -2px;
    border-radius: 0.75rem;
  }

  .faq-chevron {
    transition: transform 0.25s ease;
  }

  .faq-item[open] .faq-chevron {
    transform: rotate(180deg);
  }

  @media (prefers-reduced-motion: reduce) {
    .faq-chevron {
      transition: none;
    }
  }
</style>
