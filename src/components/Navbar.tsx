import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { navLinks } from '../data/navigation'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolledPast } from '../hooks/useScrollPosition'
import { cn } from '../lib/utils'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`)

  const [open, setOpen] = useState(false)
  const scrolled = useScrolledPast(16)
  const active = useActiveSection(
    navLinks.map((l) => l.id),
    onHome,
  )
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu on Escape and when resizing to desktop.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-500 sm:px-4',
          scrolled || open ? 'glass shadow-lg shadow-navy-900/5 dark:shadow-black/20' : 'border border-transparent',
        )}
      >
        <a href={hrefFor('home')} className="rounded-xl" aria-label="Rebeca Sedekia — back to home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = onHome && active === link.id
            return (
              <li key={link.id} className="relative">
                <a
                  href={hrefFor(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative z-10 block rounded-full px-3 py-2 text-[0.85rem] font-medium transition-colors xl:px-3.5',
                    isActive ? 'text-accent' : 'text-fg/75 hover:text-fg',
                  )}
                >
                  {link.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-lavender-500/12 ring-1 ring-lavender-500/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:text-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden="true"
              className="fixed inset-0 -z-10 bg-navy-900/20 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="menu"
              id="mobile-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="glass mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-2 shadow-xl lg:hidden"
            >
              <ul className="grid gap-0.5 sm:grid-cols-2">
                {navLinks.map((link, i) => {
                  const isActive = onHome && active === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={hrefFor(link.id)}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex items-center gap-3 rounded-xl px-4 py-3 text-[0.95rem] font-medium transition-colors',
                          isActive ? 'bg-lavender-500/12 text-accent' : 'text-fg/85 hover:bg-lavender-500/8',
                        )}
                      >
                        <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
