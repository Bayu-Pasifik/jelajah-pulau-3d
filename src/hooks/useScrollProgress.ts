import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { useEffect, useRef, type RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Page scroll progress from 0 to 1: the single source of truth for animation.
 * Returned as a ref so scrolling never re-renders React.
 */
export function useScrollProgress(onChange?: (progress: number) => void): RefObject<number> {
  const progress = useRef(0)
  const listener = useRef(onChange)

  useEffect(() => {
    listener.current = onChange
  }, [onChange])

  useEffect(() => {
    const update = (self: ScrollTrigger) => {
      progress.current = self.progress
      listener.current?.(self.progress)
    }
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: update,
      onRefresh: update,
    })
    update(trigger)

    // The page height changes when content mounts or fonts load.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(document.body)

    return () => {
      observer.disconnect()
      trigger.kill()
    }
  }, [])

  return progress
}
