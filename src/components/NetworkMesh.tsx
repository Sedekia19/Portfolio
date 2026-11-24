import { cn } from '../lib/utils'

/* Hand-placed nodes for a subtle "network topology" motif. */
const nodes: [number, number][] = [
  [40, 60], [150, 30], [250, 110], [90, 180], [200, 220], [330, 40],
  [380, 170], [300, 280], [120, 300], [40, 250], [420, 260], [470, 90],
]
const links: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 5], [5, 6], [2, 6],
  [4, 7], [3, 8], [8, 9], [7, 10], [6, 10], [5, 11], [6, 11], [8, 7],
]

/** Decorative node-and-link constellation with gently pulsing nodes. */
export function NetworkMesh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 330" aria-hidden="true" focusable="false" className={cn('pointer-events-none', className)} fill="none">
      <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
        {links.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="7" fill="currentColor" fillOpacity="0.1" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.35}s` }} />
          <circle cx={x} cy={y} r="2.6" fill="currentColor" fillOpacity="0.7" />
        </g>
      ))}
    </svg>
  )
}
