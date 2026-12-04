import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'

interface RotatingTitleProps {
  titles: readonly string[]
  interval?: number
}

/**
 * Cycles through professional titles. Screen readers get the full list once
 * (no repeated announcements). Visitors can pause it, and it stays static for
 * reduced-motion users (WCAG 2.2.2).
 */
export function RotatingTitle({ titles, interval = 2800 }: RotatingTitleProps) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const running = !reduce && !paused && titles.length > 1

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % titles.length), interval)
    return () => window.clearInterval(id)
  }, [running, interval, titles.length])

  return (
    <div className="flex items-center gap-3">
      <p className="glass inline-flex h-11 min-w-0 items-center gap-2.5 rounded-full py-0 pr-4 pl-4 text-[0.95rem] sm:pr-5 sm:text-base">
        <span className="sr-only">{titles.join(', ')}</span>
        <span aria-hidden="true" className="font-mono text-lavender-500">
          &gt;_
        </span>
        {/* All titles share one grid cell: the invisible copies size the pill to the longest title, so nothing shifts as they rotate. */}
        <span aria-hidden="true" className="relative grid h-7 min-w-0 items-center overflow-hidden">
          {titles.map((t) => (
            <span key={t} className="invisible col-start-1 row-start-1 truncate font-medium tracking-tight">
              {t}
            </span>
          ))}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="col-start-1 row-start-1 block truncate font-medium tracking-tight text-fg"
            >
              {titles[index]}
            </motion.span>
          </AnimatePresence>
        </span>
        <span aria-hidden="true" className="h-5 w-[2px] shrink-0 animate-blink bg-lavender-500" />
      </p>
      {!reduce && titles.length > 1 && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume title animation' : 'Pause title animation'}
          title={paused ? 'Resume animation' : 'Pause animation'}
          className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-lavender-500/10 hover:text-accent"
        >
          {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}
