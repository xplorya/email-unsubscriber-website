<script lang="ts">
  import { browser } from '$app/environment'
  import { page as appPage } from '$app/state'
  import { ALTERNATIVES, alternativePath, type CompetitorPage } from '$lib/competitors'
  import { SITE_URL } from '$lib/utilities/constants'
  import { buildAppUrl } from '$lib/utilities/app-url'
  import { captureEvent } from '$lib/utilities/posthog'
  import Hero from '$lib/components/sections/Hero.svelte'
  import ComparisonMatrix from '$lib/components/alternatives/ComparisonMatrix.svelte'
  import PointList from '$lib/components/alternatives/PointList.svelte'
  import FaqAccordion from '$lib/components/alternatives/FaqAccordion.svelte'
  import ClosingCta from '$lib/components/alternatives/ClosingCta.svelte'
  import RelatedAlternatives from '$lib/components/alternatives/RelatedAlternatives.svelte'

  let { data }: { data: { page: CompetitorPage } } = $props()

  const competitor = $derived(data.page)
  const canonical = $derived(`${SITE_URL}${alternativePath(competitor)}`)
  const related = $derived(ALTERNATIVES.filter((item) => item.slug !== competitor.slug))
  const blogHref = $derived(`/blog/${competitor.blogSlug}`)

  // SSR-safe: searchParams is only read in the browser, so prerender gets the
  // default-stamped URL.
  const appUrl = $derived(
    buildAppUrl(browser ? appPage.url.searchParams : undefined, {
      utm_source: 'website',
      utm_medium: 'alternative-page',
      utm_campaign: `${competitor.slug}-alternative`
    })
  )

  // Answers are rendered verbatim by FaqAccordion AND emitted as FAQPage
  // JSON-LD from the same strings — Google flags structured data that does not
  // match the page.
  const faqJsonLd = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: competitor.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
      }))
    }).replace(/</g, '\\u003c')
  )
</script>

<svelte:head>
  <title>{competitor.metaTitle}</title>
  <meta name="description" content={competitor.metaDescription} />
  <link rel="canonical" href={canonical} />
  <meta property="og:title" content={competitor.metaTitle} />
  <meta property="og:description" content={competitor.metaDescription} />
  <meta property="og:url" content={canonical} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Email Unsubscriber" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={competitor.metaTitle} />
  <meta name="twitter:description" content={competitor.metaDescription} />
  {@html `<script type="application/ld+json">${faqJsonLd}</script>`}
</svelte:head>

<Hero
  headline={competitor.hero.headline}
  subtitle={competitor.hero.subheadline}
  bullets={competitor.hero.bullets}
  ctaLabel={competitor.hero.cta}
  ctaHref={appUrl}
  ctaLocation={`alternative:${competitor.slug}:hero`}
  secondaryLabel="or try the live preview"
  secondaryHref="/#demo"
/>

<section class="pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-3xl mx-auto">
    <p
      class="border-l-4 border-(--color-accent) bg-(--color-accent-light) rounded-r-lg px-5 py-4 text-base sm:text-lg leading-relaxed text-(--color-text)"
    >
      {competitor.verdict}
    </p>
  </div>
</section>

<ComparisonMatrix page={competitor} />

<section class="section-fade-top bg-(--color-bg-secondary) py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
  <div class="max-w-3xl mx-auto">
    <h2 class="text-xl sm:text-2xl font-semibold text-(--color-text)">{competitor.credit.heading}</h2>
    <p class="mt-3 text-sm sm:text-base text-(--color-text-secondary) leading-relaxed">
      {competitor.credit.body}
    </p>
  </div>
</section>

<PointList
  heading={competitor.pitfalls.heading}
  intro={competitor.pitfalls.intro}
  items={competitor.pitfalls.items}
  variant="pitfall"
/>

<PointList
  heading={competitor.fixes.heading}
  intro={competitor.fixes.intro}
  items={competitor.fixes.items}
  variant="fix"
/>

<FaqAccordion heading="{competitor.name} alternative questions" items={competitor.faq} />

<ClosingCta
  headline={competitor.closing.headline}
  body={competitor.closing.body}
  cta={competitor.closing.cta}
  {appUrl}
  {blogHref}
  onClick={() =>
    captureEvent('get_started_click', { location: `alternative:${competitor.slug}:closing` })}
/>

<RelatedAlternatives pages={related} heading="Other tools people compare" />
