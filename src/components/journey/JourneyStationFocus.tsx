import { useMemo } from 'react'
import {
  getArtifactsByStationId,
  getArtifactsBySubStopId,
  getStationsByEraId,
  getSubStopsByStationId,
} from '../../data/journeySelectors'
import type { JourneyArtifact, JourneyEra, JourneyStation, JourneySubStop } from '../../types/journey'
import JourneyArtifactPlaceholder from './JourneyArtifactPlaceholder'
import JourneyRelatedQuests from './JourneyRelatedQuests'
import JourneyStationHeader from './JourneyStationHeader'
import JourneyStationNavigator from './JourneyStationNavigator'
import JourneyStationStory from './JourneyStationStory'
import JourneySubStopDirectory from './JourneySubStopDirectory'
import JourneySubStopPreview from './JourneySubStopPreview'

type JourneyStationFocusProps = {
  era: JourneyEra
  station: JourneyStation
  activeSubStopId: string | null
  onSelectSubStop: (subStopId: string) => void
  onNavigateStation: (stationId: string, direction: 'previous' | 'next') => void
  onExploreChapter: () => void
  switchingDirection: 'previous' | 'next' | null
  stationsOverride?: readonly JourneyStation[]
  subStopsOverride?: readonly JourneySubStop[]
  artifactsOverride?: readonly JourneyArtifact[]
}

export default function JourneyStationFocus({
  era,
  station,
  activeSubStopId,
  onSelectSubStop,
  onNavigateStation,
  onExploreChapter,
  switchingDirection,
  stationsOverride,
  subStopsOverride,
  artifactsOverride,
}: JourneyStationFocusProps) {
  const stations = useMemo(() => stationsOverride
    ? [...stationsOverride].filter(candidate => candidate.eraId === era.id).sort((left, right) => left.order - right.order)
    : getStationsByEraId(era.id), [era.id, stationsOverride])
  const subStops = useMemo(() => subStopsOverride
    ? [...subStopsOverride].filter(candidate => candidate.stationId === station.id).sort((left, right) => left.order - right.order)
    : getSubStopsByStationId(station.id), [station.id, subStopsOverride])
  const activeSubStop = subStops.find(subStop => subStop.id === activeSubStopId)
  const stationIndex = stations.findIndex(candidate => candidate.id === station.id)
  const previous = stationIndex > 0 ? stations[stationIndex - 1] : undefined
  const next = stationIndex >= 0 && stationIndex < stations.length - 1 ? stations[stationIndex + 1] : undefined

  const stationArtifacts = artifactsOverride
    ? artifactsOverride.filter(artifact => artifact.stationId === station.id)
    : getArtifactsByStationId(station.id)
  const subStopArtifacts = activeSubStop
    ? artifactsOverride
      ? artifactsOverride.filter(artifact => artifact.subStopId === activeSubStop.id)
      : getArtifactsBySubStopId(activeSubStop.id)
    : []
  const heroArtifact = [...subStopArtifacts, ...stationArtifacts]
    .find(artifact => artifact.verification !== 'needs-confirmation')

  const progressNote = station.summary.find(entry => entry.toLowerCase().includes('still in progress'))
  const displayStatus = progressNote ? 'DEGREE IN PROGRESS' : station.status.toUpperCase()

  return (
    <article
      className="journey-station-focus"
      data-accent={station.accent}
      data-switching={switchingDirection ?? undefined}
      aria-labelledby="journey-station-heading"
    >
      <JourneyStationHeader era={era} station={station} />

      <div className="journey-station-focus__hero-grid">
        <div
          className="journey-station-focus__hero"
          data-journey-artifact-anchor="station-hero"
          role="img"
          aria-label={`${station.title} archival station artwork`}
        >
          <JourneyArtifactPlaceholder
            title={station.title}
            index={station.index}
            period={station.period}
            accent={station.accent}
            artifactLabel={heroArtifact?.label ?? `${era.title} / STATION RECORD`}
            assetStatus={heroArtifact ? 'VISUAL MATERIAL AWAITING EXPORT' : 'GENERATED ARCHIVE PLACEHOLDER'}
          />
        </div>

        <aside className="journey-station-ticket" aria-label="Route ticket metadata">
          <div className="journey-station-ticket__heading">
            <span>ROUTE TICKET</span>
            <strong>{era.index}-{station.index}</strong>
          </div>
          <dl>
            <div><dt>REGION</dt><dd>{era.title}</dd></div>
            <div><dt>CONTEXT</dt><dd>{station.subtitle}</dd></div>
            <div><dt>ROLE</dt><dd>{station.role ?? 'ARCHIVE ROLE NOT LISTED'}</dd></div>
            <div><dt>CATEGORY</dt><dd>{station.category}</dd></div>
            <div><dt>PERIOD</dt><dd>{station.period}</dd></div>
            <div><dt>STATUS</dt><dd>{displayStatus}</dd></div>
          </dl>
          {station.status === 'current' && <p>YOU ARE HERE / CURRENT STOP</p>}
          <small>STATION RECORD / ROUTE ARCHIVE</small>
        </aside>
      </div>

      <div className="journey-station-focus__chapter-entry">
        <div>
          <span>DEEP ARCHIVE / CHAPTER DISTRICT</span>
          <strong>{station.title}</strong>
          <small>{heroArtifact ? 'VISUAL MATERIAL AWAITING EXPORT' : 'CHAPTER DOCUMENTATION IN PROGRESS'}</small>
        </div>
        <button id="journey-explore-chapter" type="button" onClick={onExploreChapter}>
          EXPLORE CHAPTER
        </button>
      </div>

      <JourneyStationStory station={station} />

      {subStops.length > 0 && activeSubStop && (
        <div className="journey-station-focus__sub-stop-grid">
          <JourneySubStopDirectory subStops={subStops} activeSubStopId={activeSubStop.id} onSelect={onSelectSubStop} />
          <JourneySubStopPreview station={station} subStop={activeSubStop} />
        </div>
      )}

      <JourneyRelatedQuests station={station} />
      <JourneyStationNavigator previous={previous} next={next} onNavigate={onNavigateStation} disabled={Boolean(switchingDirection)} />
    </article>
  )
}
