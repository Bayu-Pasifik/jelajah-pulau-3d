import raw from './destinations.json'
import type { Content, Vec3 } from './types'

/** JSON imports widen tuples to number[], so compare shapes with tuples relaxed. */
type Loose<T> = T extends Vec3
  ? number[]
  : T extends object
    ? { [K in keyof T]: Loose<T[K]> }
    : T

// Fails the build when a field is missing or has the wrong type.
const checked: Loose<Content> = raw

export const content = checked as Content
