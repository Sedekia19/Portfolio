import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently in the middle of the viewport.
 * Used to highlight the matching navigation link while scrolling.
 */
export function useActiveSection(ids: string[], enabled = true): string {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = ids.join('|')

  useEffect(() => {
    if (!enabled) return
    const sectionIds = key.split('|')
    const visible = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio)
          else visible.delete(entry.target.id)
        }
        // Pick the first section (in document order) that is currently in the band.
        const current = sectionIds.find((id) => visible.has(id))
        if (current) setActive(current)
      },
      // A thin band around 40% from the top of the viewport.
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.01] },
    )

    const elements = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    elements.forEach((el) => observer.observe(el))

    // At the very bottom of the page the last section may never reach the band.
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) setActive(sectionIds[sectionIds.length - 1])
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [key, enabled])

  return active
}
