<script lang="ts">
  import type { FixItem, SourcedItem } from '$lib/competitors/types'
  import { revealStaggered } from '$lib/utilities/scroll-reveal'
  import { icons } from '$lib/icons'

  interface Props {
    heading: string
    intro: string
    items: SourcedItem[] | FixItem[]
    variant: 'pitfall' | 'fix'
  }

  let { heading, intro, items, variant }: Props = $props()

  const isFix = $derived(variant === 'fix')
  const markIcon = $derived(isFix ? icons.checkBold : icons.warningTriangle)
  const markTone = $derived(isFix ? 'text-(--color-accent)' : 'text-amber-500')

  const asSourced = (item: SourcedItem | FixItem) => (item as SourcedItem).source
  const asLink = (item: SourcedItem | FixItem) => (item as FixItem).link
</script>

<section class="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 {isFix ? 'section-fade-top bg-(--color-bg-secondary)' : ''}">
  <div class="max-w-3xl mx-auto">
    <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">{heading}</h2>
    <p class="mt-3 text-(--color-text-secondary) leading-relaxed">{intro}</p>

    <ol class="mt-10 flex flex-col gap-5">
      {#each items as item, i (item.title)}
        {@const source = asSourced(item)}
        {@const link = asLink(item)}
        <li
          use:revealStaggered={{ delay: i * 80 }}
          class="card-elevated rounded-xl border border-(--color-border) bg-(--color-bg) p-5 sm:p-6"
        >
          <div class="flex items-start gap-3">
            <span class="mt-0.5 w-5 h-5 shrink-0 {markTone} [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">
              {@html markIcon}
            </span>
            <div class="min-w-0">
              <h3 class="text-lg font-semibold leading-snug text-(--color-text)">
                <span class="text-(--color-text-secondary) tabular-nums">{i + 1}.</span>
                {item.title}
              </h3>
              <p class="mt-2 text-(--color-text-secondary) leading-relaxed">{item.body}</p>

              {#if source}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  class="mt-3 inline-block text-xs underline text-(--color-text-secondary) hover:text-(--color-accent)"
                >
                  Source: {source.label}
                </a>
              {/if}

              {#if link}
                <a
                  href={link.href}
                  class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-(--color-accent-text) hover:text-(--color-accent-hover) transition-colors"
                >
                  {link.label}
                  <span class="w-3.5 h-3.5 [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">
                    {@html icons.arrowRight}
                  </span>
                </a>
              {/if}
            </div>
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>
