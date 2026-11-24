import { Mail } from 'lucide-react'
import { personal } from '../data/personal'
import { cn } from '../lib/utils'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

interface SocialLinksProps {
  className?: string
  size?: 'sm' | 'md'
}

/** GitHub, LinkedIn and email icon links. */
export function SocialLinks({ className, size = 'md' }: SocialLinksProps) {
  const links = [
    { href: personal.socials.github, label: 'GitHub profile (opens in a new tab)', icon: <GitHubIcon size={18} />, external: true },
    { href: personal.socials.linkedin, label: 'LinkedIn profile (opens in a new tab)', icon: <LinkedInIcon size={17} />, external: true },
    { href: `mailto:${personal.email}`, label: `Email ${personal.email}`, icon: <Mail className="size-[18px]" aria-hidden="true" />, external: false },
  ]

  return (
    <ul className={cn('flex items-center gap-2.5', className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            aria-label={link.label}
            title={link.label.replace(' (opens in a new tab)', '')}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={cn(
              'glass grid place-items-center rounded-full text-fg/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-lavender-400/60 hover:text-accent hover:shadow-lg hover:shadow-lavender-500/15',
              size === 'sm' ? 'size-9' : 'size-11',
            )}
          >
            {link.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}
