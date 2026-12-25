import { useState } from 'react'
import { color, font, transition } from '../lib/tokens'
import { playSound } from '../lib/sound'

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
  const isActive = isHover || isFocused

  const labelColor = isSelected ? color.ink950
    : isDisabled ? color.ink700
    : isActive ? color.paper50
    : color.paper300

  const subtitleColor = isSelected ? color.ink900
    : isDisabled ? color.ink700
    : color.paper300

  const translateX = isSelected ? 10 : isActive ? 5 : 0
  const transform = isPressed
    ? 'translate(4px, 3px)'
    : `translateX(${translateX}px)`

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-pressed={isSelected}
      aria-current={ariaCurrent}
      onClick={() => {
        if (!isDisabled) playSound('select')
        onClick?.()
      }}
      onMouseEnter={() => {
        setIsHovered(true)
        if (!isDisabled && !isSelected) playSound('hover')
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
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        width: '100%',
        minHeight: '50px',
        padding: '12px 18px 12px 4px',
        textAlign: 'left',
        background: 'transparent',
        border: 'none',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        transform,
        transition: transition('transform', 'var(--dur-quick)', 'var(--ease-overshoot)'),
        outline: isFocused ? `2px solid ${color.blue300}` : undefined,
        outlineOffset: isFocused ? '2px' : undefined,
        position: 'relative',
        isolation: 'isolate',
      }}
    >
      {/* Persona-style kinetic skewed highlight plate behind selected/active row */}
      {isSelected && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '2px 4px 2px 0',
            background: color.yellow400,
            border: `2px solid ${color.ink950}`,
            boxShadow: `6px 6px 0 ${color.red500}`,
            transform: 'skewX(-10deg) rotate(-0.8deg)',
            transformOrigin: 'left center',
            animation: 'persona-slash-enter 190ms var(--ease-overshoot) both',
            zIndex: -1,
            pointerEvents: 'none',
          }}
        />
      )}

      {!isSelected && isActive && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '4px 12px 4px 0',
            background: color.ink900,
            borderLeft: `4px solid ${color.yellow400}`,
            boxShadow: `4px 4px 0 ${color.ink800}`,
            transform: 'skewX(-8deg)',
            zIndex: -1,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Left accent bar */}
      <span
        aria-hidden="true"
        style={{
          display: 'block',
          width: '5px',
          minWidth: '5px',
          height: isSelected ? '100%' : '22px',
          background: isSelected ? color.red500 : isActive ? color.yellow400 : 'transparent',
          transform: isSelected ? 'skewX(-10deg)' : 'none',
          transition: transition('opacity, background, height'),
          borderRadius: '0',
          alignSelf: 'stretch',
        }}
      />

      {/* Leading marker (▶) with subtle Persona bob */}
      <span
        aria-hidden="true"
        style={{
          display: 'inline-block',
          fontFamily: font.mono,
          fontSize: '11px',
          color: isSelected ? color.red500 : isActive ? color.yellow400 : 'transparent',
          minWidth: '12px',
          lineHeight: 1,
          animation: isSelected ? 'persona-cursor-bob 900ms var(--ease-snappy) infinite' : undefined,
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
            fontWeight: isSelected ? 700 : 500,
            letterSpacing: '0.04em',
            color: isSelected ? color.red600 : isDisabled ? color.ink700 : color.paper300,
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
            fontFamily: isSelected ? font.display : font.ui,
            fontSize: isSelected ? '1.45rem' : '1.02rem',
            fontWeight: isSelected ? 900 : 700,
            letterSpacing: isSelected ? '-0.01em' : '0.04em',
            lineHeight: 1,
            textTransform: 'uppercase',
            color: labelColor,
            transition: transition('color, font-size', '120ms'),
          }}
        >
          {label}
        </span>

        {subtitle && (
          <span
            style={{
              display: 'block',
              fontFamily: font.mono,
              fontSize: '0.6875rem',
              lineHeight: 1.35,
              color: subtitleColor,
              marginTop: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              fontWeight: isSelected ? 600 : 400,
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
            color: isSelected ? color.ink950 : color.green400,
            background: isSelected ? color.paper50 : 'transparent',
            border: `1px solid ${isSelected ? color.ink950 : color.green400}`,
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
