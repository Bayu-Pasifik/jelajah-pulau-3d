import { content } from '../data/content'
import { buildSections, scrollableScreens, type Section } from '../data/sections'
import { useParallaxInput } from '../hooks/usePointerParallax'
import { Scene } from '../three/Scene'
import { CallToAction } from './CallToAction'
import { DestinationSection } from './DestinationSection'
import { Hero } from './Hero'
import { LoadingScreen } from './LoadingScreen'
import { MapSummary } from './MapSummary'
import { PackagesSection } from './PackagesSection'
import { PageSection } from './PageSection'
import { ScrollNav } from './ScrollNav'

const SECTIONS = buildSections(content.destinations)
const SCREENS = scrollableScreens(SECTIONS)

function sectionBody(section: Section, next: string) {
  switch (section.kind) {
    case 'hero':
      return <Hero next={next} />
    case 'map':
      return <MapSummary section={section} screens={SCREENS} />
    case 'destination':
      return (
        section.destination && (
          <DestinationSection
            destination={section.destination}
            start={section.start}
            screens={SCREENS}
          />
        )
      )
    case 'packages':
      return <PackagesSection section={section} screens={SCREENS} />
    case 'cta':
      return <CallToAction />
  }
}

/** The scroll-driven 3D experience. */
export function ImmersiveSite() {
  useParallaxInput()

  return (
    <>
      <LoadingScreen />
      <Scene sections={SECTIONS} />
      <ScrollNav sections={SECTIONS} screens={SCREENS} />
      <main>
        {SECTIONS.map((section, index) => (
          <PageSection key={section.id} section={section}>
            {sectionBody(section, SECTIONS[index + 1]?.id ?? section.id)}
          </PageSection>
        ))}
      </main>
    </>
  )
}
