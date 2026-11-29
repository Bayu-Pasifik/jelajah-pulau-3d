import type { ReactNode } from 'react'
import type { Section } from '../data/sections'
import './page-section.css'

interface Props {
  section: Section
  children?: ReactNode
}

/** A tall scroll track whose content stays pinned while the track passes. */
export function PageSection({ section, children }: Props) {
  return (
    <section
      id={section.id}
      className={`section section-${section.kind}`}
      style={{ height: `${section.length * 100}vh` }}
    >
      <div className="pin">{children}</div>
    </section>
  )
}
