import { useState } from 'react'
import { content } from '../data/content'
import { litLocation } from '../data/mapHighlight'
import type { Section } from '../data/sections'
import { useScrollProgress } from '../hooks/useScrollProgress'
import './map-summary.css'

interface Props {
  section: Section
  /** Total scrollable distance in viewport heights. */
  screens: number
}

export function MapSummary({ section, screens }: Props) {
  const { destinations, packages, ui } = content
  const [active, setActive] = useState(-1)

  // React skips the render while the index stays the same.
  useScrollProgress((progress) =>
    setActive(litLocation(section, progress * screens, destinations.length)),
  )

  return (
    <div className="card map-summary">
      <h2>{ui.mapTitle}</h2>
      <p>
        <strong>{destinations.length}</strong> {ui.destinationCount} ·{' '}
        <strong>{packages.length}</strong> {ui.packageCount}
      </p>
      <ol>
        {destinations.map((destination, index) => (
          <li key={destination.id} aria-current={index === active ? 'location' : undefined}>
            {destination.name}
          </li>
        ))}
      </ol>
    </div>
  )
}
