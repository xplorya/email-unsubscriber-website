<script lang="ts">
  import type { Post } from '$lib/blog/types'
  import type { CategoryHub, CategoryMeta } from '$lib/blog/categories'
  import { SITE_URL } from '$lib/utilities/constants'
  import BlogHero from '$lib/components/blog/BlogHero.svelte'
  import PostCard from '$lib/components/blog/PostCard.svelte'
  import CategoryChip from '$lib/components/blog/CategoryChip.svelte'

  interface PageData {
    label: string
    slug: string
    meta: CategoryMeta
    posts: Post[]
    hubs: CategoryHub[]
    totalPosts: number
  }

  let { data }: { data: PageData } = $props()

  const canonical = $derived(`${SITE_URL}/blog/category/${data.slug}`)
  const pageTitle = $derived(`${data.label} - Email Unsubscriber Blog`)

  const collectionJsonLd = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${canonical}#collection`,
      name: `${data.label} - Email Unsubscriber Blog`,
      description: data.meta.description,
      url: canonical,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/blog#blog` },
      publisher: { '@id': `${SITE_URL}#organization` }
    }).replace(/</g, '\\u003c')
  )

  const itemListJsonLd = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${data.label} posts`,
      numberOfItems: data.posts.length,
      itemListElement: data.posts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.title,
        url: `${SITE_URL}/blog/${p.slug}`
      }))
    }).replace(/</g, '\\u003c')
  )

  const breadcrumbJsonLd = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: data.label, item: canonical }
      ]
    }).replace(/</g, '\\u003c')
  )
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={data.meta.description} />
  <link rel="canonical" href={canonical} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={data.meta.description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Email Unsubscriber" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={data.meta.description} />
  {@html `<script type="application/ld+json">${collectionJsonLd}</script>`}
  {@html `<script type="application/ld+json">${itemListJsonLd}</script>`}
  {@html `<script type="application/ld+json">${breadcrumbJsonLd}</script>`}
</svelte:head>

<section>
  <BlogHero
    eyebrow={data.posts.length === 1 ? '1 post' : `${data.posts.length} posts`}
    title={data.label}
    subtitle={data.meta.intro}
    crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: data.label }]}
  />

  <section class="pb-6">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav
        class="chip-row flex items-center gap-2 overflow-x-auto lg:overflow-visible lg:flex-wrap -mx-4 px-4 lg:mx-0 lg:px-0"
        aria-label="Browse categories"
      >
        <CategoryChip label="All" count={data.totalPosts} href="/blog" />
        {#each data.hubs as hub (hub.slug)}
          <CategoryChip
            label={hub.label}
            count={hub.count}
            active={hub.slug === data.slug}
            href="/blog/category/{hub.slug}"
            ariaCurrent="page"
          />
        {/each}
      </nav>
    </div>
  </section>

  <section class="pb-16 lg:pb-24" aria-label="Posts">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {#each data.posts as p (p.slug)}
          <PostCard post={p} />
        {/each}
      </div>
    </div>
  </section>
</section>

<style>
  .chip-row {
    -webkit-mask-image: linear-gradient(to right, black 85%, transparent);
    mask-image: linear-gradient(to right, black 85%, transparent);
  }

  @media (min-width: 1024px) {
    .chip-row {
      -webkit-mask-image: none;
      mask-image: none;
    }
  }
</style>
