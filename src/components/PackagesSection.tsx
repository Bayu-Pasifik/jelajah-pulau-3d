import { useRef } from 'react'
import { content } from '../data/content'
import type { Section } from '../data/sections'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { PackageCard } from './PackageCard'
import './packages-section.css'

interface Props {
  section: Section
  /** Total scrollable distance in viewport heights. */
  screens: number
}

/** Vertical scroll drives the card row sideways while the section is pinned. */
export function PackagesSection({ section, screens }: Props) {
  const { packages, ui } = content
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const pinned = section.length - 1

  useScrollProgress((progress) => {
    if (!viewport.current || !track.current) return
    const local = Math.min(1, Math.max(0, (progress * screens - section.start) / pinned))
    const overflow = Math.max(0, track.current.scrollWidth - viewport.current.clientWidth)
    track.current.style.transform = `translate3d(${-local * overflow}px, 0, 0)`
  })

  // Keyboard users move the row by scrolling the page to the focused card.
  const reveal = (index: number) => {
    const share = packages.length > 1 ? index / (packages.length - 1) : 0
    scrollTo({ top: (section.start + share * pinned) * innerHeight })
  }

  return (
    <div className="packages">
      <h2>{ui.packagesTitle}</h2>
      <div ref={viewport} className="packages-viewport">
        <ul ref={track} className="packages-track">
          {packages.map((tour, index) => (
            <li key={tour.id} onFocus={() => reveal(index)}>
              <PackageCard tour={tour} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
