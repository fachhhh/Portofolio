import type { JourneyMapEntry, JourneyMapRenderMode } from '../types/journeyMap'

type JourneyMapFoundationReviewProps = {
  entries: readonly JourneyMapEntry[]
  selectedEntryId: string | null
  renderMode: JourneyMapRenderMode
  webglCapable: boolean
  webglReady: boolean
  reducedMotion: boolean
  cameraPreset: string
  cameraSignature: string
  onMode: (mode: JourneyMapRenderMode) => void
  onSelect: (id: string, locked: boolean) => void
  onClear: () => void
  onReset: () => void
  onSimulateFailure: () => void
}

export default function JourneyMapFoundationReview(props: JourneyMapFoundationReviewProps) {
  const current = props.entries.find((entry) => entry.status === 'current')
  const locked = props.entries.find((entry) => entry.status === 'locked')
  return (
    <details className="journey-v2-map__review">
      <summary>J-V2 MAP REVIEW</summary>
      <div className="journey-v2-map__review-controls">
        <button type="button" data-active={props.renderMode === 'webgl' || undefined} onClick={() => props.onMode('webgl')}>WEBGL</button>
        <button type="button" data-active={props.renderMode === 'fallback' || undefined} onClick={() => props.onMode('fallback')}>STATIC FALLBACK</button>
        <button type="button" onClick={props.onReset}>RESET VIEW</button>
        <button type="button" onClick={props.onClear}>CLEAR SELECTION</button>
        <button type="button" onClick={props.onSimulateFailure}>SIMULATE WEBGL FAILURE</button>
      </div>
      <div className="journey-v2-map__review-controls journey-v2-map__review-controls--entries">
        {props.entries.map((entry) => (
          <button key={entry.id} type="button" aria-disabled={entry.status === 'locked' || undefined} onClick={() => props.onSelect(entry.id, entry.status === 'locked')}>
            SELECT {entry.signalCode}
          </button>
        ))}
      </div>
      <dl>
        <div><dt>RENDER</dt><dd>{props.renderMode}</dd></div>
        <div><dt>WEBGL</dt><dd>{props.webglCapable ? props.webglReady ? 'READY' : 'CAPABLE' : 'UNAVAILABLE'}</dd></div>
        <div><dt>MARKERS</dt><dd>{props.entries.length}</dd></div>
        <div><dt>BUILDINGS</dt><dd>56 / 3 INSTANCED GROUPS</dd></div>
        <div><dt>DISTRICTS</dt><dd>5</dd></div>
        <div><dt>SELECTED</dt><dd>{props.selectedEntryId ?? 'NONE'}</dd></div>
        <div><dt>CURRENT</dt><dd>{current?.id ?? 'INVALID'}</dd></div>
        <div><dt>LOCKED</dt><dd>{locked?.id ?? 'INVALID'}</dd></div>
        <div><dt>CAMERA</dt><dd data-review="camera">{props.cameraPreset} // {props.cameraSignature}</dd></div>
        <div><dt>DPR</dt><dd>1-1.5</dd></div>
        <div><dt>MOTION</dt><dd>{props.reducedMotion ? 'REDUCED' : 'STANDARD'}</dd></div>
      </dl>
    </details>
  )
}
