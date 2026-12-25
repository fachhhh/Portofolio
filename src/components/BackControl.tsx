import { useState } from 'react'
import { color, font, transition } from '../lib/tokens'
import { playSound } from '../lib/sound'

interface BackControlProps {
  label?: string
  onBack?: () => void
  showEscHint?: boolean
  dataJourneyV2Back?: boolean
  tone?: 'dark' | 'light'
}

export default function BackControl({
  label = 'BACK',
  onBack,
  showEscHint = true,
  dataJourneyV2Back = false,
  tone = 'dark',
}: BackControlProps) {
  const [active, setActive] = useState(false)
  const onLight = tone === 'light'
  const foreground = onLight ? color.ink950 : color.paper300
  const activeBackground = onLight ? color.ink950 : color.ink900
  const activeForeground = color.paper50

  return (
    <button
      type="button"
      onClick={onBack}
      data-journey-v2-back={dataJourneyV2Back ? 'true' : undefined}
      onMouseEnter={() => { setActive(true); playSound('hover') }}
      onMouseLeave={() => setActive(false)}
      onFocus={()    => setActive(true)}
      onBlur={()     => setActive(false)}
      onPointerDown={() => setActive(false)}
      aria-label={`${label}${showEscHint ? ' (or press Escape)' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        minHeight: '44px',
        minWidth: '44px',
        padding: '8px 16px',
        background: active ? activeBackground : 'transparent',
        border: `2px solid ${active ? activeForeground : foreground}`,
        borderRadius: '0px',
        color: active ? activeForeground : foreground,
        fontFamily: font.ui,
        fontSize: '0.8125rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        lineHeight: 1,
        cursor: 'pointer',
        transition: transition('border-color, color, background-color'),
        userSelect: 'none',
      }}
    >
      {/* Arrow */}
      <svg
        width="14"
        height="10"
        viewBox="0 0 14 10"
        fill="none"
        aria-hidden="true"
        style={{
          stroke: active ? activeForeground : foreground,
          strokeWidth: '2',
          transition: transition('stroke'),
          transform: active ? 'translateX(-2px)' : 'none',
        }}
      >
        <polyline points="5,1 1,5 5,9" />
        <line x1="1" y1="5" x2="13" y2="5" />
      </svg>

      <span>{label}</span>

      {showEscHint && (
        <span
          aria-hidden="true"
          style={{
            fontFamily: font.mono,
            fontSize: '0.625rem',
            letterSpacing: '0.04em',
            color: onLight ? color.ink700 : color.paper300,
            marginLeft: '4px',
            opacity: active ? 1 : 0.78,
            transition: transition('opacity'),
          }}
        >
          ESC
        </span>
      )}
    </button>
  )
}
