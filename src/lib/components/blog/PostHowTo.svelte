<script lang="ts">
  import type { HowTo } from '$lib/blog/types'

  interface Props {
    howto: HowTo
    /** Headline used when `howto.name` is unset — the post title. */
    fallbackName: string
  }

  let { howto, fallbackName }: Props = $props()

  const heading = $derived(howto.name ?? fallbackName)
</script>

<!--
  The step text here MUST stay identical to the HowTo JSON-LD emitted in
  blog/[slug]/+page.svelte — both read the same `howto` frontmatter, same
  contract as PostFaq / FAQPage.
-->
<section class="post-howto" aria-labelledby="howto-heading">
  <h2 id="howto-heading" class="howto-heading">{heading}</h2>
  <ol class="howto-list" role="list">
    {#each howto.steps as step, i (i)}
      <li class="howto-step">
        <span class="howto-index" aria-hidden="true">{i + 1}</span>
        <div>
          <h3 class="howto-step-name">{step.name}</h3>
          <p class="howto-step-text">{step.text}</p>
        </div>
      </li>
    {/each}
  </ol>
</section>

<style>
  .post-howto {
    margin-top: 4rem;
    padding-top: 3rem;
    border-top: 1px solid var(--color-border);
  }

  .howto-heading {
    font-size: 1.75rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    line-height: 1.25;
    color: var(--color-text);
    margin: 0 0 1.5rem;
  }

  @media (min-width: 640px) {
    .howto-heading {
      font-size: 2rem;
    }
  }

  .howto-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .howto-step {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    padding: 1.1rem 1.25rem;
    border: 1px solid var(--color-border);
    border-radius: 0.75rem;
    background: var(--color-bg-secondary-solid);
  }

  .howto-index {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 999px;
    background: var(--color-accent-light);
    border: 1px solid var(--color-accent-border);
    color: var(--color-accent-text);
    font-size: 0.875rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .howto-step-name {
    margin: 0.15rem 0 0.35rem;
    font-size: 1.05rem;
    font-weight: 600;
    line-height: 1.4;
    color: var(--color-text);
  }

  .howto-step-text {
    margin: 0;
    color: var(--prose-body);
    font-size: 1rem;
    line-height: 1.7;
  }
</style>
