import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { About } from '../sections/About'
import { Certifications } from '../sections/Certifications'
import { Contact } from '../sections/Contact'
import { Education } from '../sections/Education'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Skills } from '../sections/Skills'

export default function Home() {
  const { hash } = useLocation()

  // When arriving with a hash (e.g. from /404 → /#contact), scroll to that section once it exists.
  useEffect(() => {
    document.title = 'Rebeca Sedekia — Computer Engineering Student & Aspiring Software Engineer'
    if (!hash) return
    let id: string
    try {
      id = decodeURIComponent(hash.slice(1))
    } catch {
      // A malformed fragment has no section to scroll to.
      return
    }
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 60)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
    </>
  )
}
