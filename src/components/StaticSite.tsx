import { content } from '../data/content'
import { CallToAction } from './CallToAction'
import { DestinationCard } from './DestinationCard'
import { Hero } from './Hero'
import { PackageCard } from './PackageCard'
import './static-site.css'

const DESTINATIONS_ID = 'destinasi'

/** Plain 2D page for browsers without WebGL2: same content, no canvas. */
export function StaticSite() {
  const { destinations, packages, ui } = content

  return (
    <main className="static">
      <Hero next={DESTINATIONS_ID} />
      <section id={DESTINATIONS_ID} aria-label={ui.destinationsTitle}>
        <h2>{ui.destinationsTitle}</h2>
        <div className="static-grid">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>
      <section aria-label={ui.packagesTitle}>
        <h2>{ui.packagesTitle}</h2>
        <div className="static-grid">
          {packages.map((tour) => (
            <PackageCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>
      <CallToAction />
    </main>
  )
}
