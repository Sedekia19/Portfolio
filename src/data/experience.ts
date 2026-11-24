import type { ExperienceItem } from './types'

/**
 * Work experience & training (newest first).
 *
 * Fill in `period` (e.g. 'Jun 2025 – Aug 2025') and add real `activities`
 * when available. Empty fields are hidden automatically.
 */
export const experience: ExperienceItem[] = [
  {
    organisation: 'Huawei DIT ICT Academy',
    role: 'Networking Field Trainee',
    location: 'Dar es Salaam, Tanzania',
    period: '', // TODO: e.g. 'Jun 2025 – Aug 2025'
    type: 'Field training',
    summary: 'Practical networking training at the Huawei ICT Academy hosted by Dar es Salaam Institute of Technology.',
    focusAreas: [
      'Computer networking fundamentals',
      'Network configuration and troubleshooting',
      'IP addressing and connectivity',
      'Practical networking exercises',
      'Professional and technical skills development',
    ],
    activities: [
      // TODO: add specific activities or achievements, e.g.
      // 'Configured VLANs on Huawei switches in a lab environment',
    ],
  },
]
