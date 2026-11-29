import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo } from 'react'
import { content } from '../data/content'
import { IslandModel } from './IslandModel'
import { Lights } from './Lights'
import { token } from './theme'
import './scene.css'

const FOV = 40

export function Scene() {
  const fogColor = useMemo(() => token('cream'), [])
  const [first] = content.destinations
  if (!first) return null

  return (
    <div className="scene" role="img" aria-label={first.name}>
      <Canvas
        frameloop="demand"
        // No tone mapping, so materials stay close to the pastel palette.
        flat
        dpr={[1, 2]}
        shadows="percentage"
        camera={{ fov: FOV, position: [-2, 3, 7] }}
        onCreated={({ camera }) => camera.lookAt(...first.mapPosition)}
      >
        <fog attach="fog" args={[fogColor, 28, 75]} />
        <Lights />
        <Suspense fallback={null}>
          <IslandModel model={first.model} position={first.mapPosition} />
        </Suspense>
      </Canvas>
    </div>
  )
}
