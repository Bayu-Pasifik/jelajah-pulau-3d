import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo } from 'react'
import type { Section } from '../data/sections'
import { useIsMobile } from '../hooks/useIsMobile'
import { CameraRig } from './CameraRig'
import { IslandBoundary } from './IslandBoundary'
import { IslandModel } from './IslandModel'
import { Lights } from './Lights'
import { MapMarkers } from './MapMarkers'
import { MapRoute } from './MapRoute'
import { token } from './theme'
import './scene.css'

const FOV = 40

export function Scene({ sections }: { sections: Section[] }) {
  const fogColor = useMemo(() => token('cream'), [])
  const destinations = useMemo(
    () => sections.flatMap((section) => section.destination ?? []),
    [sections],
  )
  const mobile = useIsMobile()

  return (
    <div
      className="scene"
      role="img"
      aria-label={destinations.map((destination) => destination.name).join(', ')}
    >
      <Canvas
        frameloop="demand"
        // No tone mapping, so materials stay close to the pastel palette.
        flat
        dpr={mobile ? [1, 1.5] : [1, 2]}
        shadows={mobile ? false : 'percentage'}
        camera={{ fov: FOV }}
      >
        {/* CameraRig sets the fog range. */}
        <fog attach="fog" args={[fogColor]} />
        <Lights shadows={!mobile} />
        <CameraRig sections={sections} />
        <MapMarkers sections={sections} />
        <MapRoute destinations={destinations} />
        {destinations.map((destination) => (
          <IslandBoundary key={destination.id} position={destination.mapPosition}>
            <Suspense fallback={null}>
              <IslandModel model={destination.model} position={destination.mapPosition} />
            </Suspense>
          </IslandBoundary>
        ))}
      </Canvas>
    </div>
  )
}
