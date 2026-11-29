import type { Ref } from 'react'
import { content } from '../data/content'
import { formatPrice } from '../data/format'
import type { Destination } from '../data/types'
import './destination-card.css'

interface Props {
  destination: Destination
  ref?: Ref<HTMLElement>
}

export function DestinationCard({ destination, ref }: Props) {
  const { ui } = content
  const facts = [
    [ui.duration, destination.duration],
    [ui.openHours, destination.openHours],
  ]

  return (
    <article ref={ref} className="card destination" aria-labelledby={`${destination.id}-title`}>
      <p className="destination-name">{destination.name}</p>
      <h2 id={`${destination.id}-title`}>{destination.headline}</h2>
      <p>{destination.description}</p>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="badge">
        {ui.ticket} {formatPrice(destination.ticket)} {ui.perPerson}
      </p>
      <ul className="tags">
        {destination.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <a className="destination-map" href={destination.mapsUrl} target="_blank" rel="noreferrer">
        {ui.openMaps}
      </a>
    </article>
  )
}
