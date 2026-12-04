import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { ContactForm } from '../components/ContactForm'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { contact, personal } from '../data/personal'
import { cn } from '../lib/utils'

interface ContactItem {
  label: string
  value: string
  href?: string
  external?: boolean
  /** Show a "copy" button next to the item (used for the email address). */
  copyable?: boolean
  icon: ReactNode
}

const items: ContactItem[] = [
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}`, copyable: true, icon: <Mail className="size-5" aria-hidden="true" /> },
  { label: 'Phone', value: personal.phone, href: `tel:${personal.phoneHref}`, icon: <Phone className="size-5" aria-hidden="true" /> },
  {
    label: 'Location',
    value: personal.location,
    href: personal.locationUrl || undefined,
    external: true,
    icon: <MapPin className="size-5" aria-hidden="true" />,
  },
  { label: 'GitHub', value: `@${personal.socials.githubHandle}`, href: personal.socials.github, external: true, icon: <GitHubIcon size={20} /> },
  { label: 'LinkedIn', value: personal.socials.linkedinHandle, href: personal.socials.linkedin, external: true, icon: <LinkedInIcon size={19} /> },
]

/** Copies the value to the clipboard. Many desktop visitors have no mail app set up, so mailto: links alone often do nothing. */
function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      // Clipboard unavailable (e.g. an insecure context): the mailto link still works.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
      title={copied ? 'Copied!' : `Copy ${label.toLowerCase()}`}
      className={cn(
        'absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-xl transition-colors duration-200',
        copied ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400' : 'text-muted hover:bg-lavender-500/10 hover:text-accent',
      )}
    >
      {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied to clipboard` : ''}
      </span>
    </button>
  )
}

export function Contact() {
  return (
    <Section id="contact" index="07" eyebrow="Contact" title={<span className="text-gradient">{contact.heading}</span>} description={contact.intro}>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <Reveal>
          <ul className="grid gap-3">
            {items.map((item) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lavender-500/12 text-accent transition-colors duration-300 group-hover:bg-lavender-500 group-hover:text-white">
                    {item.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium tracking-wider text-muted uppercase">{item.label}</span>
                    <span className="block truncate font-medium">{item.value}</span>
                  </span>
                  {item.href && !item.copyable && (
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  )}
                </>
              )
              const cls = cn(
                'glass group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300',
                item.href && 'hover:-translate-y-0.5 hover:border-lavender-400/50 hover:shadow-lg hover:shadow-lavender-500/10',
                item.copyable && 'pr-14',
              )
              return (
                <li key={item.label} className="relative">
                  {item.href ? (
                    <a
                      href={item.href}
                      className={cls}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      aria-label={`${item.label}: ${item.value}${item.external ? ' (opens in a new tab)' : ''}`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                  {item.copyable && <CopyButton value={item.value} label={item.label} />}
                </li>
              )
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
