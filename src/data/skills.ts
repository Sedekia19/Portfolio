import {
  Braces,
  Database,
  HeartHandshake,
  LayoutTemplate,
  Map,
  Megaphone,
  Network,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import type { SkillCategory } from './types'

/**
 * Technical & soft skills.
 *
 * - Add or remove skills by editing the `skills` arrays (plain text).
 * - Icons are matched automatically by name in `src/lib/skillIcons.tsx`;
 *   unknown skills fall back to the category icon.
 * - `size` controls the bento layout: 'wide' spans two columns, 'full' spans the row.
 * - No proficiency percentages are shown on purpose.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: Braces,
    skills: ['Python', 'Java', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: LayoutTemplate,
    skills: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: Server,
    skills: ['Node.js', 'Express.js'],
  },
  {
    id: 'database',
    title: 'Database Management',
    icon: Database,
    skills: ['PostgreSQL', 'Microsoft Access'],
  },
  {
    id: 'networking',
    title: 'Computer Networking',
    icon: Network,
    blurb: 'Strengthened through practical training at Huawei DIT ICT Academy.',
    skills: ['TCP/IP', 'IP Addressing', 'Network Configuration', 'Network Troubleshooting'],
    size: 'wide',
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    icon: ShieldCheck,
    blurb: 'Protecting data at rest and in transit.',
    skills: ['Symmetric Encryption', 'Asymmetric Encryption', 'Secure File Transfer', 'Basic Linux Security'],
    size: 'wide',
  },
  {
    id: 'gis',
    title: 'GIS & Spatial Analysis',
    icon: Map,
    skills: ['QGIS', 'Spatial Data Analysis', 'Digital Elevation Models'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'IntelliJ IDEA', 'VirtualBox', 'Kali Linux', 'Ubuntu'],
    size: 'full',
  },
  {
    id: 'digital',
    title: 'Digital & Social Media',
    icon: Megaphone,
    blurb: 'Creating and managing content that connects with people online.',
    skills: ['Social Media Management', 'Digital Content Creation', 'Content Planning', 'Online Community Engagement'],
    size: 'wide',
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    icon: HeartHandshake,
    skills: ['Communication', 'Teamwork', 'Problem-solving', 'Creativity', 'Adaptability', 'Time Management'],
  },
]
