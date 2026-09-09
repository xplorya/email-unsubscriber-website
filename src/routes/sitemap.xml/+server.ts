import { SITE_URL } from '$lib/utilities/constants'
import { getAllPosts } from '$lib/blog/posts'
import { getCategoryHubs, getPostsByCategory } from '$lib/blog/categories'
import { ALTERNATIVES, alternativePath } from '$lib/competitors'

export const prerender = true

/** Competitor pages ship as one batch, so they share a lastmod. */
const ALTERNATIVES_LASTMOD = '2026-09-09'

const STATIC_LASTMOD: Record<string, string> = {
  '/': '2026-05-02',
  '/privacy': '2026-05-01',
  '/terms': '2026-05-01',
  '/security': '2026-05-01',
  '/blog': '2026-05-07',
  '/pricing': '2026-08-05',
  '/pricing.md': '2026-08-05',
  '/alternatives': ALTERNATIVES_LASTMOD
}

const FALLBACK_LASTMOD = '2026-05-07'

const pageModules = import.meta.glob('/src/routes/**/+page.svelte')
// Document endpoints like `/pricing.md` are `+server.ts` routes, invisible to the
// page glob. Globbing them too keeps new ones from silently falling out.
const endpointModules = import.meta.glob('/src/routes/**/+server.ts')

/** Crawler plumbing, not indexable documents. */
const EXCLUDED_PATHS = new Set(['/sitemap.xml'])

function discoverStaticPaths(): string[] {
  const paths = [
    ...Object.keys(pageModules).map((file) => file.replace(/\/\+page\.svelte$/, '')),
    ...Object.keys(endpointModules).map((file) => file.replace(/\/\+server\.ts$/, ''))
  ]
    .map((file) => file.replace(/^\/src\/routes/, ''))
    // Layout groups like `(compare)` are not part of the URL.
    .map((path) => path.replace(/\/\([^)]+\)/g, ''))
    .map((path) => (path === '' ? '/' : path))
    .filter((path) => !path.includes('[') && !EXCLUDED_PATHS.has(path))
  return Array.from(new Set(paths)).sort()
}

/** Newest `updated ?? date` across a set of posts — a hub is as fresh as its freshest post. */
function newestLastmod(posts: { date: string; updated?: string }[]): string {
  return posts.reduce((newest, p) => {
    const stamp = p.updated ?? p.date
    return stamp > newest ? stamp : newest
  }, FALLBACK_LASTMOD)
}

export function GET() {
  const posts = getAllPosts()
  const staticPaths = discoverStaticPaths()

  const urls = [
    ...staticPaths.map((path) => ({
      loc: `${SITE_URL}${path === '/' ? '' : path}`,
      lastmod: STATIC_LASTMOD[path] ?? FALLBACK_LASTMOD
    })),
    // Category hubs live under a dynamic `[slug]` route, so `discoverStaticPaths`
    // filters them out — they have to be enumerated explicitly.
    ...getCategoryHubs().map((hub) => ({
      loc: `${SITE_URL}/blog/category/${hub.slug}`,
      lastmod: newestLastmod(getPostsByCategory(hub.label))
    })),
    // Same reason: `/[competitor]-alternative` is a dynamic route, so
    // `discoverStaticPaths` drops it.
    ...ALTERNATIVES.map((entry) => ({
      loc: `${SITE_URL}${alternativePath(entry)}`,
      lastmod: ALTERNATIVES_LASTMOD
    })),
    ...posts.map((p) => ({
      loc: `${SITE_URL}/blog/${p.slug}`,
      lastmod: p.updated ?? p.date
    }))
  ]

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`
  )
  .join('\n')}
</urlset>
`

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600'
    }
  })
}
