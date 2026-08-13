import type { JourneyEra, JourneyStation } from '../../types/journey'

type JourneyDistrictHeaderProps = {
  era: JourneyEra
  station: JourneyStation
  artifactCount: number
  subStopCount: number
  archiveStatus: string
}

export default function JourneyDistrictHeader({
  era,
  station,
  artifactCount,
  subStopCount,
  archiveStatus,
}: JourneyDistrictHeaderProps) {
  const progressNote = station.summary.find(entry => entry.toLowerCase().includes('still in progress'))
  const displayStatus = progressNote ? 'DEGREE IN PROGRESS' : station.status.toUpperCase()

  return (
    <header className="journey-district-header">
      <div className="journey-district-header__route">
        <span>CHAPTER DISTRICT / ROUTE ARCHIVE</span>
        <span>REGION {era.index} / STATION {station.index}</span>
        <span>{archiveStatus}</span>
      </div>
      <div className="journey-district-header__identity">
        <span aria-hidden="true">{station.index}</span>
        <div>
          {station.status === 'current' && <p>YOU ARE HERE / CURRENT DISTRICT</p>}
          <h1 id="journey-district-heading" tabIndex={-1}>{station.title}</h1>
          <strong>{station.subtitle}</strong>
        </div>
      </div>
      <dl className="journey-district-header__facts">
        <div><dt>REGION</dt><dd>{era.title}</dd></div>
        <div><dt>PERIOD</dt><dd>{station.period}</dd></div>
        <div><dt>STATUS</dt><dd>{displayStatus}</dd></div>
        <div><dt>CONTEXT</dt><dd>{station.role ?? station.subtitle}</dd></div>
        <div><dt>ARTIFACTS</dt><dd>{artifactCount}</dd></div>
        <div><dt>SUB-STOPS</dt><dd>{subStopCount}</dd></div>
      </dl>
    </header>
  )
}
