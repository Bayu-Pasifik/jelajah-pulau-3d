import { useFrame, useThree } from '@react-three/fiber'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import { Fog, PerspectiveCamera, Vector3 } from 'three'
import { scrollableScreens, type Section } from '../data/sections'
import { pointer, usePointerChange } from '../hooks/usePointerParallax'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { buildKeyframes, samplePath } from './cameraPath'

/** Share of the remaining distance covered per frame at 60 fps. */
const DAMPING = 0.1
/** Below this aspect ratio the camera backs away so the island still fits. */
const MIN_ASPECT = 1.05
/** Screen share the scene moves aside to leave room for text. */
const SHIFT_RIGHT = 0.18
const SHIFT_UP = 0.18
/** Furthest the hero parallax moves the camera, in metres. */
const PARALLAX = 0.3
const SETTLED = 1e-6
/** Fog range, measured from the point the camera looks at. */
const FOG_NEAR = 6
const FOG_FAR = 55

/** Wide screens keep text on the left, tall screens keep it at the bottom. */
function useTextSafeFraming() {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return
    const { width, height } = size
    const wide = width > height
    const x = wide ? -width * SHIFT_RIGHT : 0
    const y = wide ? 0 : height * SHIFT_UP
    camera.setViewOffset(width, height, x, y, width, height)
    invalidate()
  }, [camera, size, invalidate])
}

export function CameraRig({ sections }: { sections: Section[] }) {
  const invalidate = useThree((state) => state.invalidate)
  const redraw = useCallback(() => invalidate(), [invalidate])
  const frames = useMemo(() => buildKeyframes(sections), [sections])
  const screens = useMemo(() => scrollableScreens(sections), [sections])
  const progress = useScrollProgress(redraw)
  usePointerChange(redraw)
  useTextSafeFraming()
  const rig = useRef({
    goal: new Vector3(),
    goalTarget: new Vector3(),
    target: new Vector3(),
    ready: false,
  })

  useFrame(({ camera, scene, size }, delta) => {
    const { goal, goalTarget, target } = rig.current
    samplePath(frames, progress.current, goal, goalTarget)

    const pull = Math.max(1, MIN_ASPECT / (size.width / size.height))
    goal.sub(goalTarget).multiplyScalar(pull).add(goalTarget)

    // Parallax belongs to the hero, so it fades out over the first screen.
    const hero = Math.max(0, 1 - progress.current * screens)
    goal.x += pointer.x * PARALLAX * hero
    goal.y -= pointer.y * PARALLAX * hero

    // Frames are on demand, so the first delta after a pause can be huge.
    const step = Math.min(delta, 1 / 30) * 60
    const alpha = rig.current.ready ? 1 - (1 - DAMPING) ** step : 1
    rig.current.ready = true

    camera.position.lerp(goal, alpha)
    target.lerp(goalTarget, alpha)
    camera.lookAt(target)

    // Fog follows the camera distance, so pulled-back views do not wash out.
    if (scene.fog instanceof Fog) {
      const distance = camera.position.distanceTo(target)
      scene.fog.near = distance + FOG_NEAR
      scene.fog.far = distance + FOG_FAR
    }

    const remaining = camera.position.distanceToSquared(goal) + target.distanceToSquared(goalTarget)
    if (remaining > SETTLED) invalidate()
  })

  return null
}
