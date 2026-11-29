import { ErrorFallback } from './components/ErrorFallback'
import { ImmersiveSite } from './components/ImmersiveSite'
import { StaticSite } from './components/StaticSite'
import { supportsWebGL } from './three/supportsWebGL'

const WEBGL = supportsWebGL()

export function App() {
  if (!WEBGL) return <StaticSite />

  return (
    <ErrorFallback fallback={<StaticSite />}>
      <ImmersiveSite />
    </ErrorFallback>
  )
}
