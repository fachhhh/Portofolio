import { useState, useRef, useEffect, type ReactNode } from 'react'
import { color, font } from '../lib/tokens'

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

interface TooltipProps {
  content: string
  children: ReactNode
  position?: TooltipPosition
  delay?: number
}

export default function Tooltip({
  content,
  children,
  position = 'top',
  delay = 280,
}: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const tooltipId = useRef(`tooltip-${Math.random().toString(36).slice(2)}`).current

  function show() {
    timerRef.current = setTimeout(() => setVisible(true), delay)
  }
  function hide() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setVisible(false)
  }

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  /* Position the tip relative to the trigger */
  const positionStyle: Record<TooltipPosition, React.CSSProperties> = {
    top:    { bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' },
    bottom: { top:    'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' },
    left:   { right:  'calc(100% + 8px)', top:  '50%', transform: 'translateY(-50%)' },
    right:  { left:   'calc(100% + 8px)', top:  '50%', transform: 'translateY(-50%)' },
  }

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {/* Wrap children with ARIA reference */}
      <span aria-describedby={visible ? tooltipId : undefined}>
        {children}
      </span>

      {/* Tooltip bubble */}
      {visible && (
        <span
          role="tooltip"
          id={tooltipId}
          style={{
            position: 'absolute',
            ...positionStyle[position],
            zIndex: 100,
            maxWidth: '280px',
            padding: '6px 10px',
            background: color.ink950,
            color: color.paper50,
            fontFamily: font.ui,
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.02em',
            lineHeight: 1.35,
            border: `2px solid ${color.paper50}`,
            borderRadius: '0px',
            pointerEvents: 'none',
            whiteSpace: 'normal',
            boxShadow: `4px 4px 0 ${color.ink950}`,
          }}
        >
          {content}
        </span>
      )}
    </span>
  )
}
