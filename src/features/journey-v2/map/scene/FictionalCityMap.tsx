import type { MutableRefObject } from 'react'
import type {
  JourneyMapCameraFocusRequest,
  JourneyMapCameraPreset,
  JourneyMapEntry,
  JourneyMapScenePhase,
} from '../types/journeyMap'
import JourneyCityBootController from '../motion/JourneyCityBootController'
import FictionalBuildingField from './FictionalBuildingField'
import FictionalDistrictLayer from './FictionalDistrictLayer'
import FictionalMapBoard from './FictionalMapBoard'
import FictionalRoadNetwork from './FictionalRoadNetwork'
import JourneyMapCamera from './JourneyMapCamera'
import JourneyMapMarkerLayer from './JourneyMapMarkerLayer'

type FictionalCityMapProps = {
  entries: readonly JourneyMapEntry[]
  selectedEntryId: string | null
  reducedMotion: boolean
  preset: JourneyMapCameraPreset
  resetToken: number
  focusRequest: JourneyMapCameraFocusRequest | null
  cancelFocusRef?: MutableRefObject<() => void>
  interactionEnabled?: boolean
  motionEnabled?: boolean
  scenePhase?: JourneyMapScenePhase
  cameraControlsEnabled?: boolean
  hoveredEntryId?: string | null
  focusedEntryId?: string | null
  modalOpen?: boolean
  impactEntryId?: string | null
  transitionKey?: string
  markerRefs: MutableRefObject<
    Map<string, HTMLButtonElement>
  >
  onActivate: (
    entry: JourneyMapEntry,
    trigger: HTMLButtonElement,
  ) => void
  onPreviewEnter?: (
    entry: JourneyMapEntry,
    trigger: HTMLButtonElement,
  ) => void
  onPreviewLeave?: (
    entry: JourneyMapEntry,
    trigger: HTMLButtonElement,
  ) => void
  onPreviewFocus?: (
    entry: JourneyMapEntry,
    trigger: HTMLButtonElement,
  ) => void
  onPreviewBlur?: (
    entry: JourneyMapEntry,
    trigger: HTMLButtonElement,
  ) => void
  onCameraSettled: (signature: string) => void
  onFocusSettled?: (token: number) => void
}

export default function FictionalCityMap(
  props: FictionalCityMapProps,
) {
  const board = (
    <FictionalMapBoard />
  )

  const city = (
    <>
      <FictionalDistrictLayer />
      <FictionalRoadNetwork />
      <FictionalBuildingField />
    </>
  )

  const signals = (
    <JourneyMapMarkerLayer
      entries={props.entries}
      selectedEntryId={props.selectedEntryId}
      reducedMotion={props.reducedMotion}
      markerScale={props.preset.markerScale}
      markerRefs={props.markerRefs}
      interactionEnabled={props.interactionEnabled}
      hoveredEntryId={props.hoveredEntryId}
      focusedEntryId={props.focusedEntryId}
      modalOpen={props.modalOpen}
      impactEntryId={props.impactEntryId}
      transitionKey={props.transitionKey}
      onActivate={props.onActivate}
      onPreviewEnter={props.onPreviewEnter}
      onPreviewLeave={props.onPreviewLeave}
      onPreviewFocus={props.onPreviewFocus}
      onPreviewBlur={props.onPreviewBlur}
    />
  )

  return (
    <>
      <color
        attach="background"
        args={['#0A090B']}
      />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[7, 13, 8]}
        intensity={2.3}
      />

      <JourneyCityBootController
        phase={
          props.motionEnabled
            ? props.scenePhase ?? 'active'
            : 'active'
        }
        reducedMotion={
          props.reducedMotion
          || !props.motionEnabled
        }
        board={board}
        city={city}
        signals={signals}
      />

      <JourneyMapCamera
        preset={props.preset}
        resetToken={props.resetToken}
        reducedMotion={props.reducedMotion}
        focusRequest={props.focusRequest}
        cancelFocusRef={props.cancelFocusRef}
        controlsEnabled={props.cameraControlsEnabled}
        onCameraSettled={props.onCameraSettled}
        onFocusSettled={props.onFocusSettled}
      />
    </>
  )
}
