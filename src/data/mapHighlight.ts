import type { Section } from './sections'

/** Scroll before and after the pinned phase that already counts as "on the map". */
const MARGIN = 0.3

/**
 * Which location is lit on the overview map, shared by the 3D pins and the text list.
 * Returns -1 when the map section is not on screen.
 */
export function litLocation(map: Section, screens: number, count: number): number {
  const from = map.start - MARGIN
  const span = map.length - 1 + MARGIN * 2
  const local = (screens - from) / span
  if (local < 0 || local > 1) return -1
  return Math.min(count - 1, Math.floor(local * count))
}
