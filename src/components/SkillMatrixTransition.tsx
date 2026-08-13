import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import './SkillMatrixTransition.css'

export type SkillMatrixTransitionPhase =
  | 'idle'
  | 'entry-press'
  | 'entry-expand'
  | 'entry-covered'
  | 'entry-open'
  | 'exit-prepare'
  | 'exit-cover'
  | 'exit-covered'
  | 'exit-dock'

interface SkillMatrixTransitionProps {
  direction: 'assemble' | 'collapse'
  sourceRect: DOMRect
  reducedMotion: boolean
  onPhaseChange: (phase: SkillMatrixTransitionPhase) => void
  onCovered: () => void
  onComplete: () => void
}

function visibleSkillAnchor(): DOMRect | null {
  const anchors = [...document.querySelectorAll<HTMLElement>('[data-skill-map-transition-anchor="menu"]')]
  const anchor = anchors.find((element) => {
    const rect = element.getBoundingClientRect()
    const style = window.getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
  })
  return anchor?.getBoundingClientRect() ?? null
}

export function measureSkillMatrixAnchor(): DOMRect | null {
  return visibleSkillAnchor()
}

export default function SkillMatrixTransition({
  direction,
  sourceRect,
  reducedMotion,
  onPhaseChange,
  onCovered,
  onComplete,
}: SkillMatrixTransitionProps) {
  const initialPhase = direction === 'assemble' ? 'entry-press' : 'exit-prepare'
  const [phase, setPhase] = useState<SkillMatrixTransitionPhase>(initialPhase)
  const [dockRect, setDockRect] = useState<DOMRect | null>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timers: number[] = []
    let frame = 0
    const schedule = (delay: number, next: SkillMatrixTransitionPhase, callback?: () => void) => {
      timers.push(window.setTimeout(() => {
        setPhase(next)
        onPhaseChange(next)
        callback?.()
      }, delay))
    }

    onPhaseChange(initialPhase)
    if (reducedMotion) {
      schedule(24, direction === 'assemble' ? 'entry-covered' : 'exit-covered', () => {
        onCovered()
        if (direction === 'collapse') {
          frame = window.requestAnimationFrame(() => setDockRect(visibleSkillAnchor()))
        }
      })
      schedule(72, direction === 'assemble' ? 'entry-open' : 'exit-dock')
      schedule(150, direction === 'assemble' ? 'entry-open' : 'exit-dock', onComplete)
    } else if (direction === 'assemble') {
      schedule(70, 'entry-expand')
      schedule(300, 'entry-covered', onCovered)
      schedule(332, 'entry-open')
      schedule(570, 'entry-open', onComplete)
    } else {
      schedule(145, 'exit-cover')
      schedule(335, 'exit-covered', () => {
        onCovered()
        frame = window.requestAnimationFrame(() => setDockRect(visibleSkillAnchor()))
      })
      schedule(370, 'exit-dock')
      schedule(545, 'exit-dock', onComplete)
    }

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      if (frame) window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
    }
  }, [direction, initialPhase, onComplete, onCovered, onPhaseChange, reducedMotion])

  const targetRect = direction === 'collapse' && dockRect ? dockRect : sourceRect
  const geometry = useMemo(() => ({
    '--smt-x': `${targetRect.left}px`,
    '--smt-y': `${targetRect.top}px`,
    '--smt-sx': String(Math.max(targetRect.width / window.innerWidth, 0.01)),
    '--smt-sy': String(Math.max(targetRect.height / window.innerHeight, 0.01)),
  }) as CSSProperties, [targetRect])

  return createPortal(
    <div
      className={`smt smt--${phase}${reducedMotion ? ' smt--reduced' : ''}`}
      data-skill-matrix-transition={phase}
      aria-hidden="true"
    >
      <div className="smt-shell" style={geometry}>
        <div className="smt-curtain smt-curtain--top" />
        <div className="smt-curtain smt-curtain--bottom" />
        <div className="smt-rails">
          <i className="smt-rail smt-rail--v1" /><i className="smt-rail smt-rail--v2" />
          <i className="smt-rail smt-rail--h1" /><i className="smt-rail smt-rail--h2" />
          <b className="smt-socket smt-socket--a" /><b className="smt-socket smt-socket--b" /><b className="smt-socket smt-socket--c" />
        </div>
        <div className="smt-label">
          <span>SKILL MAP / 04</span>
          <strong>{direction === 'assemble' ? 'MATRIX ASSEMBLE' : 'MATRIX COLLAPSE'}</strong>
        </div>
      </div>
    </div>,
    document.body,
  )
}
