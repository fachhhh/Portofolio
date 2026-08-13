import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'

export type QuestPackageTransitionPhase =
  | 'idle'
  | 'install-confirming'
  | 'install-detaching'
  | 'install-expanding'
  | 'install-covered'
  | 'install-opening'
  | 'install-settling'
  | 'eject-retracting'
  | 'eject-repacking'
  | 'eject-covered'
  | 'eject-docking'
  | 'eject-settling'

interface QuestPackageTransitionProps {
  direction: 'install' | 'eject'
  sourceRect: DOMRect
  reducedMotion: boolean
  onPhaseChange: (phase: QuestPackageTransitionPhase) => void
  onCovered: () => void
  onComplete: () => void
}

function visibleAnchorRect(name: 'menu'): DOMRect | null {
  const anchors = [...document.querySelectorAll<HTMLElement>(`[data-quests-transition-anchor="${name}"]`)]
  const anchor = anchors.find(element => {
    const rect = element.getBoundingClientRect()
    const style = window.getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
  })
  return anchor?.getBoundingClientRect() ?? null
}

export function measureQuestTransitionAnchor(name: 'menu' | 'catalog'): DOMRect | null {
  const anchors = [...document.querySelectorAll<HTMLElement>(`[data-quests-transition-anchor="${name}"]`)]
  const anchor = anchors.find(element => {
    const rect = element.getBoundingClientRect()
    const style = window.getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
  })
  return anchor?.getBoundingClientRect() ?? null
}

