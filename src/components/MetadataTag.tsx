import { color, font } from '../lib/tokens'

export type TagVariant = 'default' | 'pill' | 'dark'
export type TagColor   = 'neutral' | 'red' | 'yellow' | 'green' | 'blue' | 'pink'

interface MetadataTagProps {
  label: string
  variant?: TagVariant
  accent?: TagColor
}

const accentPairs: Record<TagColor, { text: string; border: string }> = {
  neutral: { text: color.paper300,  border: color.paper300 },
  red:     { text: color.red300,    border: color.red500 },
  yellow:  { text: color.yellow400, border: color.yellow400 },
  green:   { text: color.green400,  border: color.green400 },
  blue:    { text: color.blue300,   border: color.blue500 },
  pink:    { text: color.pink500,   border: color.pink500 },
}

export default function MetadataTag({
  label,
  variant = 'default',
  accent = 'neutral',
}: MetadataTagProps) {
  const { text: textColor, border: borderColor } = accentPairs[accent]

  const isDark = variant === 'dark'

  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: font.ui,
        fontSize: '0.75rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        lineHeight: 1,
        textTransform: 'uppercase',
        color: isDark ? color.paper300 : textColor,
        background: isDark ? color.ink900 : 'transparent',
        border: `1px solid ${isDark ? color.ink700 : borderColor}`,
        borderRadius: variant === 'pill' ? '999px' : '0px',
        padding: variant === 'pill' ? '4px 10px' : '3px 6px',
        whiteSpace: 'nowrap',
        userSelect: 'none',
      }}
    >
      {label}
    </span>
  )
}
