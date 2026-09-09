import type { CompetitorPage } from './types'
import { unrollMe } from './unroll-me'
import { cleanEmail } from './clean-email'
import { cleanfox } from './cleanfox'
import { leaveMeAlone } from './leave-me-alone'

export type { CompetitorPage, ComparisonRow, ComparisonCell, CellStatus, FaqItem } from './types'

/** Render order on the `/alternatives` hub, the footer, and the homepage comparison links. */
export const ALTERNATIVES: CompetitorPage[] = [unrollMe, cleanEmail, leaveMeAlone, cleanfox]

export function getAlternative(slug: string): CompetitorPage | undefined {
  return ALTERNATIVES.find((page) => page.slug === slug)
}

export function alternativePath(page: Pick<CompetitorPage, 'slug'>): string {
  return `/${page.slug}-alternative`
}
