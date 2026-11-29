import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo } from 'react'
import type { Section } from '../data/sections'
import { CameraRig } from './CameraRig'
import { IslandModel } from './IslandModel'
import { Lights } from './Lights'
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
        <fog attach="fog" args={[fogColor, 28, 75]} />
        <Lights />
        <CameraRig sections={sections} />
        {destinations.map((destination) => (
          <Suspense key={destination.id} fallback={null}>
            <IslandModel model={destination.model} position={destination.mapPosition} />
          </Suspense>
        ))}
      </Canvas>
    </div>
  )
}
