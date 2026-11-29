import { useMemo } from 'react'
import { token } from './theme'

/** Half-width of the area covered by the shadow map, in metres. */
const SHADOW_EXTENT = 12

export function Lights({ shadows }: { shadows: boolean }) {
  const colors = useMemo(
    () => ({ key: token('light-key'), sky: token('sky'), ground: token('light-ground') }),
    [],
  )

  return (
    <>
      <hemisphereLight args={[colors.sky, colors.ground, 1.9]} />
      <directionalLight
        color={colors.key}
        intensity={2.2}
        position={[6, 10, 8]}
        castShadow={shadows}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-SHADOW_EXTENT}
        shadow-camera-right={SHADOW_EXTENT}
        shadow-camera-top={SHADOW_EXTENT}
        shadow-camera-bottom={-SHADOW_EXTENT}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={4}
      />
    </>
  )
}
