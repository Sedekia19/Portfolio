import type { Certification } from './types'

/**
 * Certifications & achievements.
 *
 * Entries are only shown on the website when `published: true` AND the
 * title, issuer and issue date are filled in. Duplicate a template below,
 * fill in the real details, then set `published: true`.
 *
 * Certificate images go in /public/images/certificates/ (JPG/PNG/WebP).
 */
export const certifications: Certification[] = [
  {
    title: '', // e.g. 'HCIA-Datacom'
    issuer: '', // e.g. 'Huawei'
    issueDate: '', // e.g. 'March 2026'
    category: 'Professional certification',
    image: '', // e.g. '/images/certificates/hcia-datacom.jpg'
    credentialUrl: '',
    published: false,
  },
  {
    title: '',
    issuer: 'Huawei DIT ICT Academy',
    issueDate: '',
    category: 'Huawei ICT Academy training',
    image: '',
    credentialUrl: '',
    published: false,
  },
  {
    title: '',
    issuer: '',
    issueDate: '',
    category: 'ICT competition',
    published: false,
  },
  {
    title: '',
    issuer: '',
    issueDate: '',
    category: 'Workshop',
    published: false,
  },
  {
    title: '',
    issuer: '',
    issueDate: '',
    category: 'Hackathon',
    published: false,
  },
  {
    title: '',
    issuer: '',
    issueDate: '',
    category: 'Technical achievement',
    published: false,
  },
]

/** Only complete, published entries reach the website. */
export const publishedCertifications = certifications.filter(
  (c) => c.published && c.title.trim() && c.issuer.trim() && c.issueDate.trim(),
)
