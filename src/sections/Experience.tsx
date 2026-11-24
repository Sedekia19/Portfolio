import { Briefcase, CalendarDays, CheckCircle2, MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { experience } from '../data/experience'
import { cardClass, chipClass } from '../lib/styles'
import { cn } from '../lib/utils'

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Experience"
      title={
        <>
          Hands-on <span className="text-gradient">training</span>
        </>
      }
      description="Practical experience that turns classroom theory into real network configuration and troubleshooting skills."
    >
      <ol className="relative space-y-10 border-l border-dashed border-lavender-500/35 pl-7 sm:ml-4 sm:pl-12">
        {experience.map((job, i) => (
          <li key={`${job.organisation}-${job.role}`} className="relative">
            {/* Timeline node */}
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[calc(1.75rem+0.5px)] grid size-5 -translate-x-1/2 place-items-center rounded-full bg-bg ring-1 ring-lavender-500/40 sm:-left-[calc(3rem+0.5px)]"
            >
              <span className="size-2.5 rounded-full bg-brand-gradient shadow-[0_0_0_4px_rgb(139_92_246/0.15)]" />
            </span>

            <Reveal delay={i * 0.1}>
              <article className={cn(cardClass, 'relative overflow-hidden p-6 sm:p-8')}>
                <span aria-hidden="true" className="absolute -top-20 -right-20 size-56 rounded-full bg-lavender-500/10 blur-3xl" />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-lavender-500/25">
                      <Briefcase className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
                      <p className="mt-0.5 font-medium text-accent">
                        {job.url ? (
                          <a href={job.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                            {job.organisation}
                          </a>
                        ) : (
                          job.organisation
                        )}
                      </p>
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {job.location}
                        </span>
                        {job.period && (
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="size-3.5" aria-hidden="true" />
                            {job.period}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  {job.type && <span className={cn(chipClass, 'self-start text-accent')}>{job.type}</span>}
                </div>

                {job.summary && <p className="relative mt-6 leading-relaxed text-muted">{job.summary}</p>}

                <div className="relative mt-6">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Training areas</h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {job.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2.5 rounded-xl border border-line bg-bg/40 px-3.5 py-2.5 text-sm">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lavender-500" aria-hidden="true" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {job.activities && job.activities.length > 0 && (
                  <div className="relative mt-6">
                    <h4 className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Key activities</h4>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-fg/85 marker:text-lavender-500">
                      {job.activities.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
