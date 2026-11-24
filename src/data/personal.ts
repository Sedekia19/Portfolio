import { Code2, Lightbulb, Network, ShieldCheck } from 'lucide-react'
import type { FocusArea, QuickFact } from './types'

/**
 * Personal information.
 * Edit the values below to update the website — no component changes needed.
 */
export const personal = {
  fullName: 'Rebeca Onespho Sedekia',
  displayName: 'Rebeca Sedekia',
  firstName: 'Rebeca',
  lastName: 'Sedekia',
  initials: 'RS',

  headline: 'Computer Engineering Student | Aspiring Software Engineer | Networking Enthusiast',
  greeting: "Hello, I'm",

  /** Titles that rotate in the hero section. */
  rotatingTitles: [
    'Computer Engineering Student',
    'Aspiring Software Engineer',
    'Networking Enthusiast',
    'Technology Innovator',
  ],

  intro:
    'I am a passionate Computer Engineering student with a strong interest in software development, computer networking, cybersecurity and digital innovation. I enjoy building meaningful technology solutions that address real-world challenges.',

  /** Small badge above the greeting in the hero. Set to '' to hide it. */
  availability: 'Open to internships & collaboration',

  location: 'Upanga, Dar es Salaam, Tanzania',
  locationShort: 'Dar es Salaam, Tanzania',
  /** Link used when someone clicks the location. Set to '' to make it plain text. */
  locationUrl: 'https://www.google.com/maps/search/?api=1&query=Upanga%2C+Dar+es+Salaam%2C+Tanzania',

  email: 'rebecasedekia043@gmail.com',
  phone: '+255 688 591 303',
  /** Phone number in international format without spaces (used for tel: links). */
  phoneHref: '+255688591303',

  socials: {
    github: 'https://github.com/Sedekia19',
    githubHandle: 'Sedekia19',
    linkedin: 'https://www.linkedin.com/in/rebeca-sedekia-921721386',
    linkedinHandle: 'rebeca-sedekia',
  },

  /** Replace /public/images/profile.jpg with your own photograph (portrait, ~4:5 ratio). */
  photo: {
    src: '/images/profile.jpg',
    alt: 'Portrait of Rebeca Sedekia',
  },

  /** Replace /public/cv/Rebeca-Sedekia-CV.pdf with your latest CV (keep the same file name). */
  cv: {
    href: '/cv/Rebeca-Sedekia-CV.pdf',
    fileName: 'Rebeca-Sedekia-CV.pdf',
  },

  university: 'Dar es Salaam Institute of Technology (DIT)',
  degree: 'Computer Engineering',
  academicPeriod: '2024–2028',
} as const

export const about = {
  paragraphs: [
    'I am a Computer Engineering student at Dar es Salaam Institute of Technology, passionate about technology, innovation and continuous learning. My interests include software development, computer networking, cybersecurity, database management and digital technologies.',
    'Through academic projects and practical networking training at Huawei DIT ICT Academy, I am developing technical expertise, analytical thinking and problem-solving abilities.',
    'My goal is to become a highly skilled technology professional capable of designing innovative, reliable and impactful digital solutions.',
  ],

  quickFacts: [
    { label: 'Based in', value: 'Dar es Salaam, Tanzania' },
    { label: 'Studying', value: 'Computer Engineering at DIT' },
    { label: 'Training', value: 'Huawei DIT ICT Academy' },
    { label: 'Class of', value: '2028 (expected)' },
  ] satisfies QuickFact[],

  focusAreas: [
    {
      title: 'Software Development',
      description: 'Building practical applications with Python, Java and JavaScript, from the interface to the database.',
      icon: Code2,
    },
    {
      title: 'Computer Networking',
      description: 'TCP/IP, IP addressing, configuration and troubleshooting, strengthened through hands-on Huawei ICT Academy training.',
      icon: Network,
    },
    {
      title: 'Cybersecurity',
      description: 'Symmetric and asymmetric encryption, secure file transfer and Linux security fundamentals.',
      icon: ShieldCheck,
    },
    {
      title: 'Digital Innovation',
      description: 'Combining software, GIS and digital media to create solutions for real-world challenges.',
      icon: Lightbulb,
    },
  ] satisfies FocusArea[],
}

export const contact = {
  heading: "Let's Work Together",
  intro:
    'Whether you have an internship opportunity, a project idea or simply want to connect, I would love to hear from you. Send a message and I will get back to you as soon as I can.',
}
