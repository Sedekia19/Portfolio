import { personal } from '../data/personal'
import { cn } from '../lib/utils'

interface LogoProps {
  className?: string
  showName?: boolean
}

/** "RS" monogram with optional first name. Purely visual — wrap it in a link for navigation. */
export function Logo({ className, showName = true }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className="relative grid size-9 place-items-center rounded-xl bg-brand-gradient font-display text-[0.8rem] font-bold tracking-wide text-white shadow-md shadow-lavender-500/30"
      >
        {personal.initials}
        <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-pink-400 ring-2 ring-bg" />
      </span>
      {showName && (
        <span className="font-display text-[1.05rem] font-semibold tracking-tight text-fg">
          {personal.firstName}
          <span className="text-lavender-500">.</span>
        </span>
      )}
    </span>
  )
}
