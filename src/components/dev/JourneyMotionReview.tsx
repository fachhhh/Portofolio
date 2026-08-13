import { useState } from 'react'
import type { JourneyMotionReviewAction, JourneyMotionState } from '../../types/journeyMotion'

type JourneyMotionReviewProps = {
  state: JourneyMotionState
  inputLocked: boolean
  overlayMounted: boolean
  bodyLocked: boolean
  onTrigger: (action: JourneyMotionReviewAction) => void
}

const actions: Array<[JourneyMotionReviewAction, string]> = [
  ['menu-to-journey', 'MENU -> JOURNEY'],
  ['journey-to-menu', 'JOURNEY -> MENU'],
  ['world-to-region', 'WORLD -> REGION'],
  ['region-to-world', 'REGION -> WORLD'],
  ['region-to-station', 'REGION -> STATION'],
  ['station-to-region', 'STATION -> REGION'],
  ['station-transfer-previous', 'TRANSFER PREVIOUS'],
  ['station-transfer-next', 'TRANSFER NEXT'],
  ['station-to-district', 'STATION -> DISTRICT'],
  ['district-to-station', 'DISTRICT -> STATION'],
  ['district-to-region', 'DISTRICT -> REGION'],
]

export default function JourneyMotionReview({ state, inputLocked, overlayMounted, bodyLocked, onTrigger }: JourneyMotionReviewProps) {
  const [open, setOpen] = useState(false)
  const phase = state.type === 'idle' ? 'idle' : state.phase

  return (
    <aside className="journey-motion-review" data-open={open || undefined} aria-label="Journey Motion Review">
      <button type="button" className="journey-motion-review__toggle" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        MOTION
      </button>
      {open && (
        <div className="journey-motion-review__panel">
          <header><strong>JOURNEY MOTION REVIEW</strong><span>DEVELOPMENT ONLY</span></header>
          <dl>
            <div><dt>STATE</dt><dd>{state.type}</dd></div>
            <div><dt>PHASE</dt><dd>{phase}</dd></div>
            <div><dt>INPUT LOCK</dt><dd>{inputLocked ? 'LOCKED' : 'OPEN'}</dd></div>
            <div><dt>OVERLAY</dt><dd>{overlayMounted ? 'MOUNTED' : 'CLEAR'}</dd></div>
            <div><dt>BODY LOCK</dt><dd>{bodyLocked ? 'LOCKED' : 'CLEAR'}</dd></div>
          </dl>
          <div className="journey-motion-review__actions">
            {actions.map(([action, label]) => (
              <button key={action} type="button" disabled={inputLocked} onClick={() => onTrigger(action)}>{label}</button>
            ))}
          </div>
          <small>Internal actions run only from their valid hierarchy level.</small>
        </div>
      )}
      <style>{`
        .journey-motion-review { position: fixed; left: 12px; bottom: 12px; z-index: 12000; font-family: var(--font-mono); }
        .journey-motion-review__toggle { min-width: 72px; min-height: 44px; border: 2px solid var(--color-green-400); border-radius: 0; background: var(--color-ink-950); color: var(--color-green-400); font: 700 0.625rem var(--font-mono); cursor: pointer; }
        .journey-motion-review__panel { width: min(420px, calc(100vw - 24px)); max-height: min(680px, calc(100vh - 68px)); overflow: auto; margin-bottom: 8px; padding: 14px; border: 3px solid var(--color-paper-50); background: var(--color-ink-950); color: var(--color-paper-50); box-shadow: 7px 7px 0 var(--color-green-400); }
        .journey-motion-review[data-open] { display: flex; flex-direction: column-reverse; }
        .journey-motion-review__panel header { display: flex; justify-content: space-between; gap: 12px; padding-bottom: 10px; border-bottom: 2px solid var(--color-green-400); font-size: 0.625rem; letter-spacing: 0; }
        .journey-motion-review__panel header span { color: var(--color-yellow-400); }
        .journey-motion-review__panel dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 10px 0; }
        .journey-motion-review__panel dl div { padding: 7px; border: 1px solid var(--color-ink-700); }
        .journey-motion-review__panel dt { color: var(--color-paper-300); font-size: 0.5rem; }
        .journey-motion-review__panel dd { margin: 3px 0 0; overflow-wrap: anywhere; color: var(--color-yellow-400); font-size: 0.625rem; }
        .journey-motion-review__actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; }
        .journey-motion-review__actions button { min-height: 44px; border: 1px solid var(--color-paper-300); border-radius: 0; background: var(--color-ink-900); color: var(--color-paper-50); font: 700 0.5625rem var(--font-mono); text-align: left; cursor: pointer; }
        .journey-motion-review__actions button:disabled { color: var(--color-ink-700); cursor: not-allowed; }
        .journey-motion-review__panel small { display: block; margin-top: 10px; color: var(--color-paper-300); font-size: 0.5625rem; }
        @media (max-width: 520px) { .journey-motion-review__actions, .journey-motion-review__panel dl { grid-template-columns: 1fr; } }
      `}</style>
    </aside>
  )
}
