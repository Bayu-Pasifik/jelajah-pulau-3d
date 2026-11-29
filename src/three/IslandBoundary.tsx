import { Component, type ReactNode } from 'react'
import type { Vec3 } from '../data/types'
import { token } from './theme'

/** A bare island slab shown while a destination has no usable model. */
function PlaceholderIsland({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.9, 0.38, 3.9]} />
        <meshStandardMaterial color={token('terracotta')} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 0.12, 4]} />
        <meshStandardMaterial color={token('sun')} roughness={0.8} />
      </mesh>
    </group>
  )
}

interface Props {
  position: Vec3
  children: ReactNode
}

/** Keeps one missing or broken GLB from taking down the whole scene. */
export class IslandBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return <PlaceholderIsland position={this.props.position} />
    return this.props.children
  }
}
