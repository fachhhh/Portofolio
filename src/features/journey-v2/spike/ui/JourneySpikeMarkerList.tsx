import type { JourneySpikeEntry, JourneySpikeEntryId } from '../data/journeySpikeEntries'

type JourneySpikeMarkerListProps = {
  entries: readonly JourneySpikeEntry[]
  selectedId: JourneySpikeEntryId | null
  onSelect: (id: JourneySpikeEntryId) => void
  onOpen: (id: JourneySpikeEntryId) => void
}

export default function JourneySpikeMarkerList({ entries, selectedId, onSelect, onOpen }: JourneySpikeMarkerListProps) {
  return (
    <nav className="jv2-marker-list" aria-label="Synthetic map records">
      {entries.map((entry) => {
        const selected = selectedId === entry.id
        return (
          <button
            type="button"
            key={entry.id}
            className={selected ? 'is-selected' : ''}
            aria-pressed={selected}
            onClick={() => selected ? onOpen(entry.id) : onSelect(entry.id)}
          >
            <span>{entry.code}</span>
            <strong>{entry.title}</strong>
            <small>{selected ? 'OPEN' : entry.category.replace('SYNTHETIC ', '')}</small>
          </button>
        )
      })}
    </nav>
  )
}
