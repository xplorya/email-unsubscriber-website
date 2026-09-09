<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import { loadGsap, prefersReducedMotion, revealHeading } from '$lib/utilities/gsap-utils'
  import {
    US as us,
    COMPETITORS as competitors,
    COMPARISON_FEATURES as features,
    COMPETITOR_PRICING_AS_OF,
    COMPETITOR_PRICING_AS_OF_LABEL
  } from '$lib/utilities/comparison-data'
  import { ALTERNATIVES, alternativePath } from '$lib/competitors'

  // TODO: - This section needs work in the features comparison row and the footnote

  // Pricing caveats live in numbered footnotes under the table rather than in
  // the cells — the notes are sentence-length and the table is already dense.
  const pricingNotes = [us, ...competitors].filter((entry) => entry.pricingNote)
  const noteNumber = (entry: (typeof pricingNotes)[number]) => pricingNotes.indexOf(entry) + 1

  /* ── GSAP cleanup tracking ─────────────────────────────── */
  let tweens: { kill: () => void }[] = []
  let triggers: { kill: () => void }[] = []
  let matchMediaInstance: { revert: () => void } | null = null

  function trackTween(t: any) {
    tweens.push(t)
    if (t.scrollTrigger) triggers.push(t.scrollTrigger)
    return t
  }

  let sectionEl: HTMLElement | undefined = $state()

  onMount(async () => {
    if (prefersReducedMotion()) return

    const { gsap, ScrollTrigger } = await loadGsap()

    // Guard: component may have unmounted during async load
    if (!sectionEl?.isConnected) return

    const mm = gsap.matchMedia()
    matchMediaInstance = mm

    /* ═══ DESKTOP: Table row batch reveals + featured glow ═══ */
    mm.add('(min-width: 1024px)', () => {
      const rows = sectionEl!.querySelectorAll('.comparison-row')
      if (rows.length > 0) {
        gsap.set(rows, { autoAlpha: 0, y: 20 })

        ScrollTrigger.batch('.comparison-row', {
          onEnter: (batch: Element[]) => {
            trackTween(
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                stagger: 0.05,
                duration: 0.6,
                ease: 'back.out(1.7)'
              })
            )
          },
          start: 'top 90%',
          once: true
        })
      }

      /* Featured column glow intensification on scroll.
       * Uses hex rgba for the glow color (teal-500 = #14b8a6) to
       * avoid GSAP's inability to parse oklch values from theme(). */
      const tableEl = sectionEl!.querySelector('table')
      const glowCells = sectionEl!.querySelectorAll('.featured-column-cell')
      if (tableEl && glowCells.length > 0) {
        trackTween(
          gsap.to(glowCells, {
            scrollTrigger: {
              trigger: tableEl,
              start: 'top 80%',
              end: 'bottom 40%',
              scrub: true
            },
            boxShadow: '-4px 0 16px -2px rgba(20, 184, 166, 0.25), 4px 0 16px -2px rgba(20, 184, 166, 0.25)',
            ease: 'none'
          })
        )
      }

      return () => {
        // matchMedia revert callback — ScrollTrigger cleans up automatically
      }
    })

    /* ═══ MOBILE: Card batch reveals ═════════════════════════ */
    mm.add('(max-width: 1023px)', () => {
      const cards = sectionEl!.querySelectorAll('.comparison-mobile-card')
      if (cards.length > 0) {
        gsap.set(cards, { autoAlpha: 0, y: 30 })

        ScrollTrigger.batch('.comparison-mobile-card', {
          onEnter: (batch: Element[]) => {
            trackTween(
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                stagger: 0.08,
                duration: 0.7,
                ease: 'back.out(1.7)'
              })
            )
          },
          start: 'top 85%',
          once: true
        })
      }

      return () => {
        // matchMedia revert callback
      }
    })
  })

  onDestroy(() => {
    matchMediaInstance?.revert()
    for (const t of tweens) t.kill()
    for (const st of triggers) st.kill()
    tweens = []
    triggers = []
  })
</script>

