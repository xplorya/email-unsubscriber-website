<script lang="ts">
  import { alternativePath, type CompetitorPage } from '$lib/competitors'
  import { revealStaggered } from '$lib/utilities/scroll-reveal'
  import { icons } from '$lib/icons'

  interface Props {
    pages: CompetitorPage[]
    heading: string
  }

  let { pages, heading }: Props = $props()
</script>

{#if pages.length > 0}
  <section class="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">{heading}</h2>

      <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {#each pages as item, i (item.slug)}
          <a
            use:revealStaggered={{ delay: i * 70 }}
            href={alternativePath(item)}
            class="card-elevated group flex flex-col rounded-xl border border-(--color-border) bg-(--color-bg) p-5 hover:border-(--color-accent-border) transition-colors"
          >
            <h3 class="text-lg font-semibold text-(--color-text)">{item.name}</h3>
            <p class="mt-2 flex-1 text-sm text-(--color-text-secondary) leading-relaxed">
              {item.card.summary}
            </p>
            <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-(--color-accent-text)">
              Compare
              <span class="w-3.5 h-3.5 [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">
                {@html icons.arrowRight}
              </span>
            </span>
          </a>
        {/each}
      </div>
    </div>
  </section>
{/if}
