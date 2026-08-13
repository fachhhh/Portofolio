import { useState, type KeyboardEvent, type Ref } from 'react'
import { color, font, transition } from '../lib/tokens'
import Tooltip from './Tooltip'

export type SkillNodeState    = 'core' | 'active' | 'exploring' | 'locked'
export type SkillBranch       = 'Design' | 'Frontend' | 'Backend' | 'Workflow' | 'Core'

interface SkillNodeProps {
  skill: string
  displayLabel?: string
  statusLabel?: string
  relatedLabel?: string
  branch?: SkillBranch
  nodeState?: SkillNodeState
  isSelected?: boolean
  relationState?: 'default' | 'related' | 'subdued'
  forceHover?: boolean
  onClick?: () => void
  onInteractionChange?: (active: boolean) => void
  onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void
  buttonRef?: Ref<HTMLButtonElement>
  size?: 'sm' | 'md' | 'lg'
  tooltipContent?: string
  animateExploring?: boolean
}

const branchColor: Record<SkillBranch, string> = {
  Core:     color.yellow400,
  Design:   color.red500,
  Frontend: color.blue500,
  Backend:  color.green400,
  Workflow: color.yellow400,
}

const sizeMap = {
  sm: { outer: 72,  font: '0.6rem',   weight: 700, padding: 14 },
  md: { outer: 96,  font: '0.7rem',   weight: 700, padding: 18 },
  lg: { outer: 120, font: '0.8125rem', weight: 700, padding: 22 },
}

/* Hexagon SVG points for a flat-top hex in a 100×100 viewBox */
const HEX_POINTS = '50,2 98,26.5 98,73.5 50,98 2,73.5 2,26.5'

export default function SkillNode({
  skill,
  displayLabel,
  statusLabel,
  relatedLabel,
  branch = 'Core',
  nodeState = 'active',
  isSelected = false,
  relationState = 'default',
  forceHover = false,
  onClick,
  onInteractionChange,
  onKeyDown,
  buttonRef,
  size = 'md',
  tooltipContent,
  animateExploring = true,
}: SkillNodeProps) {
  const [internalHover, setInternalHover] = useState(false)
  const isHovered = forceHover || internalHover

  const { outer, font: fontSize, weight, padding } = sizeMap[size]
  const accent = branchColor[branch]

  /* Fill & stroke per state */
  const fillColor = nodeState === 'core'       ? color.paper50
    : nodeState === 'active'                   ? color.ink900
    : nodeState === 'exploring'                ? color.ink800
    : /* locked */                               color.ink800

  const strokeColor = isSelected ? color.yellow400
    : isHovered                  ? accent
    : relationState === 'related' ? accent
    : nodeState === 'core'       ? accent
    : nodeState === 'active'     ? color.green400
    : nodeState === 'exploring'  ? color.blue300
    : /* locked */                 color.ink700

  const strokeWidth = isSelected || isHovered ? 4 : relationState === 'related' ? 3 : nodeState === 'active' ? 3 : 2

  const dashArray = nodeState === 'exploring' ? '6 3' : undefined

  const textColor = nodeState === 'core'   ? color.ink950
    : nodeState === 'locked'               ? color.ink700
    : isSelected                           ? color.yellow400
    : color.paper50

  const opacity = nodeState === 'locked' ? 0.55 : relationState === 'subdued' ? 0.42 : 1

  /* Translate up slightly on hover — 2–4 px per spec */
  const translateY = isHovered || isSelected ? -3 : 0

  /* Pulse animation for exploring nodes (via CSS class) */
  const pulseClass = animateExploring && nodeState === 'exploring' && !isHovered ? 'pulse-edge' : undefined

  const node = (
    <button
      type="button"
      ref={buttonRef}
      className="skill-node"
      data-relation-state={relationState}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onMouseEnter={() => { setInternalHover(true); onInteractionChange?.(true) }}
      onMouseLeave={() => { setInternalHover(false); onInteractionChange?.(false) }}
      onFocus={()    => { setInternalHover(true); onInteractionChange?.(true) }}
      onBlur={()     => { setInternalHover(false); onInteractionChange?.(false) }}
      aria-label={`${skill} — ${statusLabel ?? nodeState}${relatedLabel ? `. Related: ${relatedLabel}` : ''}`}
      aria-pressed={isSelected}
      style={{
        position: 'relative',
        width: `${outer}px`,
        height: `${outer}px`,
        padding: 0,
        background: 'transparent',
        border: 'none',
        cursor: nodeState === 'locked' ? 'not-allowed' : 'pointer',
        transform: `translateY(${translateY}px)`,
        transition: transition('transform', 'var(--dur-quick)', 'var(--ease-snappy)'),
        opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Hexagon SVG */}
      <svg
        width={outer}
        height={outer}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0 }}
      >
        <polygon
          points={HEX_POINTS}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={dashArray}
          className={pulseClass}
          style={pulseClass ? { animation: 'pulse-edge 1.8s ease-in-out infinite' } : undefined}
        />
      </svg>

      {/* Content */}
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: `${padding}px`,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: font.ui,
            fontSize,
            fontWeight: weight,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: textColor,
            lineHeight: 1.1,
            wordBreak: 'break-word',
            hyphens: 'auto',
            transition: transition('color'),
          }}
        >
          {displayLabel ?? skill}
        </span>
      </span>
    </button>
  )

  if (tooltipContent) {
    return (
      <Tooltip content={tooltipContent} position="top" delay={200}>
        {node}
      </Tooltip>
    )
  }

  return node
}
