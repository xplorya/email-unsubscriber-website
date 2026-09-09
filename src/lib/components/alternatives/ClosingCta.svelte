<script lang="ts">
  interface Props {
    headline: string
    body: string
    cta: string
    appUrl: string
    onClick: () => void
    blogHref: string
  }

  let { headline, body, cta, appUrl, onClick, blogHref }: Props = $props()
</script>

<section class="section-fade-top bg-(--color-bg-secondary) py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-3xl mx-auto text-center">
    <h2 class="text-2xl sm:text-3xl font-bold text-(--color-text)">{headline}</h2>
    <p class="mt-4 text-(--color-text-secondary) leading-relaxed">{body}</p>

    <a
      href={appUrl}
      onclick={onClick}
      class="closing-cta-button mt-9 inline-block px-8 py-4 text-lg font-semibold rounded-lg bg-(--color-accent) text-white hover:bg-(--color-accent-hover) transition-all duration-200"
    >
      {cta}
    </a>

    <p class="mt-6 text-sm text-(--color-text-secondary)">
      Prefer the long read?
      <a href={blogHref} class="underline hover:text-(--color-accent)">Read the full comparison</a>
    </p>
  </div>
</section>

<style>
  .closing-cta-button {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  }

  .closing-cta-button:hover {
    box-shadow:
      0 10px 15px -3px rgba(0, 0, 0, 0.1),
      0 4px 6px -4px rgba(0, 0, 0, 0.1),
      0 0 20px var(--color-accent-glow);
  }

  @media (prefers-reduced-motion: reduce) {
    .closing-cta-button,
    .closing-cta-button:hover {
      transition: none !important;
    }
  }
</style>
