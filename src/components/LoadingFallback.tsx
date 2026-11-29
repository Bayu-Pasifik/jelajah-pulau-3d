import { content } from '../data/content'
import './loading-screen.css'

/** Shown while the 3D code downloads, before model progress can be measured. */
export function LoadingFallback() {
  return (
    <div className="loading" role="status">
      <p className="loading-label">{content.ui.loading}</p>
    </div>
  )
}
