import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin, Send } from 'lucide-react'
import { Container } from '../components/Container'
import { NetworkMesh } from '../components/NetworkMesh'
import { ProfilePortrait } from '../components/ProfilePortrait'
import { RotatingTitle } from '../components/RotatingTitle'
import { SocialLinks } from '../components/SocialLinks'
import { personal } from '../data/personal'
import { buttonClass } from '../lib/styles'

const ease = [0.22, 1, 0.36, 1] as const
const item = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

export function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 lg:pt-32">
      <NetworkMesh className="absolute top-24 -right-24 hidden w-[44rem] text-lavender-500 opacity-60 lg:block dark:opacity-40" />
      <NetworkMesh className="absolute -bottom-10 -left-40 w-[32rem] rotate-180 text-lavender-500 opacity-40 dark:opacity-25" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div className="min-w-0">
            {personal.availability && (
              <motion.p {...item(0)} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-fg/80 sm:text-sm">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {personal.availability}
              </motion.p>
            )}

            <motion.p {...item(0.08)} className="mt-7 font-display text-lg font-medium text-muted sm:text-xl">
              {personal.greeting}
            </motion.p>
            <motion.h1 {...item(0.16)} className="mt-1 text-[2.75rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              {personal.firstName} <span className="text-gradient">{personal.lastName}</span>
            </motion.h1>

            <motion.div {...item(0.26)} className="mt-6">
              <RotatingTitle titles={personal.rotatingTitles} />
            </motion.div>

            <motion.p {...item(0.34)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {personal.intro}
            </motion.p>

            <motion.div {...item(0.42)} className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={buttonClass('primary', 'lg')}>
                View My Projects
                <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
              </a>
              <a href={personal.cv.href} download={personal.cv.fileName} className={buttonClass('secondary', 'lg')}>
                <Download className="size-4" aria-hidden="true" />
                Download CV
                <span className="sr-only">(PDF)</span>
              </a>
              <a href="#contact" className={buttonClass('ghost', 'lg')}>
                <Send className="size-4" aria-hidden="true" />
                Contact Me
              </a>
            </motion.div>

            <motion.div {...item(0.5)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <SocialLinks />
              <p className="flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-4 text-lavender-500" aria-hidden="true" />
                {personal.locationShort}
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.2 }}
            className="px-6 sm:px-10"
          >
            <ProfilePortrait />
          </motion.div>
        </div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-muted uppercase transition-colors hover:text-accent md:flex"
      >
        Scroll
        <span className="relative h-9 w-5 rounded-full border border-current">
          <span className="absolute top-1.5 left-1/2 h-2 w-0.5 -translate-x-1/2 animate-bounce rounded-full bg-current" />
        </span>
      </a>
    </section>
  )
}
