import { cn } from '@/lib/utils'

const nodes = [
  { id: 'a', x: 30, y: 100, r: 7 },
  { id: 'b', x: 110, y: 44, r: 5 },
  { id: 'c', x: 110, y: 158, r: 5 },
  { id: 'd', x: 190, y: 80, r: 6 },
  { id: 'e', x: 190, y: 190, r: 5 },
  { id: 'f', x: 268, y: 130, r: 8 },
  { id: 'g', x: 262, y: 36, r: 4 },
  { id: 'h', x: 340, y: 74, r: 5 },
  { id: 'i', x: 340, y: 186, r: 6 },
]

const edges: [string, string][] = [
  ['a', 'b'],
  ['a', 'c'],
  ['b', 'd'],
  ['c', 'e'],
  ['b', 'g'],
  ['d', 'f'],
  ['e', 'f'],
  ['g', 'h'],
  ['f', 'h'],
  ['f', 'i'],
  ['d', 'g'],
]

function node(id: string) {
  return nodes.find((n) => n.id === id)!
}

export function NodeGraph({ className, accent = 'brand' }: { className?: string; accent?: 'brand' | 'brand-3' }) {
  const stroke = accent === 'brand-3' ? 'var(--brand-3)' : 'var(--brand)'
  const fill = accent === 'brand-3' ? 'var(--brand-3)' : 'var(--brand-2)'

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-border bg-card/50 grid-backdrop',
        className,
      )}
    >
      <svg viewBox="0 0 380 230" className="h-full w-full" role="img" aria-label="Agent graph diagram">
        <g stroke={stroke} strokeOpacity="0.4" strokeWidth="1.2">
          {edges.map(([from, to]) => {
            const a = node(from)
            const b = node(to)
            return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          })}
        </g>
        <g>
          {nodes.map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={n.r + 6} fill={fill} fillOpacity="0.12" />
              <circle cx={n.x} cy={n.y} r={n.r} fill={fill} fillOpacity="0.9" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
