import { content } from '../data/content'
import { formatPrice } from '../data/format'
import type { TourPackage } from '../data/types'
import { WhatsAppButton } from './WhatsAppButton'
import './package-card.css'

export function PackageCard({ tour }: { tour: TourPackage }) {
  const { destinations, ui } = content
  const stops = tour.destinations.flatMap(
    (id) => destinations.find((destination) => destination.id === id)?.name ?? [],
  )

  return (
    <article className="card package" aria-labelledby={`${tour.id}-title`}>
      <h3 id={`${tour.id}-title`}>{tour.name}</h3>
      <p>{tour.duration}</p>
      <p className="badge">
        {formatPrice(tour.price)} {ui.perPerson}
      </p>
      <p>
        <strong>{ui.includes}:</strong> {tour.includes.join(', ')}
      </p>
      <p>
        <strong>{ui.stops}:</strong> {stops.join(', ')}
      </p>
      <WhatsAppButton subject={tour.name} />
    </article>
  )
}
