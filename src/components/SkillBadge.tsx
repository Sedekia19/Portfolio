import type { LucideIcon } from 'lucide-react'
import { getSkillIcon } from '../lib/skillIcons'
import { chipClass } from '../lib/styles'
import { cn } from '../lib/utils'
import { PathIcon } from './BrandIcons'

interface SkillBadgeProps {
  name: string
  fallbackIcon?: LucideIcon
  className?: string
}

/** A skill / technology pill with an automatically matched icon. */
export function SkillBadge({ name, fallbackIcon, className }: SkillBadgeProps) {
  const match = getSkillIcon(name)
  let icon = null
  if (match?.kind === 'brand') icon = <PathIcon path={match.path} size={14} className="shrink-0 text-accent" />
  else {
    const Icon = match?.kind === 'lucide' ? match.icon : fallbackIcon
    if (Icon) icon = <Icon className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
  }

  return (
    <li
      className={cn(
        chipClass,
        'transition-colors duration-300 hover:border-lavender-400/50 hover:bg-lavender-500/15',
        className,
      )}
    >
      {icon}
      <span>{name}</span>
    </li>
  )
}
