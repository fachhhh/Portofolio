import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import './ArchiveCatalogTransition.css'

export type ArchiveCatalogTransitionPhase =
  | 'idle'
  | 'entry-press'
  | 'entry-expand'
  | 'entry-covered'
  | 'entry-open'
  | 'exit-prepare'
  | 'exit-cover'
  | 'exit-covered'
  | 'exit-dock'

interface ArchiveCatalogTransitionProps {
  direction: 'reveal' | 'file'
  sourceRect: DOMRect
  reducedMotion: boolean
  onPhaseChange: (phase: ArchiveCatalogTransitionPhase) => void
  onCovered: () => void
  onComplete: () => void
}

function visibleArchiveAnchor(): DOMRect | null {
  const anchors = [...document.querySelectorAll<HTMLElement>('[data-archive-transition-anchor="menu"]')]
  const anchor = anchors.find((element) => {
    const rect = element.getBoundingClientRect()
    const style = window.getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
  })
  return anchor?.getBoundingClientRect() ?? null
}

export function measureArchiveCatalogAnchor(): DOMRect | null {
  return visibleArchiveAnchor()
}

export default function ArchiveCatalogTransition({
  direction,
  sourceRect,
  reducedMotion,
  onPhaseChange,
  onCovered,
  onComplete,
}: ArchiveCatalogTransitionProps) {
  const initialPhase = direction === 'reveal' ? 'entry-press' : 'exit-prepare'
  const [phase, setPhase] = useState<ArchiveCatalogTransitionPhase>(initialPhase)
  const [dockRect, setDockRect] = useState<DOMRect | null>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timers: number[] = []
    const frames: number[] = []
    const schedule = (delay: number, next: ArchiveCatalogTransitionPhase, callback?: () => void) => {
      timers.push(window.setTimeout(() => {
        setPhase(next)
        onPhaseChange(next)
        callback?.()
      }, delay))
    }
    const measureDock = () => {
      frames.push(window.requestAnimationFrame(() => {
        frames.push(window.requestAnimationFrame(() => setDockRect(visibleArchiveAnchor())))
      }))
    }

    onPhaseChange(initialPhase)
    if (reducedMotion) {
      schedule(24, direction === 'reveal' ? 'entry-covered' : 'exit-covered', () => {
        onCovered()
        if (direction === 'file') measureDock()
      })
      schedule(72, direction === 'reveal' ? 'entry-open' : 'exit-dock')
      schedule(150, direction === 'reveal' ? 'entry-open' : 'exit-dock', onComplete)
    } else if (direction === 'reveal') {
      schedule(64, 'entry-expand')
      schedule(248, 'entry-covered', onCovered)
      schedule(278, 'entry-open')
      schedule(510, 'entry-open', onComplete)
    } else {
      schedule(105, 'exit-cover')
      schedule(270, 'exit-covered', () => {
        onCovered()
        measureDock()
      })
      schedule(302, 'exit-dock')
      schedule(438, 'exit-dock', onComplete)
    }

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      frames.forEach((frame) => window.cancelAnimationFrame(frame))
      document.body.style.overflow = previousOverflow
    }
  }, [direction, initialPhase, onComplete, onCovered, onPhaseChange, reducedMotion])

  const targetRect = direction === 'file' && dockRect ? dockRect : sourceRect
  const geometry = useMemo(() => ({
    '--act-x': `${targetRect.left}px`,
    '--act-y': `${targetRect.top}px`,
    '--act-sx': String(Math.max(targetRect.width / window.innerWidth, 0.01)),
    '--act-sy': String(Math.max(targetRect.height / window.innerHeight, 0.01)),
  }) as CSSProperties, [targetRect])

  return createPortal(
    <div
      className={`act act--${phase}${reducedMotion ? ' act--reduced' : ''}`}
      data-archive-catalog-transition={phase}
      aria-hidden="true"
    >
      <div className="act-shell" style={geometry}>
        <div className="act-sheet act-sheet--top" />
        <div className="act-sheet act-sheet--middle" />
        <div className="act-sheet act-sheet--bottom" />
        <div className="act-register">
          <i className="act-register__line act-register__line--a" />
          <i className="act-register__line act-register__line--b" />
          <i className="act-register__line act-register__line--c" />
          <i className="act-register__crop act-register__crop--tl" />
          <i className="act-register__crop act-register__crop--br" />
        </div>
        <div className="act-accession">
          <span>A-001 / A-012</span>
          <strong>{direction === 'reveal' ? 'CATALOG REVEAL' : 'FILE CLOSE'}</strong>
        </div>
      </div>
    </div>,
    document.body,
  )
}
