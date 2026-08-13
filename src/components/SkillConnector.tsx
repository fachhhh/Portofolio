import { color } from '../lib/tokens'

interface SkillConnectorProps {
  x1: number
  y1: number
  x2: number
  y2: number
  active?: boolean
  animating?: boolean
  width?: number
  height?: number
}

export default function SkillConnector({
  x1,
  y1,
  x2,
  y2,
  active = false,
  animating = false,
  width = 400,
  height = 300,
}: SkillConnectorProps) {
  const strokeColor = active ? color.paper50 : color.ink700
  const strokeWidth = active ? 2.5 : 1.5

  /* Compute path length for dash animation */
  const dx = x2 - x1
  const dy = y2 - y1
  const pathLen = Math.sqrt(dx * dx + dy * dy)

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}
      aria-hidden="true"
    >
      {/* Inactive ghost line always shown */}
      <line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={color.ink700}
        strokeWidth={1}
        strokeOpacity={0.4}
      />

      {/* Active line — drawn on top */}
      {active && (
        <line
          x1={x1} y1={y1} x2={x2} y2={y2}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="square"
          style={
            animating
              ? {
                  strokeDasharray: pathLen,
                  strokeDashoffset: pathLen,
                  animation: 'path-draw 480ms cubic-bezier(0.22,1,0.36,1) forwards',
                }
              : undefined
          }
        />
      )}
    </svg>
  )
}

/* Convenience: a self-contained connector layer for a skill map canvas */
interface ConnectorLayerProps {
  connections: Array<{
    id?: string
    x1: number
    y1: number
    x2: number
    y2: number
    active?: boolean
    animating?: boolean
    subdued?: boolean
    accent?: string
    elbow?: boolean
  }>
  width: number
  height: number
}

export function ConnectorLayer({ connections, width, height }: ConnectorLayerProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}
      aria-hidden="true"
    >
      {connections.map((c, i) => {
        const dx = c.x2 - c.x1
        const dy = c.y2 - c.y1
        const pathLen = Math.sqrt(dx * dx + dy * dy)
        const strokeColor = c.active ? (c.accent ?? color.paper50) : color.ink700
        const strokeWidth = c.active ? 2.5 : 1
        const path = c.elbow
          ? `M ${c.x1} ${c.y1} V ${(c.y1 + c.y2) / 2} H ${c.x2} V ${c.y2}`
          : `M ${c.x1} ${c.y1} L ${c.x2} ${c.y2}`

        return (
          <g key={i}>
            {/* Ghost */}
            <path
              d={path}
              fill="none"
              stroke={color.ink700}
              strokeWidth={1}
              strokeOpacity={c.subdued ? 0.15 : 0.35}
            />
            {/* Active */}
            {c.active && (
              <path
                d={path}
                fill="none"
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinecap="square"
                style={
                  c.animating
                    ? {
                        strokeDasharray: pathLen,
                        strokeDashoffset: pathLen,
                        animation: `path-draw 220ms var(--ease-snappy) ${i * 20}ms forwards`,
                      }
                    : undefined
                }
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}
