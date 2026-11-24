/** Joins class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

/** True for absolute http(s) links that should open in a new tab. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

/** Smoothly scrolls to a section by id (respects reduced-motion via CSS). */
export function scrollToId(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
