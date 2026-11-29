import { useProgress } from '@react-three/drei'
import { content } from '../data/content'
import './loading-screen.css'

export function LoadingScreen() {
  const { active, loaded, total, progress, errors } = useProgress()
  // `total` stays 0 until the first model request starts.
  const done = errors.length > 0 || (!active && total > 0 && loaded === total)
  const percent = Math.round(progress)

  return (
    <div className="loading" data-done={done} aria-hidden={done}>
      <p className="loading-label">{content.ui.loading}</p>
      <div
        className="loading-track"
        role="progressbar"
        aria-label={content.ui.loading}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="loading-fill" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <p>{percent}%</p>
    </div>
  )
}
