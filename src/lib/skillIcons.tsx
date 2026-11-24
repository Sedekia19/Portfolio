import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  Binary,
  CalendarRange,
  Clock,
  Coffee,
  FileLock2,
  KeyRound,
  KeySquare,
  Lightbulb,
  Map,
  MessageCircle,
  Mountain,
  Network,
  PenTool,
  Puzzle,
  RefreshCw,
  Router,
  Share2,
  SquareCode,
  Table2,
  Users,
} from 'lucide-react'
import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siIntellijidea,
  siJavascript,
  siKalilinux,
  siLinux,
  siNodedotjs,
  siPostgresql,
  siPython,
  siQgis,
  siReact,
  siUbuntu,
  siVirtualbox,
} from 'simple-icons'

/** Either a Simple Icons brand path or a Lucide icon component. */
export type SkillIcon = { kind: 'brand'; path: string } | { kind: 'lucide'; icon: LucideIcon }

const brand = (icon: { path: string }): SkillIcon => ({ kind: 'brand', path: icon.path })
const lucide = (icon: LucideIcon): SkillIcon => ({ kind: 'lucide', icon })

/**
 * Skill name → icon. Keys are lower-case. Add an entry here when you add a
 * new skill in `src/data/skills.ts`; unknown skills fall back to the
 * category's icon automatically.
 */
const registry: Record<string, SkillIcon> = {
  python: brand(siPython),
  java: lucide(Coffee),
  javascript: brand(siJavascript),
  html5: brand(siHtml5),
  css3: brand(siCss),
  'react.js': brand(siReact),
  'node.js': brand(siNodedotjs),
  'express.js': brand(siExpress),
  postgresql: brand(siPostgresql),
  'microsoft access': lucide(Table2),
  'tcp/ip': lucide(Network),
  'ip addressing': lucide(Binary),
  'network configuration': lucide(Router),
  'network troubleshooting': lucide(Activity),
  'symmetric encryption': lucide(KeyRound),
  'asymmetric encryption': lucide(KeySquare),
  'secure file transfer': lucide(FileLock2),
  'basic linux security': brand(siLinux),
  qgis: brand(siQgis),
  'spatial data analysis': lucide(Map),
  'digital elevation models': lucide(Mountain),
  git: brand(siGit),
  github: brand(siGithub),
  'visual studio code': lucide(SquareCode),
  'intellij idea': brand(siIntellijidea),
  virtualbox: brand(siVirtualbox),
  'kali linux': brand(siKalilinux),
  ubuntu: brand(siUbuntu),
  'social media management': lucide(Share2),
  'digital content creation': lucide(PenTool),
  'content planning': lucide(CalendarRange),
  'online community engagement': lucide(Users),
  communication: lucide(MessageCircle),
  teamwork: lucide(Users),
  'problem-solving': lucide(Puzzle),
  creativity: lucide(Lightbulb),
  adaptability: lucide(RefreshCw),
  'time management': lucide(Clock),
}

export function getSkillIcon(name: string): SkillIcon | undefined {
  return registry[name.trim().toLowerCase()]
}
