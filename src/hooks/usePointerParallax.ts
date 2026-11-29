import { useEffect } from 'react'

/** Pointer or device tilt, each axis from -1 to 1. Mutated in place, read every frame. */
export const pointer = { x: 0, y: 0 }

const TILT_RANGE = 30
const RESTING_BETA = 45

const listeners = new Set<() => void>()

const clamp = (value: number) => Math.max(-1, Math.min(1, value))

function publish(x: number, y: number) {
  pointer.x = clamp(x)
  pointer.y = clamp(y)
  // CSS reads these for the UI side of the parallax.
  document.documentElement.style.setProperty('--pointer-x', String(pointer.x))
  document.documentElement.style.setProperty('--pointer-y', String(pointer.y))
  listeners.forEach((listener) => listener())
}

const onPointer = (event: PointerEvent) =>
  publish((event.clientX / innerWidth) * 2 - 1, (event.clientY / innerHeight) * 2 - 1)

const onTilt = (event: DeviceOrientationEvent) => {
  if (event.gamma === null || event.beta === null) return
  publish(event.gamma / TILT_RANGE, (event.beta - RESTING_BETA) / TILT_RANGE)
}

/** iOS only delivers tilt events after permission is asked from a user gesture. */
export function requestTiltPermission(): void {
  const api = window.DeviceOrientationEvent as unknown as
    | { requestPermission?: () => Promise<string> }
    | undefined
  // A refusal just leaves the tilt parallax off.
  api?.requestPermission?.().catch(() => undefined)
}

/** Attach the input listeners once, at the top of the app. */
export function useParallaxInput(): void {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    addEventListener('pointermove', onPointer, { passive: true })
    addEventListener('deviceorientation', onTilt, { passive: true })
    return () => {
      removeEventListener('pointermove', onPointer)
      removeEventListener('deviceorientation', onTilt)
    }
  }, [])
}

export function usePointerChange(onChange: () => void): void {
  useEffect(() => {
    listeners.add(onChange)
    return () => {
      listeners.delete(onChange)
    }
  }, [onChange])
}
