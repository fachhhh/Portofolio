import { useState } from 'react'
import { color, font, border, radius, transition } from '../lib/tokens'
import { playSound } from '../lib/sound'

export type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'icon-only'
export type ButtonState   = 'default' | 'hover' | 'pressed' | 'focused' | 'disabled' | 'loading'

interface ImpactButtonProps {
  label?: string
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  forceState?: ButtonState
  type?: 'button' | 'submit' | 'reset'
}

export default function ImpactButton({
  label,
  variant = 'primary',
  size = 'md',
  icon,
  onClick,
  disabled = false,
  loading = false,
  forceState,
  type = 'button',
}: ImpactButtonProps) {
  const [internalState, setInternalState] = useState<ButtonState>('default')

  let s: ButtonState = forceState ?? internalState
  if (disabled) s = 'disabled'
  if (loading)  s = 'loading'

  const isHover    = s === 'hover'
  const isPressed  = s === 'pressed'
  const isFocused  = s === 'focused'
  const isDisabled = s === 'disabled'
  const isLoading  = s === 'loading'
  const isInactive = isDisabled || isLoading

  /* Per-variant color config */
  const cfg = {
    primary: {
      bg:         color.red500,
      bgHover:    color.red600,
      text:       color.paper50,
      border:     color.paper50,
      shadowColor: color.ink950,
    },
    secondary: {
      bg:         color.paper50,
      bgHover:    color.paper100,
      text:       color.ink950,
      border:     color.ink950,
      shadowColor: color.ink950,
    },
    destructive: {
      bg:         color.red600,
      bgHover:    color.red500,
      text:       color.paper50,
      border:     color.paper50,
      shadowColor: color.ink950,
    },
    'icon-only': {
      bg:         'transparent',
      bgHover:    color.ink800,
      text:       color.paper300,
      border:     color.paper300,
      shadowColor: color.ink950,
    },
  }[variant]

  /* Shadow: lifts on hover, collapses on press */
  const shadowOffset = isPressed ? 0 : isHover || isFocused ? 6 : 4
  const boxShadow = isInactive
    ? 'none'
    : `${shadowOffset}px ${shadowOffset}px 0 ${cfg.shadowColor}`

  /* Transform: moves toward shadow on hover, into it on press */
  const tx = isPressed ? 4 : isHover || isFocused ? -1 : 0
  const ty = isPressed ? 4 : isHover || isFocused ? -1 : 0
  const transform = isInactive ? 'none' : `translate(${tx}px, ${ty}px)`

  const bgColor = isInactive ? color.ink700
    : isHover || isFocused    ? cfg.bgHover
    : cfg.bg

  const textColor = isInactive ? color.ink800 : cfg.text
  const borderColor = isInactive ? color.ink700 : cfg.border

  const isIconOnly = variant === 'icon-only'
  const minSize = '44px'

  const sizeCfg = {
    sm: { padding: isIconOnly ? '8px'       : '6px 14px',  fontSize: '0.8125rem' },
    md: { padding: isIconOnly ? '10px'      : '10px 20px', fontSize: '1rem'      },
    lg: { padding: isIconOnly ? '12px'      : '14px 40px', fontSize: '1.375rem'  },
  }[size]

  return (
    <button
      type={type}
      disabled={isInactive}
      aria-disabled={isInactive}
      aria-busy={isLoading}
      onClick={() => {
        if (!isInactive) playSound('confirm')
        onClick?.()
      }}
      onMouseEnter={() => {
        if (!forceState && !isInactive) {
          setInternalState('hover')
          playSound('hover')
        }
      }}
      onMouseLeave={() => !forceState && !isInactive && setInternalState('default')}
      onFocus={()    => !forceState && !isInactive && setInternalState('focused')}
      onBlur={()     => !forceState && !isInactive && setInternalState('default')}
      onPointerDown={() => !forceState && !isInactive && setInternalState('pressed')}
      onPointerUp={()   => !forceState && !isInactive && setInternalState('hover')}
      style={{
        /* Layout */
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        minWidth: isIconOnly ? minSize : undefined,
        minHeight: minSize,
        /* Visuals */
        fontFamily: font.ui,
        fontSize: sizeCfg.fontSize,
        fontWeight: 700,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        lineHeight: 1,
        background: bgColor,
        color: textColor,
        border: `${border.default} solid ${borderColor}`,
        borderRadius: radius.none,
        boxShadow,
        cursor: isInactive ? 'not-allowed' : 'pointer',
        padding: sizeCfg.padding,
        /* Motion */
        transform,
        transition: transition('transform, box-shadow, background-color, color', 'var(--dur-quick)', 'var(--ease-snappy)'),
        /* Focus ring via CSS :focus-visible */
        outline: isFocused ? `2px solid ${color.blue300}` : undefined,
        outlineOffset: isFocused ? '2px' : undefined,
        userSelect: 'none',
        position: 'relative',
        whiteSpace: 'nowrap',
      }}
    >
      {isLoading ? (
        <span style={{ fontFamily: font.mono, fontSize: '0.75rem' }}>
          ···
        </span>
      ) : (
        <>
          {icon && <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
          {label && <span>{label}</span>}
        </>
      )}
    </button>
  )
}
