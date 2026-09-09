<script lang="ts">
  import type { CellStatus, ComparisonCell, CompetitorPage } from '$lib/competitors'
  import {
    COMPETITOR_PRICING_AS_OF,
    COMPETITOR_PRICING_AS_OF_LABEL
  } from '$lib/utilities/comparison-data'
  import { icons } from '$lib/icons'

  interface Props {
    page: CompetitorPage
  }

  let { page }: Props = $props()

  const STATUS_ICON: Record<Exclude<CellStatus, 'neutral'>, string> = {
    yes: icons.checkBold,
    no: icons.xMark,
    warn: icons.warningTriangle
  }

  const STATUS_TONE: Record<CellStatus, string> = {
    yes: 'text-(--color-accent)',
    no: 'text-red-500',
    warn: 'text-amber-500',
    neutral: 'text-(--color-text-secondary)'
  }

  const STATUS_LABEL: Record<CellStatus, string> = {
    yes: 'Yes',
    no: 'No',
    warn: 'Caveat',
    neutral: 'Neutral'
  }

  const isExternal = (url: string) => !url.startsWith('/')
</script>

{#snippet cell(data: ComparisonCell, emphasis: boolean)}
  <div class="flex items-start gap-2.5">
    <span class="mt-0.5 w-4 h-4 shrink-0 {STATUS_TONE[data.status]}" role="img" aria-label={STATUS_LABEL[data.status]}>
      {#if data.status === 'neutral'}
        <span class="block w-full h-px mt-2 bg-current" aria-hidden="true"></span>
      {:else}
        <span class="block w-full h-full [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">
          {@html STATUS_ICON[data.status]}
        </span>
      {/if}
    </span>
    <div class="min-w-0">
      <p class="text-sm leading-relaxed {emphasis ? 'font-semibold text-(--color-text)' : 'text-(--color-text-secondary)'}">
        {@html data.text}
      </p>
      {#if data.note}
        <p class="mt-1 text-xs font-normal text-(--color-text-secondary)">{data.note}</p>
      {/if}
      {#if data.source}
        <a
          href={data.source}
          target={isExternal(data.source) ? '_blank' : undefined}
          rel={isExternal(data.source) ? 'noopener noreferrer nofollow' : undefined}
          class="mt-1 inline-block text-xs font-normal underline text-(--color-text-secondary) hover:text-(--color-accent)"
        >
          Source
        </a>
      {/if}
    </div>
  </div>
{/snippet}

<section class="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">{page.comparison.heading}</h2>
    <p class="mt-3 text-(--color-text-secondary) max-w-3xl leading-relaxed">
      {page.comparison.intro}
    </p>

    <!-- Desktop: side-by-side table -->
    <div class="mt-10 hidden lg:block overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr>
            <th class="p-4 w-1/4 text-sm font-medium text-(--color-text-secondary) border-b border-(--color-border)">
              Aspect
            </th>
            <th class="featured-column-header p-4 text-sm font-semibold text-(--color-text) rounded-t-lg">
              Email Unsubscriber
            </th>
            <th class="p-4 text-sm font-medium text-(--color-text-secondary) border-b border-(--color-border)">
              {page.name}
            </th>
          </tr>
        </thead>
        <tbody>
          {#each page.comparison.rows as row, i (row.label)}
            <tr>
              <th
                scope="row"
                class="p-4 text-sm font-medium text-left align-top text-(--color-text) border-b border-(--color-border)"
              >
                {row.label}
              </th>
              <td
                class="featured-column-cell p-4 align-top border-b border-(--color-border) {i === page.comparison.rows.length - 1 ? 'rounded-b-lg' : ''}"
              >
                {@render cell(row.us, true)}
              </td>
              <td class="p-4 align-top border-b border-(--color-border)">
                {@render cell(row.them, false)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <!-- Mobile and tablet: one stacked card per row -->
    <div class="mt-10 lg:hidden flex flex-col gap-4">
      {#each page.comparison.rows as row (row.label)}
        <div class="card-elevated rounded-xl border border-(--color-border) bg-(--color-bg) p-5">
          <h3 class="text-sm font-semibold text-(--color-text)">{row.label}</h3>
          <div class="mt-4 rounded-lg border border-(--color-accent-border) bg-(--color-accent-light) p-3">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-(--color-accent-text)">
              Email Unsubscriber
            </p>
            {@render cell(row.us, true)}
          </div>
          <div class="mt-3 rounded-lg border border-(--color-border) p-3">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-(--color-text-secondary)">
              {page.name}
            </p>
            {@render cell(row.them, false)}
          </div>
        </div>
      {/each}
    </div>

    <p class="mt-8 text-sm text-(--color-text-secondary) max-w-3xl">
      EU pricing, checked against each provider's own page on
      <time datetime={COMPETITOR_PRICING_AS_OF}>{COMPETITOR_PRICING_AS_OF_LABEL}</time>.
      These pages are geo-localized, so figures differ outside the EU. Follow each source
      link to see what you would pay.
    </p>
  </div>
</section>

<style>
  .featured-column-header {
    background: linear-gradient(
      to right,
      var(--color-accent-gradient-from),
      var(--color-accent-gradient-to)
    );
    border-top: 2px solid var(--color-accent);
  }

  .featured-column-cell {
    background-color: var(--color-accent-light);
    box-shadow:
      -4px 0 8px -4px var(--color-card-shadow),
       4px 0 8px -4px var(--color-card-shadow);
  }
</style>
