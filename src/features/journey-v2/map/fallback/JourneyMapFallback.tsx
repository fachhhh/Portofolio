import type { MutableRefObject } from 'react'
import { JOURNEY_MAP_BOARD, JOURNEY_MAP_COLORS, journeyMapBuildings, journeyMapRoads } from '../data/journeyMapConfig'
import { journeyMapDistricts } from '../data/journeyMapDistricts'
import type { JourneyMapEntry } from '../types/journeyMap'
import JourneyMapMarkerButton from '../ui/JourneyMapMarkerButton'

type JourneyMapFallbackProps = {
  entries: readonly JourneyMapEntry[]
  selectedEntryId: string | null
  reducedMotion: boolean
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

function mapX(x: number) { return ((x + JOURNEY_MAP_BOARD.width / 2) / JOURNEY_MAP_BOARD.width) * 100 }
function mapY(z: number) { return ((z + JOURNEY_MAP_BOARD.depth / 2) / JOURNEY_MAP_BOARD.depth) * 100 }

const districtColors = {
  blue: JOURNEY_MAP_COLORS.blue,
  green: JOURNEY_MAP_COLORS.green,
  yellow: JOURNEY_MAP_COLORS.yellow,
  red: JOURNEY_MAP_COLORS.red,
} as const

export default function JourneyMapFallback(props: JourneyMapFallbackProps) {
  return (
    <div className="journey-v2-map__fallback" data-testid="journey-v2-static-fallback">
      <div className="journey-v2-map__fallback-board" aria-hidden="true">
        <svg viewBox="-10 -7 20 14" preserveAspectRatio="none" role="presentation">
          <rect x="-10" y="-7" width="20" height="14" fill={JOURNEY_MAP_COLORS.inkRaised} stroke={JOURNEY_MAP_COLORS.blue} strokeWidth="0.18" />
          {journeyMapDistricts.map((district) => (
            <g key={district.id}>
              <rect
                x={district.center.x - district.size.width / 2}
                y={district.center.z - district.size.depth / 2}
                width={district.size.width}
                height={district.size.depth}
                fill={districtColors[district.accent]}
                stroke={JOURNEY_MAP_COLORS.ink}
                strokeWidth="0.13"
              />
              <text x={district.center.x - district.size.width / 2 + 0.25} y={district.center.z - district.size.depth / 2 + 0.55} className="journey-v2-map__fallback-label">
                {district.shortLabel}
              </text>
            </g>
          ))}
          {journeyMapRoads.map((road) => (
            <rect
              key={road.id}
              x={road.position[0] - road.size[0] / 2}
              y={road.position[2] - road.size[1] / 2}
              width={road.size[0]}
              height={road.size[1]}
              fill={road.kind === 'primary' ? JOURNEY_MAP_COLORS.paper : JOURNEY_MAP_COLORS.paperMuted}
              transform={`rotate(${road.rotationY * 57.3} ${road.position[0]} ${road.position[2]})`}
            />
          ))}
          {journeyMapBuildings.map((building) => (
            <rect
              key={building.id}
              x={building.position[0] - building.scale[0] / 2}
              y={building.position[2] - building.scale[2] / 2}
              width={building.scale[0]}
              height={building.scale[2]}
              fill={building.family === 'landmark' ? JOURNEY_MAP_COLORS.ink : building.family === 'medium' ? JOURNEY_MAP_COLORS.paper : JOURNEY_MAP_COLORS.paperMuted}
              stroke={JOURNEY_MAP_COLORS.ink}
              strokeWidth="0.05"
              transform={`rotate(${building.rotationY * 57.3} ${building.position[0]} ${building.position[2]})`}
            />
          ))}
        </svg>
      </div>
      <div className="journey-v2-map__fallback-markers">
        {props.entries.map((entry) => (
          <div key={`${props.transitionKey ?? 'all'}-${entry.id}`} className="journey-v2-map__fallback-marker" style={{ left: `${mapX(entry.mapPosition.x)}%`, top: `${mapY(entry.mapPosition.z)}%` }}>
            <JourneyMapMarkerButton
              entry={entry}
              selected={props.selectedEntryId === entry.id}
              reducedMotion={props.reducedMotion}
              markerScale={1}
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
          </div>
        ))}
      </div>
    </div>
  )
}
