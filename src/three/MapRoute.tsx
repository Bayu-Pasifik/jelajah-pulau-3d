import { useLayoutEffect, useMemo, useRef } from 'react'
import { InstancedMesh, Object3D, Vector3 } from 'three'
import type { Destination } from '../data/types'
import { token } from './theme'

/** Half the island width plus a small gap, so no dot sits on an island. */
const ISLAND_REACH = 2.3
const SPACING = 0.55
const HEIGHT = 0.35

/** Evenly spaced points between consecutive islands, skipping anything over an island. */
function routePoints(destinations: Destination[]): Vector3[] {
  const centres = destinations.map((d) => new Vector3(...d.mapPosition))
  const overIsland = (p: Vector3) =>
    centres.some((c) => Math.max(Math.abs(p.x - c.x), Math.abs(p.z - c.z)) < ISLAND_REACH)

  return centres.slice(1).flatMap((to, index) => {
    const from = centres[index] ?? to
    const steps = Math.floor(from.distanceTo(to) / SPACING)
    return Array.from({ length: steps }, (_, step) => {
      const point = from.clone().lerp(to, (step + 0.5) / steps)
      point.y += HEIGHT
      return point
    }).filter((point) => !overIsland(point))
  })
}

/** The dotted trail that ties the floating islands into one map, built from the content. */
export function MapRoute({ destinations }: { destinations: Destination[] }) {
  const mesh = useRef<InstancedMesh>(null)
  const points = useMemo(() => routePoints(destinations), [destinations])
  const color = useMemo(() => token('cream'), [])

  useLayoutEffect(() => {
    const instances = mesh.current
    if (!instances) return
    const dummy = new Object3D()
    points.forEach((point, index) => {
      dummy.position.copy(point)
      dummy.updateMatrix()
      instances.setMatrixAt(index, dummy.matrix)
    })
    instances.instanceMatrix.needsUpdate = true
    instances.computeBoundingSphere()
  }, [points])

  if (points.length === 0) return null

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, points.length]} castShadow>
      <sphereGeometry args={[0.13, 16, 12]} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </instancedMesh>
  )
}
