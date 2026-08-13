import { journeySpikeBuildings } from '../data/journeySpikeConfig'
import type { JourneySpikeEntry, JourneySpikeEntryId } from '../data/journeySpikeEntries'
import JourneySpikeMarkerButton from '../ui/JourneySpikeMarkerButton'

type JourneySpikeFallbackMapProps = {
  entries: readonly JourneySpikeEntry[]
  previewId: JourneySpikeEntryId | null
  selectedId: JourneySpikeEntryId | null
  reducedMotion: boolean
  mobile: boolean
  resetToken: number
  markerRefs: React.MutableRefObject<Map<JourneySpikeEntryId, HTMLButtonElement>>
  onPreview: (id: JourneySpikeEntryId | null) => void
  onHover: (id: JourneySpikeEntryId | null) => void
  onFocus: (id: JourneySpikeEntryId | null) => void
  onSelect: (id: JourneySpikeEntryId) => void
  onOpen: (id: JourneySpikeEntryId) => void
}

export default function JourneySpikeFallbackMap(props: JourneySpikeFallbackMapProps) {
  return (
    <div className="jv2-fallback" data-reset-token={props.resetToken} data-testid="jv2-static-fallback">
      <div className="jv2-fallback__plane" aria-hidden="true">
        <span className="jv2-fallback__road jv2-fallback__road--vertical" />
        <span className="jv2-fallback__road jv2-fallback__road--horizontal" />
        {journeySpikeBuildings.map((building, index) => (
          <span
            key={`${building.x}-${building.z}`}
            className="jv2-fallback__building"
            style={{
              left: `${8 + ((building.x + 8) / 16) * 84}%`,
              top: `${8 + ((building.z + 5) / 10) * 80}%`,
              width: `${3.6 + building.width * 1.8}%`,
              height: `${4 + building.depth * 2}%`,
              backgroundColor: building.color,
              boxShadow: `${Math.min(9, 3 + building.height * 2)}px ${Math.min(9, 3 + building.height * 2)}px 0 #0A090B`,
              zIndex: 2 + index % 3,
            }}
          />
        ))}
      </div>
      {props.entries.map((entry) => (
        <div
          key={entry.id}
          className="jv2-fallback__marker"
          style={{ left: `${entry.fallbackPosition[0]}%`, top: `${entry.fallbackPosition[1]}%` }}
        >
          <JourneySpikeMarkerButton
            entry={entry}
            previewId={props.previewId}
            selected={props.selectedId === entry.id}
            reducedMotion={props.reducedMotion}
            mobile={props.mobile}
            markerRefs={props.markerRefs}
            onPreview={props.onPreview}
            onHover={props.onHover}
            onFocus={props.onFocus}
            onSelect={props.onSelect}
            onOpen={props.onOpen}
          />
        </div>
      ))}
      <div className="jv2-fallback__label" aria-hidden="true">STATIC 2.5D / INTERACTIVE FALLBACK</div>
    </div>
  )
}
