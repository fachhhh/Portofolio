import type { JourneySpikeEntry, JourneySpikeEntryId } from '../data/journeySpikeEntries'
import type { JourneySpikeSceneStats } from '../scene/FictionalMapPrototype'
import JourneySpikeMarkerList from './JourneySpikeMarkerList'

type JourneySpikeHUDProps = {
  entries: readonly JourneySpikeEntry[]
  selectedId: JourneySpikeEntryId | null
  renderLabel: string
  webglReady: boolean
  stats: JourneySpikeSceneStats | null
  onReset: () => void
  onSelect: (id: JourneySpikeEntryId) => void
  onOpen: (id: JourneySpikeEntryId) => void
}

export default function JourneySpikeHUD({ entries, selectedId, renderLabel, webglReady, stats, onReset, onSelect, onOpen }: JourneySpikeHUDProps) {
  return (
    <header className="jv2-hud">
      <div className="jv2-hud__identity">
        <p>JOURNEY V2 / TECHNICAL SPIKE</p>
        <h1>FICTIONAL<br />ROUTE MAP</h1>
        <div className="jv2-hud__status">
          <span className="jv2-hud__lamp" aria-hidden="true" />
          {renderLabel} / {renderLabel === 'WEBGL' ? (webglReady ? 'READY' : 'STARTING') : 'READY'}
        </div>
      </div>
      <div className="jv2-hud__tools">
        <button type="button" className="jv2-command" onClick={onReset}>RESET VIEW</button>
        <p className="jv2-hud__hint">PAN / ZOOM / SELECT</p>
        {stats && renderLabel === 'WEBGL' && (
          <p className="jv2-hud__perf" data-testid="jv2-performance">
            {stats.calls} CALLS · {stats.triangles} TRI · {stats.geometries} GEO · {stats.textures} TEX
          </p>
        )}
      </div>
      <JourneySpikeMarkerList entries={entries} selectedId={selectedId} onSelect={onSelect} onOpen={onOpen} />
    </header>
  )
}
