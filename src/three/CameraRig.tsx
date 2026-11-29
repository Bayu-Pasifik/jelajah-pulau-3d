import { useFrame, useThree } from '@react-three/fiber'
import { useCallback, useMemo, useRef } from 'react'
import { Vector3 } from 'three'
import type { Section } from '../data/sections'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { buildKeyframes, samplePath } from './cameraPath'

/** Share of the remaining distance covered per frame at 60 fps. */
const DAMPING = 0.1
/** Below this aspect ratio the camera backs away so the island still fits. */
const MIN_ASPECT = 1.05
const SETTLED = 1e-6

export function CameraRig({ sections }: { sections: Section[] }) {
  const invalidate = useThree((state) => state.invalidate)
  const frames = useMemo(() => buildKeyframes(sections), [sections])
  const progress = useScrollProgress(useCallback(() => invalidate(), [invalidate]))
  const rig = useRef({
    goal: new Vector3(),
    goalTarget: new Vector3(),
    target: new Vector3(),
    ready: false,
  })

  useFrame(({ camera, size }, delta) => {
    const { goal, goalTarget, target } = rig.current
    samplePath(frames, progress.current, goal, goalTarget)

    const pull = Math.max(1, MIN_ASPECT / (size.width / size.height))
    goal.sub(goalTarget).multiplyScalar(pull).add(goalTarget)

    // Frames are on demand, so the first delta after a pause can be huge.
    const step = Math.min(delta, 1 / 30) * 60
    const alpha = rig.current.ready ? 1 - (1 - DAMPING) ** step : 1
    rig.current.ready = true

    camera.position.lerp(goal, alpha)
    target.lerp(goalTarget, alpha)
    camera.lookAt(target)

    const remaining = camera.position.distanceToSquared(goal) + target.distanceToSquared(goalTarget)
    if (remaining > SETTLED) invalidate()
  })

  return null
}
