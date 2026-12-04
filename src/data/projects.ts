import type { Project, ProjectCategory } from './types'

/**
 * Featured projects, taken from the public repositories on
 * https://github.com/Sedekia19 (each project's README is the source).
 *
 * HOW TO EDIT
 * - Screenshots: put an image in /public/images/projects/ and update `image`.
 *   The .webp covers are screenshots of the running apps.
 * - `githubUrl` / `demoUrl`: paste the real links. Empty strings ('') show a
 *   "coming soon" state instead of a broken button.
 * - `technologies`: list only the tools you actually used. Empty lists are hidden.
 * - `features`: describe what the project genuinely does or covers.
 * - The category filter bar appears automatically once there are 4 or more
 *   projects, and only lists categories that have at least one project.
 */
export const projectFilters: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Development' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'gis', label: 'GIS' },
  { id: 'other', label: 'Other Projects' },
]

export const categoryLabels: Record<ProjectCategory, string> = {
  web: 'Web Development',
  cybersecurity: 'Cybersecurity',
  gis: 'GIS',
  other: 'Other',
}

export const projects: Project[] = [
  {
    id: 'safari-os',
    title: 'SAFARI OS',
    summary:
      'A tourism coordination platform that keeps a traveller’s journey working, even when a local provider cancels at the last minute.',
    description:
      'SAFARI OS coordinates travellers, local tourism providers and operations staff around one shared journey. Its signature workflow, “Self-Healing Tourism”, reacts to a provider cancellation: it finds the parts of the itinerary that depend on that booking, evaluates feasible alternatives, asks the traveller to approve a replacement and waits for the new provider to confirm. Small businesses can take part from a basic phone by SMS or USSD, replying in English or Kiswahili. Built as a working hackathon MVP with a clearly labelled, fictional Tanzania dataset.',
    problem:
      'Tourism coordination is scattered across booking apps, phone calls and messages. A single cancellation can disrupt transport, meals and later activities, while small providers using basic phones are left out of digital systems.',
    features: [
      'Self-healing recovery when a provider cancels',
      'Itinerary planning within the traveller’s time and budget',
      'SMS and USSD booking replies for basic phones, in English or Kiswahili',
      'Traveller, Partner and Command views that share one backend',
      'Journey map, booking states and recovery history',
      'Tested with 50 backend, 33 frontend and 7 browser tests',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Africa’s Talking'],
    categories: ['web'],
    image: '/images/projects/safari-os.webp',
    imageAlt: 'SAFARI OS Explore screen: a Zanzibar beach banner reading “Africa awaits. Let SAFARI handle the journey.” above a trip-planning box',
    githubUrl: 'https://github.com/Sedekia19/Safari-OS',
    demoUrl: '',
    status: 'Hackathon MVP',
  },
  {
    id: 'imageguard',
    title: 'ImageGuard: Image Integrity Lab',
    summary:
      'A digital image security and forensics lab that fingerprints original images, simulates tampering attacks and proves whether a file has been changed.',
    description:
      'ImageGuard is a local security laboratory with a React dashboard and a FastAPI backend. Originals are registered with a SHA-256 fingerprint and an Ed25519-signed reference. An attack lab then simulates tampering on separate working copies, and the verification centre checks any file against its signed reference, compares decoded pixels and metadata, and shows a pixel difference map. Every result is saved as evidence with downloadable reports and an audit log. Built as a teaching lab for attacker and defender exercises.',
    problem:
      'It is hard to prove whether a digital image is the untouched original or has been altered, whether by editing pixels, changing metadata or simply re-saving the file.',
    features: [
      'SHA-256 fingerprints and Ed25519-signed references for every original',
      'Attack lab: pixel edits, metadata changes, recompression, header corruption and format conversion',
      'Verification with pixel difference maps and clear results: authentic, tampered or invalid',
      'Downloadable JSON evidence reports and audit logs',
      'Attacker, defender and administrator roles with hashed passwords and secure sessions',
    ],
    technologies: ['React', 'Vite', 'Python', 'FastAPI', 'SQLite', 'Pillow', 'Ed25519 signatures', 'SHA-256'],
    categories: ['cybersecurity', 'web'],
    image: '/images/projects/imageguard.webp',
    imageAlt: 'ImageGuard security overview dashboard showing registered images, simulated attacks, authentic and tampered counts, and a verification activity chart',
    githubUrl: 'https://github.com/Sedekia19/Image-integrity-system',
    demoUrl: '',
    status: 'Security lab',
  },
]
