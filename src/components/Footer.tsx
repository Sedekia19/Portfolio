import { ArrowUp } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { navLinks } from '../data/navigation'
import { personal } from '../data/personal'
import { Container } from './Container'
import { Logo } from './Logo'
import { SocialLinks } from './SocialLinks'

/** Evaluated when the site loads, so the copyright year is always current. */
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { pathname } = useLocation()
  const prefix = pathname === '/' ? '' : '/'

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return (
    <footer className="relative mt-10 border-t border-line">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-lavender-500/50 to-transparent" />
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_auto] md:gap-12">
          <div>
            <a href={`${prefix}#home`} className="inline-block rounded-xl" aria-label="Back to home">
              <Logo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {personal.headline.split(' | ').join(' · ')}. Based in {personal.locationShort}.
            </p>
            <SocialLinks size="sm" className="mt-6" />
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">Quick links</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`${prefix}#${l.id}`} className="text-fg/75 transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:text-right">
            <button
              type="button"
              onClick={toTop}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:text-accent"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CURRENT_YEAR} {personal.fullName}. All rights reserved.
          </p>
          <p>
            Designed and Developed by <span className="font-medium text-fg">{personal.displayName}</span>
          </p>
        </div>
      </Container>
    </footer>
  )
}
