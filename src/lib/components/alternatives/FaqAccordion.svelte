<script lang="ts">
  import type { FaqItem } from '$lib/competitors'
  import { icons } from '$lib/icons'

  interface Props {
    heading: string
    items: FaqItem[]
  }

  let { heading, items }: Props = $props()
</script>

<section class="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-3xl mx-auto">
    <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">{heading}</h2>
    <div class="mt-8 flex flex-col gap-3">
      {#each items as item (item.question)}
        <details class="faq-item rounded-xl border border-(--color-border) bg-(--color-bg-secondary-solid) overflow-hidden">
          <summary class="faq-question flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-semibold text-(--color-text) hover:text-(--color-accent-text)">
            <span>{item.question}</span>
            <span class="faq-chevron inline-flex w-5 h-5 shrink-0 text-(--color-accent) [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">{@html icons.chevronDown}</span>
          </summary>
          <p class="px-5 pb-5 text-(--color-text-secondary) leading-relaxed">{item.answer}</p>
        </details>
      {/each}
    </div>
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
