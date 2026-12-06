<script lang="ts">
  import { browser } from '$app/environment'
  import { page as appPage } from '$app/state'
  import { ALTERNATIVES, alternativePath } from '$lib/competitors'
  import { SITE_URL } from '$lib/utilities/constants'
  import { buildAppUrl } from '$lib/utilities/app-url'
  import { captureEvent } from '$lib/utilities/posthog'
  import { revealStaggered } from '$lib/utilities/scroll-reveal'
  import { icons } from '$lib/icons'
  import RelatedAlternatives from '$lib/components/alternatives/RelatedAlternatives.svelte'

  const pageTitle = 'Compare Unsubscribe App Alternatives 2026'
  const pageDescription =
    'Unroll.me, Clean Email, Cleanfox and Leave Me Alone compared one at a time with a free, read-only unsubscribe app that scans in your browser.'
  const canonical = `${SITE_URL}/alternatives`

  // SSR-safe: searchParams is only read in the browser, so prerender gets the
  // default-stamped URL.
  const appUrl = $derived(
    buildAppUrl(browser ? appPage.url.searchParams : undefined, {
      utm_source: 'website',
      utm_medium: 'alternative-page',
      utm_campaign: 'alternatives-hub'
    })
  )

  const CHECKS = [
    {
      icon: icons.monitor,
      title: 'Where the scan runs',
      body:
        'A cloud tool copies your mail to its servers. A browser tool reads it on your device and sends nothing back.'
    },
    {
      icon: icons.lock,
      title: 'What access it keeps',
      body:
        'Read-only access that expires with your session is a different thing from a standing read-write key.'
    },
    {
      icon: icons.creditCard,
      title: 'What funds it',
      body:
        'Free tools that hold your inbox usually pay for themselves with your inbox. Email Unsubscriber is free too, but it is funded by optional donations and never receives your mail.'
    }
  ]

  const itemListJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Email Unsubscriber alternative comparisons',
    numberOfItems: ALTERNATIVES.length,
    itemListElement: ALTERNATIVES.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.keyword,
      url: `${SITE_URL}${alternativePath(item)}`
    }))
  }).replace(/</g, '\\u003c')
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
  {@html `<script type="application/ld+json">${itemListJsonLd}</script>`}
</svelte:head>

<section class="px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
  <div class="max-w-7xl mx-auto">
    <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-(--color-text) leading-[1.15]">
      Email Unsubscriber vs the alternatives
    </h1>
    <p class="mt-5 text-lg text-(--color-text-secondary) leading-relaxed max-w-3xl">
      The most-searched unsubscribe apps, compared one at a time on the things that change your
      exposure: where the scan runs, what access the tool keeps, and what you pay with.
    </p>
  </div>
</section>

<section class="section-fade-top bg-(--color-bg-secondary) py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">
      When you compare an unsubscribe app, check
    </h2>

    <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
      {#each CHECKS as check, i (check.title)}
        <div
          use:revealStaggered={{ delay: i * 80 }}
          class="card-elevated rounded-xl border border-(--color-border) bg-(--color-bg) p-6"
        >
          <span class="inline-flex w-8 h-8 text-(--color-accent) [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">
            {@html check.icon}
          </span>
          <h3 class="mt-4 text-lg font-semibold text-(--color-text)">{check.title}</h3>
          <p class="mt-2 text-(--color-text-secondary) leading-relaxed">{check.body}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<RelatedAlternatives pages={ALTERNATIVES} heading="Pick the tool you are leaving" />

<section class="section-fade-top bg-(--color-bg-secondary) py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-3xl mx-auto text-center">
    <p class="text-(--color-text-secondary)">
      <a href="/#comparison" class="underline hover:text-(--color-accent)">
        See the full side-by-side table
      </a>
    </p>

    <a
      href={appUrl}
      onclick={() => captureEvent('get_started_click', { location: 'alternatives-hub' })}
      class="hub-cta-button mt-8 inline-block px-8 py-4 text-lg font-semibold rounded-lg bg-(--color-accent) text-white hover:bg-(--color-accent-hover) transition-all duration-200"
    >
      Start unsubscribing now
    </a>
  </div>
</section>

<style>
  .hub-cta-button {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  }

  .hub-cta-button:hover {
    box-shadow:
      0 10px 15px -3px rgba(0, 0, 0, 0.1),
      0 4px 6px -4px rgba(0, 0, 0, 0.1),
      0 0 20px var(--color-accent-glow);
  }

  @media (prefers-reduced-motion: reduce) {
    .hub-cta-button,
    .hub-cta-button:hover {
      transition: none !important;
    }
  }
</style>
