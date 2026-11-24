import type { LucideIcon } from 'lucide-react'

/* Shared types for all editable data files in `src/data`. */

export interface FocusArea {
  title: string
  description: string
  icon: LucideIcon
}

export interface QuickFact {
  label: string
  value: string
}

export interface SkillCategory {
  id: string
  title: string
  icon: LucideIcon
  /** Short line shown under the category title. Optional. */
  blurb?: string
  /** Plain skill names. Icons are matched automatically in `src/lib/skillIcons.tsx`. */
  skills: string[]
  /** Layout hint for the bento grid: `wide` spans two columns, `full` spans the whole row. */
  size?: 'normal' | 'wide' | 'full'
}

export type ProjectCategory = 'web' | 'cybersecurity' | 'gis' | 'other'

export interface Project {
  /** Unique, URL-friendly identifier. */
  id: string
  title: string
  /** One or two sentences shown on the card. */
  summary: string
  /** Longer description shown in the details modal. */
  description: string
  /** The problem the project addresses. */
  problem: string
  /** Key features / scope. Only list what is genuinely part of the project. */
  features: string[]
  /** Technologies used. Leave empty until confirmed — empty lists are hidden. */
  technologies: string[]
  categories: ProjectCategory[]
  /** Path to the cover image inside /public (e.g. `/images/projects/my-project.jpg`). */
  image: string
  imageAlt: string
  /** GitHub repository URL. Leave empty ('') if not available yet. */
  githubUrl: string
  /** Live demo URL. Leave empty ('') if not available yet. */
  demoUrl: string
  /** Optional label, e.g. 'Academic project', 'In progress'. Hidden when empty. */
  status?: string
}

export interface ExperienceItem {
  organisation: string
  role: string
  location: string
  /** e.g. 'Jun 2025 – Aug 2025'. Hidden when empty. */
  period: string
  /** e.g. 'Field training', 'Internship'. Hidden when empty. */
  type?: string
  /** Optional short paragraph. Hidden when empty. */
  summary?: string
  /** Areas covered during the role / training. */
  focusAreas: string[]
  /** Specific activities or achievements — add only real ones. Hidden when empty. */
  activities?: string[]
  /** Optional link to the organisation's website. */
  url?: string
}

export interface EducationItem {
  institution: string
  shortName?: string
  degree: string
  field: string
  startYear: string
  endYear: string
  /** e.g. 'Expected', 'Completed'. */
  endLabel?: string
  location?: string
  areasOfInterest: string[]
  /** Optional notable coursework — hidden when empty. */
  coursework?: string[]
  url?: string
}

export type CertificationCategory =
  | 'Professional certification'
  | 'Huawei ICT Academy training'
  | 'ICT competition'
  | 'Workshop'
  | 'Hackathon'
  | 'Technical achievement'

export interface Certification {
  title: string
  issuer: string
  /** e.g. 'March 2025'. */
  issueDate: string
  category: CertificationCategory
  /** Path inside /public, e.g. `/images/certificates/huawei-hcia.jpg`. Optional. */
  image?: string
  /** Public verification link. Optional. */
  credentialUrl?: string
  /** Short optional description. */
  description?: string
  /**
   * Set to `true` only once the entry contains real information.
   * Unpublished (or incomplete) entries are never shown on the website.
   */
  published: boolean
}

export interface NavLink {
  id: string
  label: string
}
