import { AnimatePresence } from 'framer-motion'
import { Award, BadgeCheck, Code2, Lightbulb, Presentation, Trophy } from 'lucide-react'
import { useCallback, useState } from 'react'
import { CertificateCard } from '../components/CertificateCard'
import { Modal } from '../components/Modal'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { publishedCertifications } from '../data/certifications'
import type { Certification } from '../data/types'
import { buttonClass, cardClass } from '../lib/styles'
import { cn } from '../lib/utils'

const upcoming = [
  { label: 'Professional certifications', icon: BadgeCheck },
  { label: 'Huawei ICT Academy training', icon: Award },
  { label: 'ICT competitions', icon: Trophy },
  { label: 'Workshops', icon: Presentation },
  { label: 'Hackathons', icon: Code2 },
  { label: 'Technical achievements', icon: Lightbulb },
]

export function Certifications() {
  const [viewing, setViewing] = useState<Certification | null>(null)
  const close = useCallback(() => setViewing(null), [])
  const hasItems = publishedCertifications.length > 0

  return (
    <Section
      id="certifications"
      index="06"
      eyebrow="Certifications"
      title={
        <>
          Certifications &amp; <span className="text-gradient">achievements</span>
        </>
      }
      description={hasItems ? 'Credentials, training and recognition along my journey.' : undefined}
    >
      {hasItems ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {publishedCertifications.map((cert, i) => (
            <Reveal key={`${cert.title}-${cert.issueDate}`} delay={(i % 3) * 0.06} className="h-full">
              <CertificateCard cert={cert} onView={setViewing} />
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div className={cn(cardClass, 'relative overflow-hidden p-6 sm:p-10')}>
            <span aria-hidden="true" className="absolute -top-24 -left-24 size-72 rounded-full bg-lavender-500/10 blur-3xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-lavender-500/25">
                  <Award className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold sm:text-2xl">Credentials in progress</h3>
                <p className="mt-3 leading-relaxed text-muted">
                  Verified certificates and achievements will appear here as they are earned. In the meantime, feel free to ask about my training
                  at Huawei DIT ICT Academy.
                </p>
                <a href="#contact" className={buttonClass('secondary', 'md', 'mt-6')}>
                  Get in touch
                </a>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Categories that will be listed">
                {upcoming.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-lavender-500/30 bg-lavender-500/[0.04] p-4 text-sm font-medium"
                  >
                    <Icon className="size-5 text-lavender-500" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      )}

      <AnimatePresence>
        {viewing?.image && (
          <Modal title={viewing.title} onClose={close} className="max-w-4xl">
            <img src={viewing.image} alt={`${viewing.title} certificate issued by ${viewing.issuer}`} className="w-full" />
          </Modal>
        )}
      </AnimatePresence>
    </Section>
  )
}
