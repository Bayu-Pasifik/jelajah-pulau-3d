export type Vec3 = [number, number, number]

export interface Site {
  title: string
  tagline: string
  /** Search engine and link preview text. */
  description: string
  /** Public address with a trailing slash. Empty until the domain is known. */
  url: string
  /** Browser toolbar color; keep in step with `--sky` in tokens.css. */
  themeColor: string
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

/** Interface labels, kept with the content so a re-skin can reword them. */
export interface UiText {
  /** Shown on top of every view. Leave empty once the data is real. */
  demoNotice: string
  loading: string
  start: string
  mapTitle: string
  destinationCount: string
  packageCount: string
  duration: string
  openHours: string
  ticket: string
  perPerson: string
  openMaps: string
  destinationsTitle: string
  packagesTitle: string
  includes: string
  stops: string
  order: string
  ctaTitle: string
  ctaText: string
  /** Replaces `{name}` in the message of the closing call to action. */
  ctaSubject: string
  navLabel: string
  /** Names of the sections that are not destinations. */
  nav: {
    hero: string
    map: string
    packages: string
    cta: string
  }
}

export interface Content {
  site: Site
  ui: UiText
  destinations: Destination[]
  packages: TourPackage[]
}
