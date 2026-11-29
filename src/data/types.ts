export type Vec3 = [number, number, number]

export interface Site {
  title: string
  tagline: string
  /** International format without "+", used in wa.me links. */
  whatsapp: string
  /** `{name}` is replaced with the package name. */
  whatsappMessage: string
}

export interface Checkpoint {
  position: Vec3
  target: Vec3
}

export interface Destination {
  id: string
  name: string
  headline: string
  /** Path relative to the site root, without a leading slash. */
  model: string
  mapPosition: Vec3
  /** Relative to `mapPosition`. */
  camera: Checkpoint
  description: string
  duration: string
  openHours: string
  ticket: number
  tags: string[]
  mapsUrl: string
}

export interface TourPackage {
  id: string
  name: string
  price: number
  duration: string
  includes: string[]
  /** Destination ids. */
  destinations: string[]
}

export interface Content {
  site: Site
  destinations: Destination[]
  packages: TourPackage[]
}
