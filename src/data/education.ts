import type { EducationItem } from './types'

/** Education history (newest first). Empty optional fields are hidden. */
export const education: EducationItem[] = [
  {
    institution: 'Dar es Salaam Institute of Technology',
    shortName: 'DIT',
    degree: "Bachelor's Degree",
    field: 'Computer Engineering',
    startYear: '2024',
    endYear: '2028',
    endLabel: 'Expected',
    location: 'Dar es Salaam, Tanzania',
    areasOfInterest: [
      'Software Engineering',
      'Computer Networking',
      'Cybersecurity',
      'Database Management',
      'Information Technology',
    ],
    coursework: [
      // TODO (optional): add notable modules, e.g. 'Data Structures & Algorithms'
    ],
    url: 'https://www.dit.ac.tz',
  },
]
