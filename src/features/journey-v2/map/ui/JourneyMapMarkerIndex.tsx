import type { MutableRefObject } from 'react'
import type { JourneyMapCategoryFilter, JourneyMapEntry } from '../types/journeyMap'
import JourneyMapFilters from './JourneyMapFilters'

type JourneyMapMarkerIndexProps = {
  entries: readonly JourneyMapEntry[]
  allEntries?: readonly JourneyMapEntry[]
  selectedEntryId: string | null
  interactionEnabled?: boolean
  activeCategory?: JourneyMapCategoryFilter
  filtersDisabled?: boolean
  indexRefs?: MutableRefObject<Map<string, HTMLButtonElement>>
  onSelect?: (id: string, locked: boolean) => void
  onActivate?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewEnter?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewLeave?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewFocus?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewBlur?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onCategoryChange?: (category: JourneyMapCategoryFilter) => void
  transitionKey?: string
}

export default function JourneyMapMarkerIndex(props: JourneyMapMarkerIndexProps) {
  const index = (
    <nav className="journey-v2-map__index" data-integrated={props.interactionEnabled || undefined} aria-label="Map marker index">
      <div className="journey-v2-map__index-heading">
        <span>MARKER INDEX</span>
        <span>{String(props.entries.length).padStart(2, '0')} RECORDS</span>
      </div>
      <div className="journey-v2-map__index-track">
        {props.entries.map((entry) => {
          const locked = entry.status === 'locked'
          const current = entry.status === 'current'
          const selected = props.selectedEntryId === entry.id
          return (
            <button
              ref={(node) => {
                if (!props.indexRefs) return
                if (node) props.indexRefs.current.set(entry.id, node)
                else {
                  const current = props.indexRefs.current.get(entry.id)
                  if (!current?.isConnected) props.indexRefs.current.delete(entry.id)
                }
              }}
              key={`${props.transitionKey ?? 'all'}-${entry.id}`}
              type="button"
              className="journey-v2-map__index-item"
              data-selected={selected || undefined}
              data-current={current || undefined}
              data-locked={locked || undefined}
              aria-pressed={locked ? undefined : selected}
              aria-disabled={locked || undefined}
              onClick={(event) => {
                if (props.interactionEnabled) props.onActivate?.(entry, event.currentTarget)
                else props.onSelect?.(entry.id, locked)
              }}
              onPointerEnter={(event) => props.onPreviewEnter?.(entry, event.currentTarget)}
              onPointerLeave={(event) => props.onPreviewLeave?.(entry, event.currentTarget)}
              onFocus={(event) => props.onPreviewFocus?.(entry, event.currentTarget)}
              onBlur={(event) => props.onPreviewBlur?.(entry, event.currentTarget)}
            >
              <span className="journey-v2-map__index-code">{entry.signalCode}</span>
              <span className="journey-v2-map__index-copy">
                <strong>{entry.shortTitle ?? entry.title}</strong>
                <small>{entry.category}</small>
              </span>
              {(current || locked) && <span className="journey-v2-map__index-state">{current ? 'CURRENT' : 'LOCKED'}</span>}
            </button>
          )
        })}
      </div>
    </nav>
  )

  if (!props.interactionEnabled || !props.activeCategory || !props.onCategoryChange) return index

  return (
    <div className="journey-v2-map__index-surface">
      <JourneyMapFilters
        entries={props.allEntries ?? props.entries}
        activeCategory={props.activeCategory}
        disabled={props.filtersDisabled ?? false}
        onChange={props.onCategoryChange}
      />
      {index}
    </div>
  )
}
