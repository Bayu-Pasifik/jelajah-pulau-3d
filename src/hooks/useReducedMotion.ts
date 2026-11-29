import { useMediaQuery } from './useMediaQuery'

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export function useReducedMotion(): boolean {
  return useMediaQuery(REDUCED_MOTION)
}
