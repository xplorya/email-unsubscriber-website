import { error } from '@sveltejs/kit'
import { getAllPosts } from '$lib/blog/posts'
import {
  CATEGORY_META,
  getCategoryBySlug,
  getCategoryHubs,
  getPostsByCategory,
  type CategoryHub,
  type CategoryMeta
} from '$lib/blog/categories'
import type { Post } from '$lib/blog/types'

export const prerender = true

export function entries() {
  return getCategoryHubs().map((hub) => ({ slug: hub.slug }))
}

export function load({ params }: { params: { slug: string } }): {
  label: string
  slug: string
  meta: CategoryMeta
  posts: Post[]
  /** Sibling hubs, rendered as the chip row so every cluster interlinks. */
  hubs: CategoryHub[]
  /** Archive size for the "All" chip. Not the hub-count sum — posts can carry several categories. */
  totalPosts: number
} {
  const label = getCategoryBySlug(params.slug)
  const posts = label ? getPostsByCategory(label) : []
  if (!label || posts.length === 0) {
    throw error(404, `No category hub for "${params.slug}".`)
  }
  return {
    label,
    slug: params.slug,
    meta: CATEGORY_META[label],
    posts,
    hubs: getCategoryHubs(),
    totalPosts: getAllPosts().length
  }
}
