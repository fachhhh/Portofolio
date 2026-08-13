import type { JourneyMapEntry } from '../types/journeyMap'
import JourneyMapHeader from './JourneyMapHeader'
import JourneyMapLegend from './JourneyMapLegend'
import JourneyMapStatus from './JourneyMapStatus'

type JourneyMapHUDProps = {
  renderLabel: string
  cameraPreset: string
  reviewEnabled?: boolean
  selectedEntry: JourneyMapEntry | null
  markerCount: number
  onReset: () => void
  resetDisabled?: boolean
  onBack?: () => void
}

export default function JourneyMapHUD(props: JourneyMapHUDProps) {
  return (
    <div className="journey-v2-map__hud">
      <JourneyMapHeader
        renderLabel={props.renderLabel}
        cameraPreset={props.cameraPreset}
        reviewEnabled={props.reviewEnabled}
        onReset={props.onReset}
        resetDisabled={props.resetDisabled}
        onBack={props.onBack}
      />
      <div className="journey-v2-map__hud-lower">
        <JourneyMapStatus selectedEntry={props.selectedEntry} markerCount={props.markerCount} />
        <JourneyMapLegend />
      </div>
    </div>
  )
}
