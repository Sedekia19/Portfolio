import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SkillBadge } from '../components/SkillBadge'
import { skillCategories } from '../data/skills'
import { cardClass } from '../lib/styles'
import { cn } from '../lib/utils'

const sizeClass = {
  normal: '',
  wide: 'md:col-span-2',
  full: 'md:col-span-2 lg:col-span-3',
} as const

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title={
        <>
          A toolkit across software, <span className="text-gradient">networks &amp; security</span>
        </>
      }
      description="Technologies and abilities I use and keep developing through coursework, hands-on training and projects."
    >
      <div className="grid gap-4 md:grid-flow-dense md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.id} delay={(i % 3) * 0.06} className={sizeClass[cat.size ?? 'normal']}>
            <article
              aria-labelledby={`skills-${cat.id}`}
              className={cn(
                cardClass,
                'group relative h-full overflow-hidden p-6 transition-all duration-500 hover:border-lavender-400/40 hover:shadow-xl hover:shadow-lavender-500/10',
              )}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-lavender-500/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="flex items-start gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lavender-500/12 text-accent ring-1 ring-lavender-500/15 transition-colors duration-500 group-hover:bg-lavender-500 group-hover:text-white">
                  <cat.icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 id={`skills-${cat.id}`} className="text-base font-semibold sm:text-[1.05rem]">
                    {cat.title}
                  </h3>
                  {cat.blurb && <p className="mt-0.5 text-sm text-muted">{cat.blurb}</p>}
                </div>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <SkillBadge key={skill} name={skill} fallbackIcon={cat.icon} className="py-1.5 text-[0.8rem] sm:text-sm" />
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
