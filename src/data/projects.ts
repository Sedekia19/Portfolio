import type { Project, ProjectCategory } from './types'

/**
 * Featured projects.
 *
 * HOW TO EDIT
 * - Screenshots: put an image in /public/images/projects/ and update `image`.
 *   The current .svg files are designed placeholders.
 * - `githubUrl` / `demoUrl`: paste the real links. Empty strings ('') show a
 *   "coming soon" state instead of a broken button.
 * - `technologies`: list only the tools you actually used. Empty lists are hidden.
 * - `features`: describe what the project genuinely does or covers.
 *
 * Everything below is based only on the information provided — fill in the
 * placeholders (marked TODO) with real details.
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
    id: 'medicare-hub',
    title: 'Medicare Hub',
    summary:
      'A healthcare-related digital solution intended to improve access to healthcare services and information through technology.',
    description:
      'Medicare Hub is a healthcare-related digital solution intended to improve access to healthcare services and information through technology.',
    problem: 'Limited and fragmented access to healthcare services and reliable health information.',
    features: ['Improved access to healthcare services', 'Access to healthcare information'],
    technologies: [], // TODO: add the technologies used, e.g. ['React.js', 'Node.js', 'PostgreSQL']
    categories: ['other'], // TODO: add 'web' if this is a web application
    image: '/images/projects/medicare-hub.svg',
    imageAlt: 'Medicare Hub project cover',
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
  {
    id: 'safe-savannah',
    title: 'Safe Savannah',
    summary: 'A technology project focused on wildlife conservation and environmental protection.',
    description:
      'Safe Savannah is a technology project focused on supporting wildlife conservation and environmental protection.',
    problem: 'Threats to wildlife and the natural environment that require better protection and awareness.',
    features: ['Wildlife conservation support', 'Environmental protection'],
    technologies: [], // TODO
    categories: ['other'],
    image: '/images/projects/safe-savannah.svg',
    imageAlt: 'Safe Savannah project cover',
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
  {
    id: 'tourism-management-system',
    title: 'Tourism Management System',
    summary: 'A web-based system designed to support tourism-related services and management activities.',
    description:
      'The Tourism Management System is a web-based system designed to support tourism-related services and management activities.',
    problem: 'Tourism services and management activities that are difficult to organise without a central digital system.',
    features: ['Web-based access', 'Support for tourism-related services', 'Tourism management activities'],
    technologies: [], // TODO
    categories: ['web'],
    image: '/images/projects/tourism-management-system.svg',
    imageAlt: 'Tourism Management System project cover',
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
  {
    id: 'secure-file-encryption',
    title: 'Secure File Encryption System',
    summary:
      'A Python-based cybersecurity project demonstrating symmetric and asymmetric encryption to protect files and facilitate secure file transfer.',
    description:
      'A Python-based cybersecurity project that demonstrates how symmetric and asymmetric encryption can be used to protect files and facilitate secure file transfer.',
    problem: 'Sensitive files are exposed to unauthorised access when stored or transferred without protection.',
    features: ['Symmetric encryption of files', 'Asymmetric encryption', 'Secure file transfer'],
    technologies: ['Python'],
    categories: ['cybersecurity'],
    image: '/images/projects/secure-file-encryption.svg',
    imageAlt: 'Secure File Encryption System project cover',
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
  {
    id: 'construction-logistics',
    title: 'Building Construction & Logistics Management System',
    summary:
      'A digital management solution designed to improve construction project tracking, material delivery coordination, inventory management and logistics operations.',
    description:
      'A digital management solution designed to improve construction project tracking, material delivery coordination, inventory management and logistics operations.',
    problem: 'Construction projects that struggle with tracking progress, coordinating material deliveries and managing inventory.',
    features: ['Construction project tracking', 'Material delivery coordination', 'Inventory management', 'Logistics operations'],
    technologies: [], // TODO
    categories: ['other'],
    image: '/images/projects/construction-logistics.svg',
    imageAlt: 'Building Construction and Logistics Management System project cover',
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
  {
    id: 'gis-base-station-analysis',
    title: 'GIS-Based Mobile Base Station Analysis',
    summary:
      'A GIS project assessing existing mobile base station distribution and identifying suitable locations for new base stations.',
    description:
      'A GIS project focused on assessing the existing distribution of mobile base stations and identifying suitable locations for new base stations using population distribution, settlement patterns and terrain analysis.',
    problem: 'Choosing locations for new mobile base stations that serve populations effectively given terrain and settlement patterns.',
    features: [
      'Assessment of existing base station distribution',
      'Population distribution analysis',
      'Settlement pattern analysis',
      'Terrain analysis',
      'Identification of suitable new sites',
    ],
    technologies: [], // TODO: e.g. ['QGIS'] if used
    categories: ['gis'],
    image: '/images/projects/gis-base-station-analysis.svg',
    imageAlt: 'GIS-Based Mobile Base Station Analysis project cover',
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
]
