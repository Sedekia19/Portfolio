import { Check, Layers, Target, Wrench } from 'lucide-react'
import { categoryLabels } from '../data/projects'
import type { Project } from '../data/types'
import { Modal } from './Modal'
import { ProjectLinks } from './ProjectLinks'
import { SkillBadge } from './SkillBadge'

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Modal title={project.title} onClose={onClose} hideTitle>
      <div className="relative aspect-[16/8] w-full overflow-hidden bg-lavender-100 dark:bg-navy-800">
        <img src={project.image} alt={project.imageAlt} width={1200} height={750} className="size-full object-cover" />
      </div>

      <div className="space-y-8 p-5 sm:p-8">
        <header>
          <ul className="flex flex-wrap gap-1.5" aria-label="Categories">
            {project.categories.map((c) => (
              <li key={c} className="rounded-full bg-lavender-500/12 px-2.5 py-1 text-xs font-semibold text-accent">
                {categoryLabels[c]}
              </li>
            ))}
            {project.status && (
              <li className="rounded-full bg-navy-900/8 px-2.5 py-1 text-xs font-semibold text-fg/80 dark:bg-white/10">{project.status}</li>
            )}
          </ul>
          <p className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl" aria-hidden="true">
            {project.title}
          </p>
          <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          <section aria-labelledby="modal-problem" className="rounded-2xl border border-line bg-lavender-500/[0.05] p-5">
            <h3 id="modal-problem" className="flex items-center gap-2 text-sm font-semibold">
              <Target className="size-4 text-lavender-500" aria-hidden="true" />
              Problem addressed
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fg/85">{project.problem}</p>
          </section>

          {project.features.length > 0 && (
            <section aria-labelledby="modal-features" className="rounded-2xl border border-line p-5">
              <h3 id="modal-features" className="flex items-center gap-2 text-sm font-semibold">
                <Layers className="size-4 text-lavender-500" aria-hidden="true" />
                Key features
              </h3>
              <ul className="mt-2 space-y-1.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-fg/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-lavender-500" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {project.technologies.length > 0 && (
          <section aria-labelledby="modal-tech">
            <h3 id="modal-tech" className="flex items-center gap-2 text-sm font-semibold">
              <Wrench className="size-4 text-lavender-500" aria-hidden="true" />
              Technologies used
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <SkillBadge key={t} name={t} />
              ))}
            </ul>
          </section>
        )}

        <div className="flex flex-wrap gap-2.5 border-t border-line pt-6">
          <ProjectLinks project={project} size="md" />
        </div>
      </div>
    </Modal>
  )
}
