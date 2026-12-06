<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import { browser } from '$app/environment'
  import { page } from '$app/state'
  import { loadGsap, prefersReducedMotion, revealHeading } from '$lib/utilities/gsap-utils'
  import { PRICE } from '$lib/utilities/constants'
  import { buildAppUrl } from '$lib/utilities/app-url'
  import { captureEvent } from '$lib/utilities/posthog'
  import { icons } from '$lib/icons'

  // `h1` on the standalone /pricing route, `h2` as a homepage section.
  let { headingTag = 'h2' }: { headingTag?: 'h1' | 'h2' } = $props()

  // Forward incoming UTM params through the marketing-site -> app hop (SSR-safe:
  // searchParams is only read in the browser; prerender gets the default).
  const appUrl = $derived(buildAppUrl(browser ? page.url.searchParams : undefined))

  const headingClass = 'text-3xl sm:text-4xl font-bold text-center text-(--color-text)'

  const ourPricingProposition = [
    {
      statement: 'No paywall:',
      explanation: 'Every feature is free for everyone.'
    },
    {
      statement: 'No limits:',
      explanation: 'Scan and unsubscribe as much as you like.'
    },
    {
      statement: 'No subscription:',
      explanation: 'There is nothing to cancel.'
    },
    {
      statement: 'No data deals:',
      explanation: 'Funded by optional donations, never by your inbox.'
    },
  ]

  /* ---- Element refs ---- */
  let cardWrapperEl: HTMLDivElement | undefined = $state()

  /* ---- GSAP cleanup tracking ---- */
  let tweens: { kill: () => void }[] = []
  let triggers: { kill: () => void }[] = []

  function trackTween(t: any) {
    tweens.push(t)
    if (t.scrollTrigger) triggers.push(t.scrollTrigger)
    return t
  }

  onMount(async () => {
    if (prefersReducedMotion()) return

    const { gsap, ScrollTrigger } = await loadGsap()

    // Guard: component may have unmounted during async load
    if (!cardWrapperEl) return

    /* ---- 1. Pricing card entrance ---- */
    gsap.set(cardWrapperEl, { autoAlpha: 0, y: 40, scale: 0.97 })
    trackTween(
      gsap.to(cardWrapperEl, {
        scrollTrigger: {
          trigger: cardWrapperEl,
          start: 'top 80%',
          once: true
        },
        y: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 0.8,
        ease: 'expo.out'
      })
    )

    /* ---- 2. Proposition items stagger ---- */
    const propositionEls = cardWrapperEl.closest('section')?.querySelectorAll('.pricing-proposition')
    if (propositionEls && propositionEls.length > 0) {
      gsap.set(propositionEls, { autoAlpha: 0, y: 20 })

      ScrollTrigger.batch('.pricing-proposition', {
        onEnter: (batch: Element[]) => {
          trackTween(
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              stagger: 0.08,
              duration: 0.6,
              ease: 'back.out(1.7)'
            })
          )
        },
        start: 'top 85%',
        once: true
      })
    }
  })

  onDestroy(() => {
    for (const t of tweens) t.kill()
    for (const st of triggers) st.kill()
    tweens = []
    triggers = []
  })
</script>

<section id="pricing" class="section-fade-top bg-(--color-bg-secondary) py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    {#if headingTag === 'h1'}
      <h1 use:revealHeading class={headingClass}>Pricing</h1>
    {:else}
      <h2 use:revealHeading class={headingClass}>Pricing</h2>
    {/if}
    <p class="mt-4 text-center text-(--color-text-secondary) text-lg max-w-2xl mx-auto">
      It doesn't get any simpler.
    </p>

    <div class="relative flex flex-col min-[860px]:flex-row justify-center items-center gap-8 lg:gap-12 mt-12 sm:mt-16">
      <!-- Decorative radial accent glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none -z-0" style="background: radial-gradient(circle, var(--color-accent) 0%, transparent 70%); opacity: 0.04;"></div>

      <!-- Pricing Card -->
      <div bind:this={cardWrapperEl} class="relative z-10 max-w-md">
        <div class="card-elevated rounded-2xl border-2 border-(--color-border) border-t-4 border-t-(--color-accent) p-8 sm:p-10 text-center" style="background: linear-gradient(to bottom, var(--color-accent-gradient-from), var(--color-bg))">
          <p class="text-5xl sm:text-6xl font-bold text-(--color-text)">
            {PRICE.display}
          </p>
          <p class="mt-2 text-lg font-medium text-(--color-accent-text)">
            Every feature, for everyone
          </p>
          <p class="mt-4 text-(--color-text-secondary)">
            Unlimited scans and unsubscribes. If it saves you time, you can chip in with a one-time donation from the app.
          </p>

          <a
            href={appUrl}
            onclick={() => captureEvent('get_started_click', { location: 'pricing' })}
            class="mt-8 inline-block w-full px-6 py-3.5 text-lg font-semibold rounded-lg bg-(--color-accent) text-white hover:bg-(--color-accent-hover) transition-colors duration-200"
          >
            Get Started - Go to App
          </a>
        </div>
      </div>

      <!-- Anti-subscription messaging -->
      <div class="flex flex-row max-w-md justify-center">
        <ul class="space-y-3">
          {#each ourPricingProposition as proposition (proposition)}
            <li class="pricing-proposition flex items-center gap-3 justify-start text-md text-(--color-text-secondary)">
              <span class="inline-block w-6 h-6 text-(--color-accent-text) shrink-0 mt-0.5 [&>svg]:w-full [&>svg]:h-full">{@html icons.checkBold}</span>
              <div class="flex flex-col justify-start items-start font-bold">
                <span class="decoration-(--color-text-secondary)/40 font-bold">{proposition.statement}</span>
                <span class="decoration-(--color-text-secondary)/40 font-normal">{proposition.explanation}</span>
              </div>
            </li>
          {/each}
        </ul>
      </div>
    </div>

  </div>
</section>
