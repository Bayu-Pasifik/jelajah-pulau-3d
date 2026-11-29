import { useEffect, useMemo } from 'react'
import { Mesh, type Object3D } from 'three'
import type { Vec3 } from '../data/types'
import { useModel } from './loaders'

function disposeMeshes(root: Object3D) {
  root.traverse((child) => {
    if (!(child instanceof Mesh)) return
    child.geometry.dispose()
    for (const material of [child.material].flat()) material.dispose()
  })
}

interface IslandModelProps {
  model: string
  position: Vec3
}

export function IslandModel({ model, position }: IslandModelProps) {
  const { scene } = useModel(model)
  const island = useMemo(() => {
    const copy = scene.clone()
    copy.traverse((child) => {
      child.castShadow = true
      child.receiveShadow = true
    })
    return copy
  }, [scene])

  useEffect(() => () => disposeMeshes(island), [island])

  return <primitive object={island} position={position} />
}
