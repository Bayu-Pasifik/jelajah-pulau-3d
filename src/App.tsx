import { lazy, Suspense } from 'react'
import { DemoNotice } from './components/DemoNotice'
import { ErrorFallback } from './components/ErrorFallback'
import { LoadingFallback } from './components/LoadingFallback'
import { StaticSite } from './components/StaticSite'
import { supportsWebGL } from './three/supportsWebGL'

// three.js and friends only download when the browser can actually draw them.
const ImmersiveSite = lazy(() =>
  import('./components/ImmersiveSite').then((module) => ({ default: module.ImmersiveSite })),
)

const WEBGL = supportsWebGL()

function Site() {
  if (!WEBGL) return <StaticSite />

  return (
    <ErrorFallback fallback={<StaticSite />}>
      <Suspense fallback={<LoadingFallback />}>
        <ImmersiveSite />
      </Suspense>
    </ErrorFallback>
  )
}

export function App() {
  return (
    <>
      <DemoNotice />
      <Site />
    </>
  )
}
