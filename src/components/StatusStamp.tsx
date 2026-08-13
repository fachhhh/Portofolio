import { color, font } from '../lib/tokens'

export type StampStatus =
  | 'ACTIVE'
  | 'COMPLETED'
  | 'IN PROGRESS'
  | 'ARCHIVED'
  | 'EXPERIMENTAL'

interface StatusStampProps {
  status: StampStatus
  rotation?: number
  size?: 'sm' | 'md' | 'lg'
}

const statusConfig: Record<StampStatus, { text: string; border: string; bg: string }> = {
  'ACTIVE':       { text: color.green400,  border: color.green400,  bg: 'transparent' },
  'COMPLETED':    { text: color.paper50,   border: color.paper50,   bg: 'transparent' },
  'IN PROGRESS':  { text: color.yellow400, border: color.yellow400, bg: 'transparent' },
  'ARCHIVED':     { text: color.ink700,    border: color.ink700,    bg: 'transparent' },
  'EXPERIMENTAL': { text: color.pink500,   border: color.pink500,   bg: 'transparent' },
}

const sizeConfig = {
  sm: { fontSize: '0.6875rem', padding: '3px 8px',  borderWidth: '2px', letterSpacing: '0.1em' },
  md: { fontSize: '0.8125rem', padding: '5px 12px', borderWidth: '3px', letterSpacing: '0.12em' },
  lg: { fontSize: '1rem',      padding: '7px 16px', borderWidth: '4px', letterSpacing: '0.12em' },
}

export default function StatusStamp({
  status,
  rotation = 0,
  size = 'md',
}: StatusStampProps) {
  const { text, border: borderColor } = statusConfig[status]
  const { fontSize, padding, borderWidth, letterSpacing } = sizeConfig[size]

  return (
    <span
      /* texture-grain adds the subtle stamp texture overlay */
      className="texture-grain"
      style={{
        display: 'inline-block',
        fontFamily: font.ui,
        fontSize,
        fontWeight: 700,
        letterSpacing,
        textTransform: 'uppercase',
        lineHeight: 1,
        color: text,
        border: `${borderWidth} solid ${borderColor}`,
        borderRadius: '0px',
        padding,
        transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined,
        transformOrigin: 'center',
        userSelect: 'none',
        /* Double-outline stamp effect via outline */
        outline: `1px solid ${borderColor}`,
        outlineOffset: '3px',
        whiteSpace: 'nowrap',
      }}
    >
      {status}
    </span>
  )
}
