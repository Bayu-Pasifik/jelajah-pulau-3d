/** Scrolls the page so the section is pinned at the top of the screen. */
export function scrollToSection(id: string): void {
  const section = document.getElementById(id)
  if (!section) return
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  scrollTo({ top: section.offsetTop, behavior: calm ? 'auto' : 'smooth' })
}