export default function QuestPackageTransition({
  direction,
  sourceRect,
  reducedMotion,
  onPhaseChange,
  onCovered,
  onComplete,
}: QuestPackageTransitionProps) {
  const initialPhase: QuestPackageTransitionPhase = direction === 'install' ? 'install-confirming' : 'eject-retracting'
  const [phase, setPhase] = useState<QuestPackageTransitionPhase>(initialPhase)
  const [dockRect, setDockRect] = useState<DOMRect | null>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timers: number[] = []
    const schedule = (delay: number, nextPhase: QuestPackageTransitionPhase, callback?: () => void) => {
      timers.push(window.setTimeout(() => {
        setPhase(nextPhase)
        onPhaseChange(nextPhase)
        callback?.()
      }, delay))
    }

    onPhaseChange(initialPhase)
    if (reducedMotion) {
      schedule(40, direction === 'install' ? 'install-covered' : 'eject-covered', onCovered)
      schedule(110, direction === 'install' ? 'install-settling' : 'eject-settling', onComplete)
    } else if (direction === 'install') {
      schedule(100, 'install-detaching')
      schedule(250, 'install-expanding')
      schedule(560, 'install-covered', onCovered)
      schedule(610, 'install-opening')
      schedule(930, 'install-settling')
      schedule(1040, 'install-settling', onComplete)
    } else {
      schedule(130, 'eject-repacking')
      schedule(440, 'eject-covered', () => {
        onCovered()
        requestAnimationFrame(() => setDockRect(visibleAnchorRect('menu')))
      })
      schedule(500, 'eject-docking')
      schedule(790, 'eject-settling')
      schedule(900, 'eject-settling', onComplete)
    }

    return () => {
      timers.forEach(timer => window.clearTimeout(timer))
      document.body.style.overflow = previousOverflow
    }
  }, [direction, initialPhase, onComplete, onCovered, onPhaseChange, reducedMotion])

  const targetRect = direction === 'eject' && dockRect ? dockRect : sourceRect
  const style = useMemo(() => ({
    '--qpt-x': `${targetRect.left}px`,
    '--qpt-y': `${targetRect.top}px`,
    '--qpt-sx': String(Math.max(targetRect.width / window.innerWidth, 0.01)),
    '--qpt-sy': String(Math.max(targetRect.height / window.innerHeight, 0.01)),
  }) as CSSProperties, [targetRect])

  return createPortal(
    <div
      className={`qpt qpt--${phase}${reducedMotion ? ' qpt--reduced' : ''}`}
      data-quests-transition-phase={phase}
      aria-hidden="true"
    >
      <div className="qpt-shell" style={style}>
        <div className="qpt-panel qpt-panel--left" />
        <div className="qpt-panel qpt-panel--right" />
        <div className="qpt-paper" />
        <div className="qpt-label">
          <span>{direction === 'install' ? 'QUEST PACKAGE' : 'PACKAGE EJECT'}</span>
          <strong>{direction === 'install' ? 'INSTALLING BUILD LIBRARY' : 'RETURNING TO LIBRARY'}</strong>
        </div>
        <div className="qpt-index">04</div>
      </div>

      <style>{`
        .qpt {
          position: fixed;
          inset: 0;
          z-index: 10000;
          overflow: hidden;
          pointer-events: auto;
          cursor: wait;
        }
        .qpt-shell {
          position: absolute;
          inset: 0;
          overflow: hidden;
          transform-origin: left top;
          transform: translate(var(--qpt-x), var(--qpt-y)) scale(var(--qpt-sx), var(--qpt-sy));
          background: var(--color-blue-500);
          border: 5px solid var(--color-paper-50);
          box-shadow: 14px 14px 0 var(--color-yellow-400), 20px 20px 0 var(--color-ink-950);
          will-change: transform;
        }
        .qpt-panel { position: absolute; inset-block: 0; width: 50.1%; }
        .qpt-panel--left { left: 0; background: var(--color-blue-500); border-right: 5px solid var(--color-paper-50); }
        .qpt-panel--right { right: 0; background: var(--color-ink-950); }
        .qpt-paper {
          position: absolute;
          inset: 13% 12% 16%;
          border: 5px solid var(--color-ink-950);
          background: var(--color-paper-100);
          box-shadow: 12px 12px 0 var(--color-pink-500);
        }
        .qpt-label {
          position: absolute;
          left: 8%;
          top: 8%;
          display: grid;
          gap: 5px;
          padding: 10px 12px;
          border: 3px solid var(--color-ink-950);
          background: var(--color-yellow-400);
          color: var(--color-ink-950);
          font-family: var(--font-mono);
          text-transform: uppercase;
        }
        .qpt-label span { font-size: 0.5625rem; letter-spacing: 0.1em; }
        .qpt-label strong { font-size: 0.75rem; letter-spacing: 0.06em; }
        .qpt-index {
          position: absolute;
          right: 7%;
          bottom: 2%;
          color: var(--color-yellow-400);
          font-family: var(--font-display);
          font-size: clamp(7rem, 21vw, 20rem);
          font-weight: 900;
          line-height: 0.8;
        }
        .qpt--install-confirming .qpt-shell,
        .qpt--eject-retracting .qpt-shell { opacity: 0; }
        .qpt--install-detaching .qpt-shell { animation: qpt-detach 150ms var(--ease-overshoot) both; }
        .qpt--install-expanding .qpt-shell,
        .qpt--eject-repacking .qpt-shell { animation: qpt-cover 310ms var(--ease-hard-exit) both; }
        .qpt--install-covered .qpt-shell,
        .qpt--eject-covered .qpt-shell { transform: none; }
        .qpt--install-opening .qpt-shell { transform: none; background: transparent; border-color: transparent; box-shadow: none; }
        .qpt--install-opening .qpt-panel--left { animation: qpt-open-left 320ms var(--ease-hard-exit) both; }
        .qpt--install-opening .qpt-panel--right { animation: qpt-open-right 320ms var(--ease-hard-exit) both; }
        .qpt--install-opening .qpt-paper,
        .qpt--install-opening .qpt-label,
        .qpt--install-opening .qpt-index { animation: qpt-open-paper 300ms var(--ease-hard-exit) both; }
        .qpt--install-settling .qpt-shell { opacity: 0; pointer-events: none; }
        .qpt--eject-docking .qpt-shell { animation: qpt-dock 300ms var(--ease-settle) both; }
        .qpt--eject-settling .qpt-shell { transform: translate(var(--qpt-x), var(--qpt-y)) scale(var(--qpt-sx), var(--qpt-sy)); opacity: 0; transition: opacity 100ms linear; }
        .qpt--reduced .qpt-shell { animation: none !important; transition-duration: 0ms !important; }
        .qpt--reduced.qpt--install-covered .qpt-shell,
        .qpt--reduced.qpt--eject-covered .qpt-shell { transform: none; opacity: 1; }
        .qpt--reduced.qpt--install-settling .qpt-shell,
        .qpt--reduced.qpt--eject-settling .qpt-shell { opacity: 0; }
        @keyframes qpt-detach {
          from { transform: translate(var(--qpt-x), var(--qpt-y)) scale(var(--qpt-sx), var(--qpt-sy)); }
          to { transform: translate(calc(var(--qpt-x) - 8px), calc(var(--qpt-y) - 8px)) scale(calc(var(--qpt-sx) * 1.04), calc(var(--qpt-sy) * 1.04)) rotate(-2deg); }
        }
        @keyframes qpt-cover {
          from { transform: translate(var(--qpt-x), var(--qpt-y)) scale(var(--qpt-sx), var(--qpt-sy)) rotate(-2deg); }
          82% { transform: scale(1.025); }
          to { transform: none; }
        }
        @keyframes qpt-open-left { to { transform: translateX(-103%); } }
        @keyframes qpt-open-right { to { transform: translateX(103%); } }
        @keyframes qpt-open-paper { to { transform: translateY(-18px) scale(1.03); opacity: 0; } }
        @keyframes qpt-dock {
          from { transform: none; }
          85% { transform: translate(var(--qpt-x), var(--qpt-y)) scale(calc(var(--qpt-sx) * 0.97), calc(var(--qpt-sy) * 0.97)); }
          to { transform: translate(var(--qpt-x), var(--qpt-y)) scale(var(--qpt-sx), var(--qpt-sy)); }
        }
        @media (max-width: 700px) {
          .qpt-shell { box-shadow: 8px 8px 0 var(--color-yellow-400), 12px 12px 0 var(--color-ink-950); }
          .qpt-paper { inset: 10% 8% 14%; box-shadow: 7px 7px 0 var(--color-pink-500); }
          .qpt-label { left: 7%; top: 6%; }
        }
      `}</style>
    </div>,
    document.body,
  )
}
