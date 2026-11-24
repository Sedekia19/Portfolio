import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { about } from '../data/personal'
import { cardClass } from '../lib/styles'
import { cn } from '../lib/utils'

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About Me"
      title={
        <>
          Learning to build technology <span className="text-gradient">that matters</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <Reveal className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={cn('leading-relaxed', i === 0 ? 'text-lg text-fg/90 sm:text-xl' : 'text-muted sm:text-lg')}>
              {p}
            </p>
          ))}

          <dl className={cn(cardClass, 'mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line p-0')}>
            {about.quickFacts.map((fact) => (
              <div key={fact.label} className="bg-bg-alt/80 p-4 sm:p-5 dark:bg-navy-900/60">
                <dt className="text-[0.7rem] font-semibold tracking-[0.16em] text-accent uppercase">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium sm:text-[0.95rem]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {about.focusAreas.map((area, i) => (
            <Reveal key={area.title} delay={i * 0.08} className="h-full">
              <article
                className={cn(
                  cardClass,
                  'group relative h-full overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lavender-400/40 hover:shadow-xl hover:shadow-lavender-500/10',
                  i % 2 === 1 && 'sm:translate-y-6 sm:hover:translate-y-5',
                )}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 size-28 rounded-full bg-lavender-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60"
                />
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-lavender-500/25 transition-transform duration-500 group-hover:rotate-[-6deg]">
                  <area.icon className="size-[22px]" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{area.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
