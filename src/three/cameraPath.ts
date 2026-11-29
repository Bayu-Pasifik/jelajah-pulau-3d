import gsap from 'gsap'
import { MathUtils, Vector3 } from 'three'
import type { Section } from '../data/sections'

/** Extra scroll (in viewports) the camera stays put before and after a section is pinned. */
const HOLD_MARGIN = 0.15
/** Arc height as a share of travel distance, so flights clear neighbouring islands. */
const LIFT = 0.12

export interface Keyframe {
  at: number
  position: Vector3
  target: Vector3
}

export function buildKeyframes(sections: Section[]): Keyframe[] {
  const total = sections.reduce((sum, section) => sum + section.length, 0)
  const scrollable = Math.max(total - 1, 1)
  let start = 0

  return sections.flatMap(({ length, checkpoint }) => {
    const pinned = [start - HOLD_MARGIN, start + length - 1 + HOLD_MARGIN]
    start += length
    return pinned.map((offset) => ({
      at: MathUtils.clamp(offset / scrollable, 0, 1),
      position: new Vector3(...checkpoint.position),
      target: new Vector3(...checkpoint.target),
    }))
  })
}

const ease = gsap.parseEase('power2.inOut')

/** Writes the camera pose for `progress` into the given vectors. Allocates nothing. */
export function samplePath(
  frames: Keyframe[],
  progress: number,
  position: Vector3,
  target: Vector3,
): void {
  let next = 0
  while (next < frames.length && (frames[next]?.at ?? 1) < progress) next += 1
  const to = frames[Math.min(next, frames.length - 1)]
  const from = frames[Math.max(next - 1, 0)]
  if (!from || !to) return

  const span = to.at - from.at
  const t = span > 0 ? ease(MathUtils.clamp((progress - from.at) / span, 0, 1)) : 1
  position.lerpVectors(from.position, to.position, t)
  position.y += Math.sin(Math.PI * t) * from.position.distanceTo(to.position) * LIFT
  target.lerpVectors(from.target, to.target, t)
}
