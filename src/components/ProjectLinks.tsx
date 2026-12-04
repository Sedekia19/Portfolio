import { ExternalLink } from 'lucide-react'
import type { Project } from '../data/types'
import { buttonClass, type ButtonSize } from '../lib/styles'
import { cn } from '../lib/utils'
import { GitHubIcon } from './BrandIcons'

interface ProjectLinksProps {
  project: Project
  size?: ButtonSize
  /** Compact mode: full-width buttons without the "Soon" pill. */
  compact?: boolean
  /** Render nothing for missing links instead of a "coming soon" placeholder (used on cards). */
  hideMissing?: boolean
}

/** Repository + live demo links. Missing URLs render a clear "coming soon" state instead of a broken button. */
export function ProjectLinks({ project, size = 'sm', compact = false, hideMissing = false }: ProjectLinksProps) {
  const items = [
    { href: project.githubUrl, label: 'Code', fullLabel: 'GitHub repository', icon: <GitHubIcon size={15} /> },
    { href: project.demoUrl, label: 'Live Demo', fullLabel: 'Live demo', icon: <ExternalLink className="size-[15px]" aria-hidden="true" /> },
  ]

  return (
    <>
      {items.map((item) =>
        item.href ? (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.fullLabel} for ${project.title} (opens in a new tab)`}
            className={buttonClass('secondary', size, compact ? 'w-full' : undefined)}
          >
            {item.icon}
            {item.label}
          </a>
        ) : hideMissing ? null : (
          <span
            key={item.label}
            role="note"
            aria-label={`${item.fullLabel} for ${project.title}: coming soon`}
            title="Coming soon"
            className={cn(
              buttonClass('secondary', size, compact ? 'w-full' : undefined),
              'cursor-not-allowed border-dashed text-muted hover:translate-y-0 hover:border-line hover:text-muted hover:shadow-none',
            )}
          >
            {item.icon}
            {item.label}
            {!compact && (
              <span className="rounded-full bg-lavender-500/12 px-1.5 py-px text-[0.65rem] font-semibold tracking-wide text-accent uppercase">
                Soon
              </span>
            )}
          </span>
        ),
      )}
    </>
  )
}
