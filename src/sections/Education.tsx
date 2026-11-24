import { GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { education } from '../data/education'
import { cardClass, chipClass } from '../lib/styles'
import { cn } from '../lib/utils'

export function Education() {
  return (
    <Section
      id="education"
      index="05"
      eyebrow="Education"
      title={
        <>
          Academic <span className="text-gradient">foundation</span>
        </>
      }
    >
      <ol className="space-y-6">
        {education.map((edu, i) => (
          <li key={edu.institution}>
            <Reveal delay={i * 0.1}>
              <article className={cn(cardClass, 'relative grid overflow-hidden md:grid-cols-[minmax(0,15rem)_1fr]')}>
                {/* Year panel */}
                <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-brand-gradient p-6 text-white sm:p-8">
                  <span aria-hidden="true" className="absolute -right-10 -bottom-16 size-48 rounded-full border-[28px] border-white/10" />
                  <GraduationCap className="size-9 opacity-90" aria-hidden="true" />
                  <div className="relative">
                    <p className="font-display text-4xl leading-none font-semibold tracking-tight sm:text-5xl">
                      {edu.startYear}
                      <span className="mx-1 opacity-60" aria-hidden="true">
                        –
                      </span>
                      <span className="sr-only"> to </span>
                      <br className="hidden md:block" />
                      {edu.endYear}
                    </p>
                    {edu.endLabel && (
                      <p className="mt-3 inline-flex rounded-full bg-white/18 px-3 py-1 text-xs font-semibold tracking-wide uppercase">{edu.endLabel}</p>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8">
                  <p className="text-sm font-semibold tracking-wide text-accent">
                    {edu.degree} · {edu.field}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    {edu.url ? (
                      <a href={edu.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">
                        {edu.institution}
                        {edu.shortName && ` (${edu.shortName})`}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <>
                        {edu.institution}
                        {edu.shortName && ` (${edu.shortName})`}
                      </>
                    )}
                  </h3>
                  {edu.location && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {edu.location}
                    </p>
                  )}

                  <h4 className="mt-7 text-xs font-semibold tracking-[0.16em] text-accent uppercase">Areas of interest</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {edu.areasOfInterest.map((a) => (
                      <li key={a} className={cn(chipClass, 'py-1.5 text-sm')}>
                        {a}
                      </li>
                    ))}
                  </ul>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <>
                      <h4 className="mt-7 text-xs font-semibold tracking-[0.16em] text-accent uppercase">Relevant coursework</h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {edu.coursework.map((c) => (
                          <li key={c} className={chipClass}>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
