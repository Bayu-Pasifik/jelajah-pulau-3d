import type { Destination } from '../data/types'
import { useStaggerReveal } from '../hooks/useStaggerReveal'
import { DestinationCard } from './DestinationCard'

interface Props {
  destination: Destination
  start: number
  /** Total scrollable distance in viewport heights. */
  screens: number
}

export function DestinationSection({ destination, start, screens }: Props) {
  const panel = useStaggerReveal<HTMLElement>(start, screens)

  return <DestinationCard ref={panel} destination={destination} />
}
