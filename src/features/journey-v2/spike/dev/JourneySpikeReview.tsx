import type { JourneySpikeEntry, JourneySpikeEntryId } from '../data/journeySpikeEntries'
import type { JourneySpikeRenderPreference } from '../state/useJourneySpikeState'

type JourneySpikeReviewProps = {
  entries: readonly JourneySpikeEntry[]
  renderPreference: JourneySpikeRenderPreference
  renderLabel: string
  webglCapable: boolean
  reducedMotion: boolean
  hoveredId: JourneySpikeEntryId | null
  focusedId: JourneySpikeEntryId | null
  selectedId: JourneySpikeEntryId | null
  activeMediaIndex: number
  modalOpen: boolean
  cameraSignature: string
  onMode: (mode: JourneySpikeRenderPreference) => void
  onReset: () => void
  onOpen: (id: JourneySpikeEntryId) => void
  onClose: () => void
  onSimulateFailure: () => void
}

export default function JourneySpikeReview(props: JourneySpikeReviewProps) {
  return (
    <details className="jv2-review">
      <summary>SPIKE REVIEW</summary>
      <div className="jv2-review__controls">
        <button type="button" onClick={() => props.onMode('webgl')} aria-pressed={props.renderPreference === 'webgl'}>WEBGL MODE</button>
        <button type="button" onClick={() => props.onMode('fallback')} aria-pressed={props.renderPreference === 'fallback'}>STATIC FALLBACK</button>
        <button type="button" onClick={props.onReset}>RESET VIEW</button>
        {props.entries.map((entry) => (
          <button type="button" key={entry.id} onClick={() => props.onOpen(entry.id)}>OPEN {entry.title}</button>
        ))}
        <button type="button" onClick={props.onClose} disabled={!props.modalOpen}>CLOSE MODAL</button>
        <button type="button" onClick={props.onSimulateFailure}>SIMULATE WEBGL FAILURE</button>
      </div>
      <dl className="jv2-review__status">
        <div><dt>CAPABILITY</dt><dd>{props.webglCapable ? 'WEBGL AVAILABLE' : 'WEBGL UNAVAILABLE'}</dd></div>
        <div><dt>RENDER</dt><dd>{props.renderLabel}</dd></div>
        <div><dt>MOTION</dt><dd>{props.reducedMotion ? 'REDUCED' : 'NORMAL'}</dd></div>
        <div><dt>HOVER</dt><dd>{props.hoveredId ?? 'NONE'}</dd></div>
        <div><dt>FOCUS</dt><dd>{props.focusedId ?? 'NONE'}</dd></div>
        <div><dt>SELECTED</dt><dd>{props.selectedId ?? 'NONE'}</dd></div>
        <div><dt>MEDIA</dt><dd>{props.activeMediaIndex + 1} / 4</dd></div>
        <div><dt>CAMERA</dt><dd>{props.cameraSignature}</dd></div>
      </dl>
    </details>
  )
}
