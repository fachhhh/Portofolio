import { useState } from 'react'
import { color, font, transition } from '../lib/tokens'
import { toggleSound, useSoundEnabled } from '../lib/sound'

interface SoundToggleProps {
  tone?: 'dark' | 'light'
  compact?: boolean
}

export default function SoundToggle({ tone = 'dark', compact = false }: SoundToggleProps) {
  const on = useSoundEnabled()
  const [hovered, setHovered] = useState(false)
  const onLight = tone === 'light'

  const borderColor = on
    ? color.yellow400
    : hovered
      ? (onLight ? color.ink950 : color.paper50)
      : (onLight ? color.ink700 : color.ink700)

  const textColor = on
    ? (onLight ? color.ink950 : color.yellow400)
    : hovered
      ? (onLight ? color.ink950 : color.paper50)
      : (onLight ? color.ink700 : color.paper300)

  const background = on
    ? (onLight ? color.yellow400 : 'rgba(255, 201, 40, 0.12)')
    : 'transparent'

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`Sound effects ${on ? 'on' : 'off'} — click to toggle`}
      onClick={toggleSound}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '6px' : '8px',
        minHeight: compact ? '36px' : '44px',
        minWidth: '44px',
        padding: compact ? '6px 10px' : '8px 14px',
        background,
        border: `${on ? 2 : 1}px solid ${borderColor}`,
        boxShadow: on ? `3px 3px 0 ${onLight ? color.ink950 : color.red500}` : 'none',
        borderRadius: '0px',
        cursor: 'pointer',
        transform: hovered ? 'translate(-1px, -1px)' : 'none',
        transition: transition('border-color, color, background-color, transform, box-shadow', '100ms'),
        fontFamily: font.mono,
        fontSize: compact ? '0.625rem' : '0.6875rem',
        fontWeight: on ? 600 : 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        lineHeight: 1,
        color: textColor,
        userSelect: 'none',
      }}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polygon points="1,4 4,4 7,1 7,11 4,8 1,8" fill="currentColor" stroke="none" />
        {on ? (
          <>
            <path d="M8.5 3.5 C9.5 4.5 9.5 7.5 8.5 8.5" strokeLinecap="round" />
            <path d="M10 2 C11.5 3.8 11.5 8.2 10 10" strokeLinecap="round" />
          </>
        ) : (
          <>
            <line x1="9" y1="4" x2="11" y2="8" strokeLinecap="round" />
            <line x1="11" y1="4" x2="9" y2="8" strokeLinecap="round" />
          </>
        )}
      </svg>
      <span>{compact ? `SFX: ${on ? 'ON' : 'OFF'}` : `SOUND: ${on ? 'ON' : 'OFF'}`}</span>
    </button>
  )
}
