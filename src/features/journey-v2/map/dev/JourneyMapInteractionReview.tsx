import type {
  JourneyMapCategoryFilter,
  JourneyMapEntry,
  JourneyMapInteractionState,
  JourneyMapRenderMode,
} from '../types/journeyMap'

type JourneyMapInteractionReviewProps = {
  entries: readonly JourneyMapEntry[]
  state: JourneyMapInteractionState
  actualRenderMode: JourneyMapRenderMode
  reducedMotion: boolean
  cameraSignature: string
  onMode: (mode: JourneyMapRenderMode) => void
  onReset: () => void
  onCategory: (category: JourneyMapCategoryFilter) => void
  onSelect: (id: string) => void
  onOpen: (id: string, trigger: HTMLButtonElement) => void
  onClose: () => void
  onSimulateFailure: () => void
}

const filters: JourneyMapCategoryFilter[] = ['all', 'organization', 'event', 'milestone', 'exploration']

export default function JourneyMapInteractionReview(props: JourneyMapInteractionReviewProps) {
  return (
    <details className="journey-v2-map__review journey-v2-map__review--interaction">
      <summary>J-V2 INTERACT REVIEW</summary>
      <div className="journey-v2-map__review-controls">
        <button type="button" data-active={props.actualRenderMode === 'webgl' || undefined} onClick={() => props.onMode('webgl')}>WEBGL</button>
        <button type="button" data-active={props.actualRenderMode === 'fallback' || undefined} onClick={() => props.onMode('fallback')}>STATIC FALLBACK</button>
        <button type="button" onClick={props.onReset}>RESET VIEW</button>
        <button type="button" onClick={props.onClose}>CLOSE MODAL</button>
        <button type="button" onClick={props.onSimulateFailure}>SIMULATE WEBGL FAILURE</button>
      </div>
      <div className="journey-v2-map__review-controls">
        {filters.map((filter) => (
          <button key={filter} type="button" data-active={props.state.activeCategory === filter || undefined} disabled={props.state.modalOpen} onClick={() => props.onCategory(filter)}>
            {filter.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="journey-v2-map__review-controls journey-v2-map__review-controls--entries">
        {props.entries.map((entry) => (
          <button key={`select-${entry.id}`} type="button" onClick={() => props.onSelect(entry.id)}>SELECT {entry.signalCode}</button>
        ))}
      </div>
      <div className="journey-v2-map__review-controls journey-v2-map__review-controls--entries">
        {props.entries.map((entry) => (
          <button
            key={`open-${entry.id}`}
            type="button"
            aria-disabled={entry.status === 'locked' || undefined}
            onClick={(event) => props.onOpen(entry.id, event.currentTarget)}
          >
            {entry.status === 'locked' ? `ATTEMPT LOCKED ${entry.signalCode}` : `OPEN ${entry.signalCode}`}
          </button>
        ))}
      </div>
      <dl>
        <div><dt>HOVERED</dt><dd>{props.state.hoveredEntryId ?? 'NONE'}</dd></div>
        <div><dt>FOCUSED</dt><dd>{props.state.focusedEntryId ?? 'NONE'}</dd></div>
        <div><dt>SELECTED</dt><dd>{props.state.selectedEntryId ?? 'NONE'}</dd></div>
        <div><dt>FILTER</dt><dd>{props.state.activeCategory}</dd></div>
        <div><dt>MODAL</dt><dd>{String(props.state.modalOpen)}</dd></div>
        <div><dt>MEDIA</dt><dd>{props.state.activeMediaIndex}</dd></div>
        <div><dt>MOBILE PREVIEW</dt><dd>{props.state.mobilePreviewEntryId ?? 'NONE'}</dd></div>
        <div><dt>TRIGGER</dt><dd>{props.state.lastTriggerType ?? 'NONE'}</dd></div>
        <div><dt>RENDER</dt><dd>{props.actualRenderMode}</dd></div>
        <div><dt>MOTION</dt><dd>{props.reducedMotion ? 'REDUCED' : 'STANDARD'}</dd></div>
        <div><dt>CAMERA</dt><dd data-review="camera">{props.cameraSignature}</dd></div>
      </dl>
    </details>
  )
}
