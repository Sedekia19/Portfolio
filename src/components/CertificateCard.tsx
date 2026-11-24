import { Award, CalendarDays, ExternalLink, Eye } from 'lucide-react'
import type { Certification } from '../data/types'
import { buttonClass, cardClass } from '../lib/styles'
import { cn } from '../lib/utils'

interface CertificateCardProps {
  cert: Certification
  onView: (cert: Certification) => void
}

export function CertificateCard({ cert, onView }: CertificateCardProps) {
  return (
    <article className={cn(cardClass, 'group flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-lavender-500/10')}>
      <div className="relative aspect-[4/3] overflow-hidden bg-linear-to-br from-lavender-100 to-lavender-200 dark:from-navy-800 dark:to-lavender-700/30">
        {cert.image ? (
          <img
            src={cert.image}
            alt={`${cert.title} certificate`}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="grid size-full place-items-center">
            <Award className="size-14 text-lavender-500/70" aria-hidden="true" />
          </div>
        )}
        <span className="absolute top-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[0.7rem] font-semibold text-navy-900 backdrop-blur">
          {cert.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base leading-snug font-semibold">{cert.title}</h3>
        <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {cert.issueDate}
        </p>
        {cert.description && <p className="mt-3 text-sm leading-relaxed text-fg/80">{cert.description}</p>}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {cert.image && (
            <button type="button" onClick={() => onView(cert)} className={buttonClass('primary', 'sm')} aria-label={`View certificate: ${cert.title}`}>
              <Eye className="size-4" aria-hidden="true" />
              View Certificate
            </button>
          )}
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('secondary', 'sm')}
              aria-label={`Verify credential for ${cert.title} (opens in a new tab)`}
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Credential
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
