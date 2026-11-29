import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo } from 'react'
import type { Section } from '../data/sections'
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
  const destinations = sections.flatMap((section) => section.destination ?? [])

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
        dpr={[1, 2]}
        shadows="percentage"
        camera={{ fov: FOV }}
      >
        {/* CameraRig sets the fog range. */}
        <fog attach="fog" args={[fogColor]} />
        <Lights />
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
