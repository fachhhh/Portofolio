import type { JourneyEra, JourneyStation } from '../../types/journey'

type JourneyStationHeaderProps = {
  era: JourneyEra
  station: JourneyStation
}

export default function JourneyStationHeader({ era, station }: JourneyStationHeaderProps) {
  const progressNote = station.summary.find(entry => entry.toLowerCase().includes('still in progress'))
  const displayStatus = progressNote ? 'DEGREE IN PROGRESS' : station.status.toUpperCase()
  const isCurrent = station.status === 'current'

  return (
    <header className="journey-station-header" data-accent={station.accent}>
      <div className="journey-station-header__route">
        <span>ROUTE STOP / {station.index}</span>
        <span>REGION {era.index} / {era.title}</span>
        <span>{station.importance.toUpperCase()} STATION</span>
      </div>
      <div className="journey-station-header__identity">
        <strong aria-hidden="true">{station.index}</strong>
        <div>
          {isCurrent && <p className="journey-station-header__current">YOU ARE HERE / CURRENT STOP</p>}
          <h1 id="journey-station-heading" tabIndex={-1}>{station.title}</h1>
          <p className="journey-station-header__subtitle">{station.subtitle}</p>
        </div>
      </div>
      <div className="journey-station-header__band">
        <span>{station.period}</span>
        <span>{displayStatus}</span>
        <span>{station.role ?? 'STATION CONTEXT RECORDED'}</span>
      </div>
      {progressNote && <p className="journey-station-header__progress">{progressNote}</p>}
    </header>
  )
}
