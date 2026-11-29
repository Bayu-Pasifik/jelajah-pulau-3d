import type { Checkpoint, Destination, Vec3 } from './types'

export type SectionKind = 'hero' | 'map' | 'destination' | 'packages' | 'cta'

export interface Section {
  id: string
  kind: SectionKind
  /** Scroll offset where the section starts, in viewport heights. */
  start: number
  /** Height in viewport heights. Anything above 1 is time spent pinned. */
  length: number
  checkpoint: Checkpoint
  destination?: Destination
}

const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]

/** High views that frame every island, derived from the content so re-skins still fit. */
function overviews(destinations: Destination[]) {
  const count = Math.max(destinations.length, 1)
  const sum = destinations.reduce<Vec3>((total, d) => add(total, d.mapPosition), [0, 0, 0])
  const center: Vec3 = [sum[0] / count, 0.5, sum[2] / count]
  const reach = Math.max(
    0,
    ...destinations.map((d) => Math.hypot(d.mapPosition[0] - center[0], d.mapPosition[2] - center[2])),
  )
  const spread = reach + 10
  const high = add(center, [0, spread * 1.15, spread * 1.15])
  return {
    hero: { position: add(center, [0, spread * 0.75, spread * 1.45]), target: center },
    map: { position: high, target: center },
    // Aiming in front of the map lifts it on screen, above the package cards.
    packages: { position: high, target: add(center, [0, 0, spread * 0.45]) },
  } satisfies Record<string, Checkpoint>
}

export function buildSections(destinations: Destination[]): Section[] {
  const { hero, map, packages } = overviews(destinations)
  const list: Omit<Section, 'start'>[] = [
    { id: 'beranda', kind: 'hero', length: 1, checkpoint: hero },
    { id: 'peta', kind: 'map', length: 1.5, checkpoint: map },
    ...destinations.map((destination) => ({
      id: destination.id,
      kind: 'destination' as const,
      length: 2,
      destination,
      checkpoint: {
        position: add(destination.mapPosition, destination.camera.position),
        target: add(destination.mapPosition, destination.camera.target),
      },
    })),
    { id: 'paket', kind: 'packages', length: 2, checkpoint: packages },
    { id: 'pesan', kind: 'cta', length: 1, checkpoint: hero },
  ]

  let start = 0
  return list.map((section) => {
    const placed = { ...section, start }
    start += section.length
    return placed
  })
}

/**
 * Index of the section that covers at least half of the screen at this scroll offset.
 * findLastIndex is avoided because iOS 15.0 lacks it.
 */
export function currentSection(sections: Section[], screens: number): number {
  return Math.max(0, sections.filter((section) => section.start <= screens + 0.5).length - 1)
}

/** Total scrollable distance in viewport heights: page height minus the visible screen. */
export function scrollableScreens(sections: Section[]): number {
  const last = sections[sections.length - 1]
  return last ? Math.max(last.start + last.length - 1, 1) : 1
}
