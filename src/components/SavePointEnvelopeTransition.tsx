import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import './SavePointEnvelopeTransition.css'

export type SavePointEnvelopePhase =
  | 'idle'
  | 'entry-press'
  | 'entry-form'
  | 'entry-seal'
  | 'entry-covered'
  | 'entry-open'
  | 'exit-prepare'
  | 'exit-envelope'
  | 'exit-covered'
  | 'exit-release'

interface SavePointEnvelopeTransitionProps {
  direction: 'seal' | 'release'
  sourceRect: DOMRect
  reducedMotion: boolean
  onPhaseChange: (phase: SavePointEnvelopePhase) => void
  onCovered: () => void
  onComplete: () => void
}

function visibleSavePointAnchor(): DOMRect | null {
  const anchors = [...document.querySelectorAll<HTMLElement>('[data-save-point-transition-anchor="menu"]')]
  const anchor = anchors.find((element) => {
    const rect = element.getBoundingClientRect()
    const style = window.getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
  })
  return anchor?.getBoundingClientRect() ?? null
}

export function measureSavePointEnvelopeAnchor(): DOMRect | null {
  return visibleSavePointAnchor()
}

export default function SavePointEnvelopeTransition({
  direction,
  sourceRect,
  reducedMotion,
  onPhaseChange,
  onCovered,
  onComplete,
}: SavePointEnvelopeTransitionProps) {
  const initialPhase = direction === 'seal' ? 'entry-press' : 'exit-prepare'
  const [phase, setPhase] = useState<SavePointEnvelopePhase>(initialPhase)
  const [dockRect, setDockRect] = useState<DOMRect | null>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timers: number[] = []
    const frames: number[] = []
    const schedule = (delay: number, next: SavePointEnvelopePhase, callback?: () => void) => {
      timers.push(window.setTimeout(() => {
        setPhase(next)
        onPhaseChange(next)
        callback?.()
      }, delay))
    }
    const measureDock = () => {
      frames.push(window.requestAnimationFrame(() => {
        frames.push(window.requestAnimationFrame(() => setDockRect(visibleSavePointAnchor())))
      }))
    }

    onPhaseChange(initialPhase)
    if (reducedMotion) {
      schedule(24, direction === 'seal' ? 'entry-covered' : 'exit-covered', () => {
        onCovered()
        if (direction === 'release') measureDock()
      })
      schedule(72, direction === 'seal' ? 'entry-open' : 'exit-release')
      schedule(150, direction === 'seal' ? 'entry-open' : 'exit-release', onComplete)
    } else if (direction === 'seal') {
      schedule(68, 'entry-form')
      schedule(220, 'entry-seal')
      schedule(365, 'entry-covered', onCovered)
      schedule(398, 'entry-open')
      schedule(650, 'entry-open', onComplete)
    } else {
      schedule(105, 'exit-envelope')
      schedule(300, 'exit-covered', () => {
        onCovered()
        measureDock()
      })
      schedule(335, 'exit-release')
      schedule(555, 'exit-release', onComplete)
    }

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      frames.forEach((frame) => window.cancelAnimationFrame(frame))
      document.body.style.overflow = previousOverflow
    }
  }, [direction, initialPhase, onComplete, onCovered, onPhaseChange, reducedMotion])

  const targetRect = direction === 'release' && dockRect ? dockRect : sourceRect
  const geometry = useMemo(() => ({
    '--spe-x': `${targetRect.left}px`,
    '--spe-y': `${targetRect.top}px`,
    '--spe-sx': String(Math.max(targetRect.width / window.innerWidth, 0.01)),
    '--spe-sy': String(Math.max(targetRect.height / window.innerHeight, 0.01)),
  }) as CSSProperties, [targetRect])

  return createPortal(
    <div className={`spe spe--${phase}${reducedMotion ? ' spe--reduced' : ''}`} data-save-point-envelope-transition={phase} aria-hidden="true">
      <div className="spe-shell" style={geometry}>
        <div className="spe-letter"><span>06 / SAVE POINT</span><i /></div>
        <div className="spe-body">
          <div className="spe-body__left" />
          <div className="spe-body__right" />
        </div>
        <div className="spe-flap" />
        <div className="spe-seal"><span>HF</span></div>
      </div>
    </div>,
    document.body,
  )
}
