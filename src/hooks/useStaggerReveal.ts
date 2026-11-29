import gsap from 'gsap'
import { useEffect, useRef, type RefObject } from 'react'
import { useScrollProgress } from './useScrollProgress'

/** The reveal starts this far (in screens) before the section is pinned, and lasts as long. */
const REVEAL = 0.6

/**
 * Fades the container's children in one by one, scrubbed by scroll progress.
 * Only opacity and offset change, so hidden items stay reachable by keyboard.
 */
export function useStaggerReveal<T extends HTMLElement>(
  start: number,
  screens: number,
): RefObject<T | null> {
  const container = useRef<T>(null)
  const timeline = useRef<gsap.core.Timeline>(null)
  const local = (progress: number) => (progress * screens - (start - REVEAL)) / REVEAL

  const progress = useScrollProgress((value) => {
    timeline.current?.progress(gsap.utils.clamp(0, 1, local(value)))
  })

  useEffect(() => {
    const element = container.current
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      timeline.current = gsap
        .timeline({ paused: true })
        .from(element.children, { y: 24, opacity: 0, stagger: 0.08, ease: 'power3.out' })
      timeline.current.progress(
        gsap.utils.clamp(0, 1, (progress.current * screens - (start - REVEAL)) / REVEAL),
      )
    })
    return () => context.revert()
  }, [progress, screens, start])

  return container
}
