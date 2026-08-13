import type { JourneyStation } from '../../types/journey'

type JourneyDistrictClosingProps = {
  station: JourneyStation
  onBackToStation: () => void
  onBackToRegion: () => void
}

export default function JourneyDistrictClosing({ station, onBackToStation, onBackToRegion }: JourneyDistrictClosingProps) {
  const progressNote = station.summary.find(entry => entry.toLowerCase().includes('still in progress'))
  const displayStatus = progressNote ? 'DEGREE IN PROGRESS' : station.status.toUpperCase()

  return (
    <footer className="journey-district-closing">
      <div>
        <span>END OF DISTRICT RECORD / STATION {station.index}</span>
        <h2>{station.title}</h2>
        <p>{station.period} / {displayStatus}</p>
      </div>
      <div className="journey-district-closing__actions">
        <button type="button" onClick={onBackToStation}>BACK TO STATION</button>
        <button type="button" onClick={onBackToRegion}>BACK TO REGION</button>
      </div>
    </footer>
  )
}
