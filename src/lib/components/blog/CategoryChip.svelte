<script lang="ts">
  interface Props {
    label: string
    count?: number
    active?: boolean
    /** Renders the chip as a crawlable link to the category hub instead of a button. */
    href?: string
    /** Link chips only. `page` on hub pages, `true` for the in-place filter on /blog. */
    ariaCurrent?: 'page' | 'true'
    onclick?: () => void
  }

  let { label, count, active = false, href, ariaCurrent = 'true', onclick }: Props = $props()

  const base =
    'chip inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] sm:min-h-0 rounded-full border text-sm font-medium whitespace-nowrap transition-[background,color,border-color,box-shadow,transform] duration-150 focus:outline-none no-underline'

  // A link chip with an `onclick` filters in place when JS is running; without
  // JS — or on a modifier/middle click — the browser follows it to the hub.
  function handleLinkClick(event: MouseEvent) {
    if (!onclick) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onclick()
  }
</script>

{#snippet body()}
  <span>{label}</span>
  {#if count !== undefined}
    <span class="count-badge text-[0.7rem] px-1.5 py-[1px] rounded-full font-medium" class:active>
      {count}
    </span>
  {/if}
{/snippet}

{#if href}
  <a
    {href}
    onclick={handleLinkClick}
    aria-current={active ? ariaCurrent : undefined}
    class={base}
    class:chip-active={active}
    class:chip-idle={!active}
  >
    {@render body()}
  </a>
{:else}
  <button
    type="button"
    {onclick}
    aria-pressed={active}
    class={base}
    class:chip-active={active}
    class:chip-idle={!active}
  >
    {@render body()}
  </button>
{/if}

<style>
  .chip {
    color: inherit;
    text-decoration: none;
  }

  .chip-idle {
    background: transparent;
    border-color: var(--color-border);
    color: var(--color-text-secondary);
  }

  .chip-idle:hover {
    color: var(--color-text);
    border-color: var(--color-text-secondary);
  }

  .chip-active {
    background: var(--color-accent);
    color: #fff;
    border-color: var(--color-accent);
    font-weight: 600;
  }

  .chip:focus-visible {
    box-shadow: 0 0 0 4px var(--color-accent-glow);
    border-color: var(--color-accent);
  }

  .count-badge {
    background: color-mix(in srgb, currentColor 12%, transparent);
  }

  .count-badge.active {
    background: rgba(255, 255, 255, 0.22);
  }

  @media (prefers-reduced-motion: reduce) {
    .chip {
      transition: none;
    }
  }
</style>
