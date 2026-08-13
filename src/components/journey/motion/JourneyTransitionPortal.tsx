import { useMemo, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import type { JourneyMotionActiveState, JourneyMotionState } from '../../../types/journeyMotion'
import JourneyRouteTrace from './JourneyRouteTrace'
import './journeyMotion.css'

type JourneyTransitionPortalProps = { state: JourneyMotionState }

function motionStyle(state: JourneyMotionActiveState): CSSProperties {
  const source = state.sourceRect
  const destination = state.destinationRect ?? source
  return {
    '--jm-x': `${source.left}px`,
    '--jm-y': `${source.top}px`,
    '--jm-w': `${source.width}px`,
    '--jm-h': `${source.height}px`,
    '--jm-right-gap': `${Math.max(0, source.viewportWidth - source.right)}px`,
    '--jm-bottom-gap': `${Math.max(0, source.viewportHeight - source.bottom)}px`,
    '--jm-dx': `${destination.left}px`,
    '--jm-dy': `${destination.top}px`,
    '--jm-dsx': String(Math.max(destination.width / source.viewportWidth, 0.01)),
    '--jm-dsy': String(Math.max(destination.height / source.viewportHeight, 0.01)),
  } as CSSProperties
}

export default function JourneyTransitionPortal({ state }: JourneyTransitionPortalProps) {
  const style = useMemo(() => state.type === 'idle' ? undefined : motionStyle(state), [state])
  if (state.type === 'idle') return null

  const ticketMotion = state.type === 'menu-to-journey' || state.type === 'journey-to-menu'
  const stationMotion = state.type === 'region-to-station' || state.type === 'station-to-region' || state.type === 'station-transfer'
  const districtMotion = state.type === 'station-to-district' || state.type === 'district-to-station' || state.type === 'district-to-region'

  return createPortal(
    <div
      className="journey-motion-portal"
      data-journey-motion-overlay
      data-motion-type={state.type}
      data-motion-phase={state.phase}
      data-motion-reduced={state.reducedMotion || undefined}
      data-motion-committed={state.committed || undefined}
      data-direction={state.direction}
      data-accent={state.accent}
      style={style}
      aria-hidden="true"
    >
      {!state.reducedMotion && <JourneyRouteTrace state={state} />}

      <div className="journey-motion-anchor-frame">
        <span className="journey-motion-anchor-frame__code">{state.routeCode}</span>
        <strong>{state.label}</strong>
        <i className="journey-motion-anchor-frame__node" />
      </div>

      {ticketMotion && (
        <div className="journey-motion-ticket">
          <span>ROUTE ARCHIVE / {state.routeCode}</span>
          <strong>{state.type === 'menu-to-journey' ? 'JOURNEY ENTRY' : 'RETURN TO NAVIGATION'}</strong>
          <i className="journey-motion-ticket__punch" />
          <small>{state.type === 'menu-to-journey' ? 'TICKET PUNCH / ROUTE TRACE' : 'ROUTE RETRACE / TICKET RETURN'}</small>
        </div>
      )}

      {stationMotion && (
        <div className="journey-motion-transfer-sign">
          <span>{state.type === 'station-transfer' ? 'LINE TRANSFER' : 'STATION ARRIVAL'}</span>
          <strong>{state.label}</strong>
          <i>{state.direction === 'previous' ? '&lt;-' : '-&gt;'}</i>
        </div>
      )}

      {districtMotion && (
        <div className="journey-motion-archive-mark">
          <span>CHAPTER DISTRICT</span>
          <strong>{state.label}</strong>
          <i>{state.artifactId ? 'REGISTERED PLATE' : 'GENERATED ARCHIVE PLATE'}</i>
        </div>
      )}

      {state.type !== 'station-transfer' && (
        <div className="journey-motion-cover">
          <div className="journey-motion-cover__panel journey-motion-cover__panel--a" />
          <div className="journey-motion-cover__panel journey-motion-cover__panel--b" />
          <div className="journey-motion-cover__registration">
            <span>{state.routeCode}</span><strong>{state.label}</strong>
          </div>
        </div>
      )}
    </div>,
    document.body,
  )
}
