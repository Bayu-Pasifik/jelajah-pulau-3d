import type { Checkpoint, Destination, Vec3 } from './types'

export interface Section {
  id: string
  /** Height in viewport units. The camera holds while the section is pinned. */
  length: number
  checkpoint: Checkpoint
  destination?: Destination
}

const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]

/** A high view that frames every island, derived from the content so re-skins still fit. */
function overview(destinations: Destination[]): Checkpoint {
  const count = Math.max(destinations.length, 1)
  const sum = destinations.reduce<Vec3>((total, d) => add(total, d.mapPosition), [0, 0, 0])
  const center: Vec3 = [sum[0] / count, 0.5, sum[2] / count]
  const reach = Math.max(
    0,
    ...destinations.map((d) => Math.hypot(d.mapPosition[0] - center[0], d.mapPosition[2] - center[2])),
  )
  const spread = reach + 6
  return { position: add(center, [0, spread * 1.1, spread * 1.3]), target: center }
}

export function buildSections(destinations: Destination[]): Section[] {
  const map = overview(destinations)
  return [
    { id: 'beranda', length: 1, checkpoint: map },
    ...destinations.map((destination) => ({
      id: destination.id,
      length: 2,
      destination,
      checkpoint: {
        position: add(destination.mapPosition, destination.camera.position),
        target: add(destination.mapPosition, destination.camera.target),
      },
    })),
    { id: 'penutup', length: 1, checkpoint: map },
  ]
}
