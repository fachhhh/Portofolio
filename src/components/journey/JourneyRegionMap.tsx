import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, type KeyboardEvent, type RefObject } from 'react'
import {
  getArtifactsByStationId,
  getStationsByEraId,
  getSubStopsByStationId,
} from '../../data/journeySelectors'
import { getMajorStations, getSupportingStations, shouldGroupSupportingStations } from '../../data/journeyArchivePolicy'
import type { JourneyArtifact, JourneyEra, JourneyStation, JourneySubStop } from '../../types/journey'
import JourneyActiveSummary from './JourneyActiveSummary'
import JourneyRouteLayer from './JourneyRouteLayer'
import JourneyStationNode from './JourneyStationNode'
import JourneySupportingStops from './JourneySupportingStops'

type JourneyRegionMapProps = {
  era: JourneyEra
  activeStationId: string
  onSelectStation: (stationId: string) => void
  onExploreStation: () => void
  scrollRootRef: RefObject<HTMLElement | null>
  restoreScrollTop: number
  reducedMotion: boolean
  stationsOverride?: readonly JourneyStation[]
  subStopsOverride?: readonly JourneySubStop[]
  artifactsOverride?: readonly JourneyArtifact[]
}

export type JourneyRegionMapHandle = {
  focusExploreStation: () => void
}

const JourneyRegionMap = forwardRef<JourneyRegionMapHandle, JourneyRegionMapProps>(function JourneyRegionMap({
  era,
  activeStationId,
  onSelectStation,
  onExploreStation,
  scrollRootRef,
  restoreScrollTop,
  reducedMotion,
  stationsOverride,
  subStopsOverride,
  artifactsOverride,
}, ref) {
  const stations = useMemo(() => stationsOverride
    ? [...stationsOverride].filter(station => station.eraId === era.id).sort((left, right) => left.order - right.order)
    : getStationsByEraId(era.id), [era.id, stationsOverride])
  const activeStation = stations.find(station => station.id === activeStationId) ?? stations[0]
  const groupSupporting = shouldGroupSupportingStations(stations)
  const majorStations = getMajorStations(stations)
  const supportingStations = getSupportingStations(stations)
  const routeStations = groupSupporting && majorStations.length > 0 ? majorStations : stations
  const routeRef = useRef<HTMLOListElement>(null)
  const stationRefs = useRef<(HTMLButtonElement | null)[]>([])
  const exploreButtonRef = useRef<HTMLButtonElement | null>(null)

  useImperativeHandle(ref, () => ({
    focusExploreStation: () => requestAnimationFrame(() => exploreButtonRef.current?.focus({ preventScroll: true })),
  }), [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      scrollRootRef.current?.scrollTo({ top: restoreScrollTop, behavior: 'auto' })
    })
    return () => cancelAnimationFrame(frame)
  }, [era.id, restoreScrollTop, scrollRootRef])

  const handleKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    const currentIndex = Math.max(0, routeStations.findIndex(station => station.id === activeStation.id))
    let targetIndex = currentIndex
    if (event.key === 'ArrowDown') targetIndex = Math.min(routeStations.length - 1, currentIndex + 1)
    else if (event.key === 'ArrowUp') targetIndex = Math.max(0, currentIndex - 1)
    else if (event.key === 'Home') targetIndex = 0
    else if (event.key === 'End') targetIndex = routeStations.length - 1
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectStation(activeStation.id)
      return
    } else return

    event.preventDefault()
    const station = routeStations[targetIndex]
    onSelectStation(station.id)
    stationRefs.current[targetIndex]?.focus({ preventScroll: true })
    stationRefs.current[targetIndex]?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  if (!activeStation) return null

  const subStops = (subStopsOverride
    ? subStopsOverride.filter(subStop => subStop.stationId === activeStation.id).sort((left, right) => left.order - right.order)
    : getSubStopsByStationId(activeStation.id))
    .filter(subStop => subStop.verification !== 'needs-confirmation')
  const artifacts = (artifactsOverride
    ? artifactsOverride.filter(artifact => artifact.stationId === activeStation.id)
    : getArtifactsByStationId(activeStation.id))
    .filter(artifact => artifact.verification !== 'needs-confirmation')

  return (
    <section className="journey-region-map" aria-labelledby="journey-region-heading">
      <header className="journey-region-map__header" data-journey-region-anchor>
        <div>
          <span>REGION {era.index} / LOCAL ROUTE</span>
          <h2 id="journey-region-heading" tabIndex={-1}>{era.title}</h2>
          <p>{era.subtitle}</p>
        </div>
        <div className="journey-region-map__stamp">
          <strong>{era.period}</strong>
          <span>{stations.length} {stations.length === 1 ? 'STATION' : 'STATIONS'}</span>
        </div>
      </header>

      <div className="journey-region-map__layout">
        <div className="journey-region-map__route-stage">
          <div className="journey-region-map__lane-labels" aria-hidden="true">
            <span>LEFT</span><span>CENTER</span><span>RIGHT</span>
          </div>
          <ol ref={routeRef} className="journey-station-list" aria-label={`${era.title} stations`} onKeyDown={handleKeyDown}>
            <JourneyRouteLayer
              containerRef={routeRef}
              nodeSelector="[data-region-route-node]"
              measureKey={`${era.id}:${routeStations.map(station => station.id).join(',')}`}
              variant="region"
            />
            {routeStations.map((station, index) => (
              <JourneyStationNode
                key={station.id}
                station={station}
                selected={station.id === activeStation.id}
                onSelect={() => onSelectStation(station.id)}
                buttonRef={element => { stationRefs.current[index] = element }}
              />
            ))}
          </ol>
          {groupSupporting && supportingStations.length > 0 && (
            <JourneySupportingStops
              stations={supportingStations}
              activeStationId={activeStation.id}
              onSelectStation={onSelectStation}
              scrollRootRef={scrollRootRef}
              reducedMotion={reducedMotion}
            />
          )}
        </div>

        <JourneyActiveSummary
          station={activeStation}
          subStops={subStops}
          artifacts={artifacts}
          onExplore={onExploreStation}
          exploreButtonRef={element => { exploreButtonRef.current = element }}
        />
      </div>
    </section>
  )
})

export default JourneyRegionMap
