import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { projectFilters, projects } from '../data/projects'
import type { Project } from '../data/types'
import { cn } from '../lib/utils'

type FilterId = (typeof projectFilters)[number]['id']

export function Projects() {
  const [filter, setFilter] = useState<FilterId>('all')
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])

  const counts = useMemo(() => {
    const map = {} as Record<FilterId, number>
    for (const f of projectFilters) map[f.id] = f.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f.id as never)).length
    return map
  }, [])

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter as Exclude<FilterId, 'all'>))),
    [filter],
  )
  const activeLabel = projectFilters.find((f) => f.id === filter)?.label ?? ''

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title={
        <>
          Featured <span className="text-gradient">projects</span>
        </>
      }
      description="Academic and personal projects spanning web development, cybersecurity, GIS and digital solutions for real-world challenges."
    >
      <Reveal>
        <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <LayoutGroup id="project-filters">
            {projectFilters.map((f) => {
              const isActive = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'relative shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300',
                    isActive ? 'border-transparent text-white' : 'border-line text-fg/75 hover:border-lavender-400/50 hover:text-accent',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-brand-gradient shadow-md shadow-lavender-500/25"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {f.label}
                    <span className={cn('ml-1.5 text-xs', isActive ? 'text-white/80' : 'text-muted')}>{counts[f.id]}</span>
                  </span>
                </button>
              )
            })}
          </LayoutGroup>
        </div>
      </Reveal>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'} in {activeLabel}
      </p>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="glass rounded-3xl px-6 py-12 text-center text-muted">
          Projects in this category are coming soon.{' '}
          <button type="button" onClick={() => setFilter('all')} className="font-medium text-accent underline-offset-4 hover:underline">
            View all projects
          </button>
        </p>
      )}

      <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  )
}
