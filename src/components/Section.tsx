import type { ReactNode } from 'react'
import { cn } from '../lib/utils'
import { Container } from './Container'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  className?: string
  align?: 'left' | 'center'
}

/** Page section with a consistent numbered heading ("01 — About"). */
export function Section({ id, index, eyebrow, title, description, children, className, align = 'left' }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative py-20 sm:py-24 lg:py-28', className)}>
      <Container>
        <Reveal className={cn('mb-12 max-w-3xl sm:mb-14', align === 'center' && 'mx-auto text-center')}>
          <p
            className={cn(
              'flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-accent uppercase',
              align === 'center' && 'justify-center',
            )}
          >
            <span className="font-mono tracking-normal">{index}</span>
            <span aria-hidden="true" className="h-px w-10 bg-linear-to-r from-lavender-500 to-pink-400" />
            <span>{eyebrow}</span>
          </p>
          <h2 id={headingId} className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
