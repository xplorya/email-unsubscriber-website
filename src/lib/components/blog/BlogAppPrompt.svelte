<script lang="ts">
  import { onMount } from 'svelte'
  import { page } from '$app/state'
  import { buildAppUrl } from '$lib/utilities/app-url'
  import { hasConsentBeenGiven } from '$lib/utilities/consent'
  import { captureAnonymousEvent } from '$lib/utilities/posthog'

  /**
   * Small "go to the app" card on blog posts: bottom-right on desktop, bottom of
   * the screen on mobile. Appears DELAY_MS after landing, never over the cookie
   * banner (it waits for a consent decision), and stays closed for the rest of
   * the browser session once dismissed or clicked. It covers little of the
   * article and closes in one tap, so it isn't an intrusive interstitial.
   */
  interface Props {
    slug: string
  }

  let { slug }: Props = $props()

  const DELAY_MS = 5000
  const CONSENT_POLL_MS = 1000
  const SESSION_KEY = 'blog_app_prompt.closed'

  let visible = $state(false)

  // Straight to the app (not the homepage), tagged so sign-ups from this card are
  // attributable server-side via funnel_events even without analytics consent.
  const href = $derived(
    buildAppUrl(page.url.searchParams, { utm_source: 'blog', utm_medium: 'app-prompt', utm_campaign: slug })
  )

  function rememberClosed() {
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Storage unavailable: the card may show again on the next post
    }
  }

  function dismiss() {
    visible = false
    rememberClosed()
    captureAnonymousEvent('blog_app_prompt_dismissed', { slug })
  }

  function handleClick() {
    rememberClosed()
    captureAnonymousEvent('blog_app_prompt_click', { slug })
  }

  onMount(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return
    } catch {
      // Ignore: show the card
    }

    let pollId: ReturnType<typeof setInterval> | null = null
    const show = () => {
      visible = true
      captureAnonymousEvent('blog_app_prompt_shown', { slug })
    }
    const delayId = setTimeout(() => {
      if (hasConsentBeenGiven()) {
        show()
        return
      }
      // The cookie banner occupies the bottom of the screen: wait for a decision
      pollId = setInterval(() => {
        if (hasConsentBeenGiven()) {
          if (pollId) clearInterval(pollId)
          pollId = null
          show()
        }
      }, CONSENT_POLL_MS)
    }, DELAY_MS)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && visible) dismiss()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      clearTimeout(delayId)
      if (pollId) clearInterval(pollId)
      window.removeEventListener('keydown', onKey)
    }
  })
</script>

{#if visible}
  <aside class="app-prompt" aria-label="Try Email Unsubscriber">
    <button type="button" class="app-prompt-close" onclick={dismiss} aria-label="Close">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
    <p class="app-prompt-eyebrow">Now free</p>
    <p class="app-prompt-title">Clean up your inbox in minutes</p>
    <p class="app-prompt-body">
      Find every newsletter in your Gmail or Outlook and unsubscribe in one click. The scan runs in your browser with read-only access.
    </p>
    <a {href} onclick={handleClick} class="app-prompt-cta">Scan my inbox for free</a>
  </aside>
{/if}

<style>
  .app-prompt {
    position: fixed;
    z-index: 40;
    left: max(12px, env(safe-area-inset-left, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    bottom: max(12px, env(safe-area-inset-bottom, 0px));
    padding: 1rem 1.125rem 1.125rem;
    border: 1px solid var(--color-border);
    border-radius: 0.875rem;
    background: var(--color-bg);
    box-shadow: 0 12px 32px -8px var(--color-card-shadow-hover, rgb(0 0 0 / 0.25));
    color: var(--color-text);
  }

  @media (min-width: 640px) {
    .app-prompt {
      left: auto;
      right: max(24px, env(safe-area-inset-right, 0px));
      bottom: max(24px, env(safe-area-inset-bottom, 0px));
      width: 22rem;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .app-prompt {
      animation: app-prompt-in 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
  }

  @keyframes app-prompt-in {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .app-prompt-close {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    width: 1.75rem;
    height: 1.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.375rem;
    color: var(--color-text-secondary);
  }

  .app-prompt-close:hover {
    color: var(--color-text);
    background: var(--color-button-ghost-bg-hover);
  }

  .app-prompt-close:focus-visible,
  .app-prompt-cta:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  .app-prompt-eyebrow {
    margin: 0 0 0.25rem;
    font-size: 0.6875rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-accent-text);
  }

  .app-prompt-title {
    margin: 0 1.5rem 0.375rem 0;
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.3;
  }

  .app-prompt-body {
    margin: 0 0 0.875rem;
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--color-text-secondary);
  }

  /* Phones: keep the card short so it covers little of the article */
  @media (max-width: 639px) {
    .app-prompt-body {
      display: none;
    }
    .app-prompt-title {
      margin-bottom: 0.75rem;
    }
  }

  .app-prompt-cta {
    display: block;
    text-align: center;
    padding: 0.625rem 1rem;
    border-radius: 0.5rem;
    font-size: 0.9375rem;
    font-weight: 600;
    background: var(--color-accent);
    color: #fff;
    text-decoration: none;
    transition: background-color 150ms ease;
  }

  .app-prompt-cta:hover {
    background: var(--color-accent-hover);
  }
</style>
