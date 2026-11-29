import { LoadingScreen } from './components/LoadingScreen'
import { content } from './data/content'
import { buildSections } from './data/sections'
import { Scene } from './three/Scene'

// Only the Bromo model exists so far. Phase 4 and 5 bring in the other destinations.
const SECTIONS = buildSections(content.destinations.slice(0, 1))

export function App() {
  return (
    <>
      <LoadingScreen />
      <Scene sections={SECTIONS} />
      <main>
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} style={{ height: `${section.length * 100}vh` }} />
        ))}
      </main>
    </>
  )
}
