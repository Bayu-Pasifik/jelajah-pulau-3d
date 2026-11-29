import { useMediaQuery } from './useMediaQuery'

/** Phones and tablets: touch as the main pointer, or a narrow screen. */
const MOBILE = '(pointer: coarse), (max-width: 899px)'

export function useIsMobile(): boolean {
  return useMediaQuery(MOBILE)
}
