import { Html } from '@react-three/drei'
import type { MutableRefObject } from 'react'
import type { JourneyMapEntry } from '../types/journeyMap'
import JourneyMapMarkerButton from '../ui/JourneyMapMarkerButton'

type JourneyMapMarkerLayerProps = {
  entries: readonly JourneyMapEntry[]
  selectedEntryId: string | null
  reducedMotion: boolean
  markerScale: number
  interactionEnabled?: boolean
  hoveredEntryId?: string | null
  focusedEntryId?: string | null
  modalOpen?: boolean
  impactEntryId?: string | null
  transitionKey?: string
  markerRefs: MutableRefObject<Map<string, HTMLButtonElement>>
  onActivate: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewEnter?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewLeave?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewFocus?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewBlur?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
}

export default function JourneyMapMarkerLayer(props: JourneyMapMarkerLayerProps) {
  return (
    <group>
      {props.entries.map((entry) => (
        <Html
          key={`${props.transitionKey ?? 'all'}-${entry.id}`}
          position={[entry.mapPosition.x, entry.mapPosition.elevation ?? 0.85, entry.mapPosition.z]}
          center
          sprite
          zIndexRange={[30, 10]}
        >
          <JourneyMapMarkerButton
            entry={entry}
            selected={props.selectedEntryId === entry.id}
            reducedMotion={props.reducedMotion}
            markerScale={props.markerScale}
            interactionEnabled={props.interactionEnabled}
            hovered={props.hoveredEntryId === entry.id}
            focused={props.focusedEntryId === entry.id}
            modalOpen={props.modalOpen}
            impact={props.impactEntryId === entry.id}
            registerRef={(node) => {
              if (node) props.markerRefs.current.set(entry.id, node)
              else {
                const current = props.markerRefs.current.get(entry.id)
                if (!current?.isConnected) props.markerRefs.current.delete(entry.id)
              }
            }}
            onActivate={props.onActivate}
            onPreviewEnter={props.onPreviewEnter}
            onPreviewLeave={props.onPreviewLeave}
            onPreviewFocus={props.onPreviewFocus}
            onPreviewBlur={props.onPreviewBlur}
          />
        </Html>
      ))}
    </group>
  )
}