<section id="comparison" class="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8" bind:this={sectionEl}>
  <div class="max-w-7xl mx-auto">
    <h2 use:revealHeading class="text-3xl sm:text-4xl font-bold text-center text-(--color-text)">
      Comparison To Other Services
    </h2>
    <p class="mt-4 text-center text-(--color-text-secondary) text-lg max-w-2xl mx-auto">
      See how we compare on price, data access, and permissions.
    </p>
    <p class="mt-3 text-center text-(--color-text-secondary) text-sm max-w-2xl mx-auto">
      EU pricing, checked against each provider's own page on
      <time datetime={COMPETITOR_PRICING_AS_OF}>{COMPETITOR_PRICING_AS_OF_LABEL}</time>.
      These pages are geo-localized, so figures differ outside the EU - follow the source
      link in each Pricing cell to see what you would pay.
    </p>

    <!-- Desktop: full table -->
    <div class="mt-12 sm:mt-16 hidden lg:block overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr>
            <th class="p-4 text-sm font-medium text-(--color-text-secondary) border-b border-(--color-border)">
              Aspect
            </th>
            <th class="featured-column-header p-4 text-sm font-semibold text-(--color-text) rounded-t-lg">
              {us.name}
            </th>
            {#each competitors as comp (comp.name)}
              <th class="p-4 text-sm font-medium text-(--color-text-secondary) border-b border-(--color-border)">
                {comp.name}
              </th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each features as feature, i (feature.key)}
            <tr class="comparison-row">
              <td class="p-4 text-sm font-medium text-(--color-text) border-b border-(--color-border)">
                {feature.label}
              </td>
              <td class="featured-column-cell p-4 text-sm font-semibold text-(--color-text) border-b border-(--color-border) {i === features.length - 1 ? 'rounded-b-lg' : ''}">
                {@html us[feature.key]}
                {#if feature.key === 'pricing' && us.pricingSource}
                  <a href={us.pricingSource} class="block mt-1 text-xs font-normal underline text-(--color-text-secondary) hover:text-(--color-accent)">Source</a>
                {/if}
              </td>
              {#each competitors as comp (comp.name)}
                <td class="p-4 text-sm text-(--color-text-secondary) border-b border-(--color-border)">
                  {@html comp[feature.key]}
                  {#if feature.key === 'pricing' && comp.pricingNote}
                    <sup><a href="#pricing-note-{noteNumber(comp)}" class="ml-0.5 text-(--color-accent-text) no-underline">{noteNumber(comp)}</a></sup>
                  {/if}
                  {#if feature.key === 'pricing' && comp.pricingSource}
                    <a href={comp.pricingSource} target="_blank" rel="noopener noreferrer nofollow" class="block mt-1 text-xs underline hover:text-(--color-accent)">Source</a>
                  {/if}
                </td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <!-- Mobile: card-based comparison -->
    <div class="mt-12 sm:mt-16 lg:hidden space-y-6">
      <!-- Our card (highlighted) -->
      <div class="comparison-mobile-card featured-mobile-card card-elevated rounded-xl border-2 border-(--color-accent) p-6">
        <h3 class="text-lg font-bold text-(--color-text) mb-4">{us.name}</h3>
        <dl class="space-y-3">
          {#each features as feature (feature.key)}
            <div class="flex justify-between gap-4">
              <dt class="text-sm text-(--color-text-secondary) shrink-0">{feature.label}</dt>
              <dd class="text-sm font-semibold text-(--color-text) text-right">
                {@html us[feature.key]}
                {#if feature.key === 'pricing' && us.pricingSource}
                  <a href={us.pricingSource} class="block text-xs font-normal underline text-(--color-text-secondary) hover:text-(--color-accent)">Source</a>
                {/if}
              </dd>
            </div>
          {/each}
        </dl>
      </div>

      <!-- Competitor cards -->
      {#each competitors as comp (comp.name)}
        <div class="comparison-mobile-card rounded-xl border border-(--color-border) bg-(--color-bg) p-6">
          <h3 class="text-lg font-medium text-(--color-text-secondary) mb-4">{comp.name}</h3>
          <dl class="space-y-3">
            {#each features as feature (feature.key)}
              <div class="flex justify-between gap-4">
                <dt class="text-sm text-(--color-text-secondary) shrink-0">{feature.label}</dt>
                <dd class="text-sm text-(--color-text-secondary) text-right">
                  <p>
                    {@html comp[feature.key]}
                    {#if feature.key === 'pricing' && comp.pricingNote}
                      <sup><a href="#pricing-note-{noteNumber(comp)}" class="ml-0.5 text-(--color-accent-text) no-underline">{noteNumber(comp)}</a></sup>
                    {/if}
                  </p>
                  {#if feature.key === 'pricing' && comp.pricingSource}
                    <a href={comp.pricingSource} target="_blank" rel="noopener noreferrer nofollow" class="text-xs underline hover:text-(--color-accent)">Source</a>
                  {/if}
                </dd>
              </div>
            {/each}
          </dl>
        </div>
      {/each}
    </div>
    {#if pricingNotes.length > 0}
      <ol class="mt-8 space-y-2 text-xs text-(--color-text-secondary)">
        {#each pricingNotes as entry, i (entry.name)}
          <li id="pricing-note-{i + 1}" class="scroll-mt-24">
            <span class="font-medium text-(--color-text)">{i + 1}. {entry.name}:</span>
            {entry.pricingNote}
          </li>
        {/each}
      </ol>
    {/if}

    {#if ALTERNATIVES.length > 0}
      <p class="mt-6 text-sm text-(--color-text-secondary)">
        <span class="font-medium text-(--color-text)">Compare one-on-one:</span>
        {#each ALTERNATIVES as entry, i (entry.slug)}
          {#if i > 0}<span aria-hidden="true" class="mx-1.5">&middot;</span>{/if}
          <a href={alternativePath(entry)} class="underline hover:text-(--color-accent)">{entry.name}</a>
        {/each}
      </p>
    {/if}

    <div class="pt-6 pl-4 pr-2 border-l-2 border-(--color-accent) mt-4 text-(--color-text-secondary) text-sm italic">
      We're not a full-suite mailbox management tool. If you want more features, the options above might fit you better. Most of those extra features - automated bulk deletes, pre-filtering and blacklists, rollups, auto-categorization - need direct write and delete access to your mailbox and its full content. We don't ask for that access, so we don't build those features. Our goal is a solid tool that keeps your data yours.
    </div>
  </div>
</section>

<style>
  /* Desktop: featured column header with gradient + top accent */
  .featured-column-header {
    background: linear-gradient(
      to right,
      var(--color-accent-gradient-from),
      var(--color-accent-gradient-to)
    );
    border-top: 2px solid var(--color-accent);
  }

  /* Desktop: featured column body cells with subtle tint + shadow */
  .featured-column-cell {
    background-color: var(--color-accent-light);
    box-shadow:
      -4px 0 8px -4px var(--color-card-shadow),
       4px 0 8px -4px var(--color-card-shadow);
  }

  /* Mobile: our product card gradient background */
  .featured-mobile-card {
    background: linear-gradient(
      to bottom,
      var(--color-accent-gradient-from),
      var(--color-bg)
    );
  }
</style>
