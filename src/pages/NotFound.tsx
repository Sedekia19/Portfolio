import { ArrowLeft, Mail } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { NetworkMesh } from '../components/NetworkMesh'
import { personal } from '../data/personal'
import { buttonClass } from '../lib/styles'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Rebeca Sedekia'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <section aria-labelledby="nf-title" className="relative flex min-h-[85svh] items-center overflow-hidden pt-28 pb-16">
      <NetworkMesh className="absolute top-1/2 left-1/2 w-[48rem] -translate-x-1/2 -translate-y-1/2 text-lavender-500 opacity-30" />
      <Container className="relative text-center">
        <p className="font-mono text-sm text-accent">$ ping {typeof window !== 'undefined' ? window.location.pathname : '/'}</p>
        <p className="mt-2 font-mono text-sm text-muted">Request timed out. 100% packet loss.</p>
        <h1 id="nf-title" className="mt-8 font-display text-7xl font-semibold tracking-tight sm:text-8xl">
          <span className="text-gradient">404</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">This page couldn't be reached. It may have moved, or the link might be incorrect.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className={buttonClass('primary', 'lg')}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
          <a href={`mailto:${personal.email}`} className={buttonClass('secondary', 'lg')}>
            <Mail className="size-4" aria-hidden="true" />
            Email me
          </a>
        </div>
      </Container>
    </section>
  )
}
