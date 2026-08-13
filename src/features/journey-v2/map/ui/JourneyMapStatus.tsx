import type { JourneyMapEntry } from '../types/journeyMap'

type JourneyMapStatusProps = {
  selectedEntry: JourneyMapEntry | null
  markerCount: number
}

export default function JourneyMapStatus({ selectedEntry, markerCount }: JourneyMapStatusProps) {
  return (
    <section className="journey-v2-map__status" aria-label="Map selection status">
      <span>{String(markerCount).padStart(2, '0')} MARKERS</span>
      <span className="journey-v2-map__status-divider" aria-hidden="true" />
      <span>SELECTED</span>
      <strong>{selectedEntry?.shortTitle ?? selectedEntry?.title ?? 'NONE'}</strong>
      {selectedEntry?.status === 'current' && <em>CURRENT</em>}
    </section>
  )
}
