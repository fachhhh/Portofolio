import type { JourneyStation } from '../../types/journey'

type JourneyStationNavigatorProps = {
  previous?: JourneyStation
  next?: JourneyStation
  onNavigate: (stationId: string, direction: 'previous' | 'next') => void
  disabled?: boolean
}

type StationDirectionProps = {
  label: 'PREVIOUS STOP' | 'NEXT STOP'
  station?: JourneyStation
  direction: 'previous' | 'next'
  onNavigate: JourneyStationNavigatorProps['onNavigate']
  disabled: boolean
}

function StationDirection({ label, station, direction, onNavigate, disabled }: StationDirectionProps) {
  return (
    <button
      type="button"
      className="journey-station-direction"
      data-direction={direction}
      disabled={disabled || !station}
      onClick={() => station && onNavigate(station.id, direction)}
    >
      <span>{label}</span>
      {station ? (
        <>
          <strong>{station.index} / {station.title}</strong>
          <small>{station.period}</small>
        </>
      ) : (
        <strong>ROUTE BOUNDARY</strong>
      )}
    </button>
  )
}

export default function JourneyStationNavigator({ previous, next, onNavigate, disabled = false }: JourneyStationNavigatorProps) {
  return (
    <nav className="journey-station-navigator" aria-label="Stations in this region">
      <StationDirection label="PREVIOUS STOP" station={previous} direction="previous" onNavigate={onNavigate} disabled={disabled} />
      <div className="journey-station-navigator__line" aria-hidden="true"><span /></div>
      <StationDirection label="NEXT STOP" station={next} direction="next" onNavigate={onNavigate} disabled={disabled} />
    </nav>
  )
}
