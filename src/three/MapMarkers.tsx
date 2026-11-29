import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { ConeGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry } from 'three'
import { litLocation } from '../data/mapHighlight'
import { scrollableScreens, type Section } from '../data/sections'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { token } from './theme'

const HEIGHT = 3.4
const LIT_SCALE = 1.5

function useMarkerAssets() {
  const assets = useMemo(
    () => ({
      head: new SphereGeometry(0.42, 24, 16),
      tip: new ConeGeometry(0.3, 0.7, 24).rotateX(Math.PI),
      off: new MeshStandardMaterial({ color: token('cream'), roughness: 0.8 }),
      lit: new MeshStandardMaterial({ color: token('forest'), roughness: 0.7 }),
    }),
    [],
  )
  useEffect(() => () => Object.values(assets).forEach((asset) => asset.dispose()), [assets])
  return assets
}

/** Pins above each island that light up one after another on the overview map. */
export function MapMarkers({ sections }: { sections: Section[] }) {
  const map = useMemo(() => sections.find((section) => section.kind === 'map'), [sections])
  const destinations = useMemo(
    () => sections.flatMap((section) => section.destination ?? []),
    [sections],
  )
  const screens = useMemo(() => scrollableScreens(sections), [sections])
  const progress = useScrollProgress()
  const group = useRef<Group>(null)
  const { head, tip, off, lit } = useMarkerAssets()

  // CameraRig already requests frames while scrolling.
  useFrame(() => {
    if (!group.current || !map) return
    const active = litLocation(map, progress.current * screens, destinations.length)
    group.current.visible = active >= 0
    group.current.children.forEach((pin, index) => {
      const on = index === active
      pin.scale.setScalar(on ? LIT_SCALE : 1)
      for (const part of pin.children) if (part instanceof Mesh) part.material = on ? lit : off
    })
  })

  return (
    <group ref={group} visible={false}>
      {destinations.map(({ id, mapPosition: [x, y, z] }) => (
        <group key={id} position={[x, y + HEIGHT, z]}>
          <mesh geometry={head} material={off} position={[0, 0.5, 0]} />
          <mesh geometry={tip} material={off} />
        </group>
      ))}
    </group>
  )
}
