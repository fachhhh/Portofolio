import { journeyMapDistricts } from '../data/journeyMapDistricts'
import type { JourneyMapEntry } from '../types/journeyMap'

export default function JourneyEntryMetadata({ entry }: { entry: JourneyMapEntry }) {
  const district = journeyMapDistricts.find((candidate) => candidate.id === entry.districtId)
  const recordStatus = entry.status === 'completed' ? 'AVAILABLE' : entry.status.toUpperCase()
  return (
    <aside className="journey-v2-map__metadata" aria-label="Record metadata">
      <dl>
        <div><dt>RECORD</dt><dd>SIGNAL {entry.signalCode}</dd></div>
        <div><dt>CATEGORY</dt><dd>{entry.category}</dd></div>
        <div><dt>PERIOD</dt><dd>{entry.period}</dd></div>
        <div><dt>CONTEXT</dt><dd>{entry.role ?? entry.organization ?? 'NOT SPECIFIED'}</dd></div>
        <div><dt>DISTRICT</dt><dd>{district?.label ?? 'UNMAPPED'}</dd></div>
        <div><dt>RECORD STATUS</dt><dd>{recordStatus}</dd></div>
        <div><dt>MEDIA</dt><dd>{String(entry.media.length).padStart(2, '0')} RECORD PLATES</dd></div>
      </dl>
    </aside>
  )
}
