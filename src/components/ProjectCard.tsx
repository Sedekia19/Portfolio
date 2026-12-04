import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock } from 'lucide-react'
import { categoryLabels } from '../data/projects'
import type { Project } from '../data/types'
import { buttonClass, cardClass } from '../lib/styles'
import { cn } from '../lib/utils'
import { ProjectLinks } from './ProjectLinks'
import { SkillBadge } from './SkillBadge'

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

const MAX_FEATURES = 3

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const extraFeatures = project.features.length - MAX_FEATURES
  const hasLinks = Boolean(project.githubUrl || project.demoUrl)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        cardClass,
        'group flex flex-col overflow-hidden transition-[box-shadow,border-color,transform] duration-500 hover:-translate-y-1 hover:border-lavender-400/40 hover:shadow-2xl hover:shadow-lavender-500/15',
      )}
      aria-labelledby={`project-${project.id}-title`}
    >
      {/* The cover is a mouse shortcut to the details dialog; keyboard and screen-reader users get the "View details" button. */}
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div onClick={() => onOpen(project)} className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-lavender-100 dark:bg-navy-800">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          width={1200}
          height={750}
          className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
        />
        <ul className="absolute top-3 left-3 flex flex-wrap gap-1.5" aria-label="Categories">
          {project.categories.map((c) => (
            <li key={c} className="rounded-full bg-white/85 px-2.5 py-1 text-[0.7rem] font-semibold text-navy-900 shadow-sm backdrop-blur">
              {categoryLabels[c]}
            </li>
          ))}
        </ul>
        {project.status && (
          <span className="absolute top-3 right-3 rounded-full bg-navy-900/75 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur">
            {project.status}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 id={`project-${project.id}-title`} className="text-lg leading-snug font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

        {project.features.length > 0 && (
          <dl className="mt-4 text-sm">
            <div>
              <dt className="text-[0.7rem] font-semibold tracking-wider text-accent uppercase">Key features</dt>
              <dd>
                <ul className="mt-1.5 space-y-1">
                  {project.features.slice(0, MAX_FEATURES).map((f) => (
                    <li key={f} className="flex gap-2 text-fg/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-lavender-500" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {extraFeatures > 0 && <li className="pl-6 text-xs text-muted">+{extraFeatures} more in details</li>}
                </ul>
              </dd>
            </div>
          </dl>
        )}

        {project.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((t) => (
              <SkillBadge key={t} name={t} />
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className={buttonClass('secondary', 'sm')}
            aria-label={`View details for ${project.title}`}
          >
            View details
            <ArrowUpRight className="size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
          </button>
          {hasLinks ? (
            <div className="flex gap-2">
              <ProjectLinks project={project} hideMissing />
            </div>
          ) : (
            <p className="inline-flex items-center gap-1.5 text-xs text-muted">
              <Clock className="size-3.5" aria-hidden="true" />
              Code &amp; demo coming soon
            </p>
          )}
        </div>
      </div>
    </motion.article>
  )
}
