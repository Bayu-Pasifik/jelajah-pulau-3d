import { CallToAction } from './components/CallToAction'
import { DestinationSection } from './components/DestinationSection'
import { Hero } from './components/Hero'
import { LoadingScreen } from './components/LoadingScreen'
import { MapSummary } from './components/MapSummary'
import { PackagesSection } from './components/PackagesSection'
import { PageSection } from './components/PageSection'
import { ScrollNav } from './components/ScrollNav'
import { content } from './data/content'
import { buildSections, scrollableScreens, type Section } from './data/sections'
import { useParallaxInput } from './hooks/usePointerParallax'
import { Scene } from './three/Scene'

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
    default:
      return null
  }
}

export function App() {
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
