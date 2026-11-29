import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, type RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)

type Listener = (progress: number) => void

const listeners = new Set<Listener>()
let current = 0
let stop: (() => void) | undefined

/** One ScrollTrigger shared by every subscriber. */
function start(): () => void {
  const update = (self: ScrollTrigger) => {
    current = self.progress
    listeners.forEach((listener) => listener(current))
  }
  const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update })
  update(trigger)

  // The page height changes when content mounts or fonts load.
  const observer = new ResizeObserver(() => ScrollTrigger.refresh())
  observer.observe(document.body)

  return () => {
    observer.disconnect()
    trigger.kill()
  }
}

/**
 * Page scroll progress from 0 to 1: the single source of truth for animation.
 * Returned as a ref so scrolling never re-renders React.
 */
export function useScrollProgress(onChange?: Listener): RefObject<number> {
  const progress = useRef(current)
  const callback = useRef(onChange)

  useEffect(() => {
    callback.current = onChange
  }, [onChange])

  useEffect(() => {
    const listener: Listener = (value) => {
      progress.current = value
      callback.current?.(value)
    }
    listeners.add(listener)
    stop ??= start()
    listener(current)

    return () => {
      listeners.delete(listener)
      if (listeners.size > 0) return
      stop?.()
      stop = undefined
    }
  }, [])

  return progress
}
