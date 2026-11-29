import { useRef, useState } from 'react'
import { content } from '../data/content'
import type { Section } from '../data/sections'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { scrollToSection } from './scrollToSection'
import './scroll-nav.css'

interface Props {
  sections: Section[]
  /** Total scrollable distance in viewport heights. */
  screens: number
}

function label({ kind, destination }: Section): string {
  if (destination) return destination.name
  return content.ui.nav[kind as Exclude<Section['kind'], 'destination'>]
}

/** Scroll progress bar plus one jump button per section. */
export function ScrollNav({ sections, screens }: Props) {
  const bar = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useScrollProgress((progress) => {
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`
    // A section becomes current once it covers half of the screen.
    const position = progress * screens + 0.5
    // Sections are ordered. findLastIndex is avoided because iOS 15.0 lacks it.
    setCurrent(sections.filter((section) => section.start <= position).length - 1)
  })

  return (
    <nav className="scroll-nav" aria-label={content.ui.navLabel}>
      <div ref={bar} className="scroll-nav-bar" />
      <ol>
        {sections.map((section, index) => (
          <li key={section.id}>
            <button
              type="button"
              aria-current={index === current ? 'step' : undefined}
              onClick={() => scrollToSection(section.id)}
            >
              <span>{label(section)}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
