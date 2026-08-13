import { useState } from 'react'
import { color, font, shadow, transition } from '../lib/tokens'

export type MenuItemState = 'default' | 'hover' | 'focused' | 'selected' | 'pressed' | 'disabled'

interface MenuItemProps {
  label: string
  subtitle?: string
  index?: string
  status?: string
  onClick?: () => void
  onMouseEnter?: () => void
  onFocus?: () => void
  forceState?: MenuItemState
  ariaCurrent?: 'page'
}

export default function MenuItem({
  label,
  subtitle,
  index,
  status,
  onClick,
  onMouseEnter,
  onFocus,
  forceState,
  ariaCurrent,
}: MenuItemProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [isPointerDown, setIsPointerDown] = useState(false)

  const isDisabled = forceState === 'disabled'
  const isSelected = !isDisabled && forceState === 'selected'
  const isFocused = !isDisabled && !isSelected && (
    forceState === 'focused' || (forceState === undefined && hasFocus)
  )
  const isHover = !isDisabled && !isSelected && !isFocused && (
    forceState === 'hover' || (forceState === undefined && isHovered)
  )
  const isPressed = !isDisabled && !isSelected && (
    forceState === 'pressed' || (forceState === undefined && isPointerDown)
  )
  const isActive   = isHover || isFocused

  const labelColor = isSelected  ? color.yellow400
    : isDisabled                 ? color.ink700
    : isActive                   ? color.paper50
    : color.paper300

  const boxShadow = isSelected ? shadow.mdRed
    : isActive                  ? shadow.smYellow
    : 'none'

  const translateX = isActive || isSelected ? 4 : 0
  const transform = isPressed
    ? `translate(4px, 3px)`
    : `translateX(${translateX}px)`

  /* The left accent bar — visible only when selected or active */
  const accentOpacity = isSelected ? 1 : isActive ? 0.5 : 0
  const accentColor   = isSelected ? color.red500 : color.yellow400

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-pressed={isSelected}
      aria-current={ariaCurrent}
      onClick={onClick}
      onMouseEnter={() => {
        setIsHovered(true)
        onMouseEnter?.()
      }}
      onMouseLeave={() => {
        setIsHovered(false)
        setIsPointerDown(false)
      }}
      onFocus={() => {
        setHasFocus(true)
        onFocus?.()
      }}
      onBlur={() => {
        setHasFocus(false)
        setIsPointerDown(false)
      }}
      onPointerDown={() => setIsPointerDown(true)}
      onPointerUp={() => setIsPointerDown(false)}
      onPointerCancel={() => setIsPointerDown(false)}
      style={{
        /* Layout */
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        width: '100%',
        minHeight: '44px',
        padding: '12px 16px 12px 0',
        textAlign: 'left',
        /* Visuals */
        background: 'transparent',
        border: 'none',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        boxShadow,
        /* Motion */
        transform,
        transition: transition('transform, box-shadow', 'var(--dur-quick)', 'var(--ease-snappy)'),
        /* Focus ring handled by CSS :focus-visible */
        outline: isFocused ? `2px solid ${color.blue300}` : undefined,
        outlineOffset: isFocused ? '2px' : undefined,
        position: 'relative',
      }}
    >
      {/* Left accent bar */}
      <span
        aria-hidden="true"
        style={{
          display: 'block',
          width: '4px',
          minWidth: '4px',
          height: isSelected ? '100%' : '24px',
          background: accentColor,
          opacity: accentOpacity,
          transition: transition('opacity, background, height'),
          borderRadius: '0',
          alignSelf: 'stretch',
        }}
      />

      {/* Leading marker (▶) */}
      <span
        aria-hidden="true"
        style={{
          fontFamily: font.mono,
          fontSize: '10px',
          color: isSelected ? color.yellow400 : 'transparent',
          minWidth: '12px',
          lineHeight: 1,
          transition: transition('color'),
          userSelect: 'none',
        }}
      >
        ▶
      </span>

      {/* Index */}
      {index && (
        <span
          style={{
            fontFamily: font.mono,
            fontSize: '0.75rem',
            letterSpacing: '0.03em',
            color: isDisabled ? color.ink700 : color.paper300,
            minWidth: '28px',
            flexShrink: 0,
            userSelect: 'none',
          }}
        >
          {index}
        </span>
      )}

      {/* Label group */}
      <span style={{ flex: 1 }}>
        <span
          style={{
            display: 'block',
            fontFamily: font.ui,
            fontSize: isSelected ? '1.375rem' : '1rem',
            fontWeight: 700,
            letterSpacing: isSelected ? '0.02em' : '0.04em',
            lineHeight: 1,
            textTransform: 'uppercase',
            color: labelColor,
            transition: transition('color, font-size'),
          }}
        >
          {label}
        </span>

        {subtitle && (
          <span
            style={{
              display: 'block',
              fontFamily: font.body,
              fontSize: '0.75rem',
              lineHeight: 1.35,
              color: isDisabled ? color.ink700 : color.paper300,
              marginTop: '3px',
              textTransform: 'none',
              letterSpacing: '0',
              fontWeight: 400,
            }}
          >
            {subtitle}
          </span>
        )}
      </span>

      {/* Status badge */}
      {status && (
        <span
          style={{
            fontFamily: font.mono,
            fontSize: '0.625rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: color.green400,
            border: `1px solid ${color.green400}`,
            padding: '2px 6px',
            borderRadius: '0',
            flexShrink: 0,
          }}
        >
          {status}
        </span>
      )}
    </button>
  )
}
