import { content } from '../data/content'
import { requestTiltPermission } from '../hooks/usePointerParallax'
import { scrollToSection } from './scrollToSection'
import './hero.css'

export function Hero({ next }: { next: string }) {
  const { site, ui } = content

  const start = () => {
    requestTiltPermission()
    scrollToSection(next)
  }

  return (
    <div className="hero">
      <h1>{site.title}</h1>
      <p>{site.tagline}</p>
      <button type="button" className="button" onClick={start}>
        {ui.start}
      </button>
    </div>
  )
}
