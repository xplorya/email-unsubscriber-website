import { error } from '@sveltejs/kit'
import { ALTERNATIVES, getAlternative, type CompetitorPage } from '$lib/competitors'

export const prerender = true

export function entries() {
  return ALTERNATIVES.map((page) => ({ competitor: page.slug }))
}

export function load({ params }: { params: { competitor: string } }): { page: CompetitorPage } {
  const page = getAlternative(params.competitor)
  if (!page) {
    throw error(404, `No alternative page for "${params.competitor}".`)
  }
  return { page }
}
