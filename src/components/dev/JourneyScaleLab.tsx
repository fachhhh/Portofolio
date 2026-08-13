import { useMemo, useRef, useState } from 'react'
import JourneyChapterDistrict from '../journey/JourneyChapterDistrict'
import JourneyRegionMap from '../journey/JourneyRegionMap'
import JourneyStationFocus from '../journey/JourneyStationFocus'
import JourneyWorldMap from '../journey/JourneyWorldMap'
import { getDefaultExpandedEraIds, getEraPresentationMode } from '../../data/journeyArchivePolicy'
import { createJourneyScaleFixture } from '../../data/__fixtures__/journeyScaleFixture'
import { buildJourneyUpdatePlan, type JourneyUpdateDraft } from '../../data/journeyUpdatePlanner'
import {
  journeyArchive,
  journeyArtifacts,
  journeyEras,
  journeyNextRoute,
  journeyStations,
  journeySubStops,
} from '../../data/journey'
import { validateJourneyData } from '../../data/journeyValidation'
import type { JourneyStation } from '../../types/journey'
import './JourneyScaleLab.css'

type LabView = 'world' | 'region' | 'station' | 'district'

const plannerDrafts: Array<{ label: string; draft: JourneyUpdateDraft }> = [
  { label: 'ADD NON-CURRENT STATION', draft: { kind: 'add-station', proposedStationId: 'test-plan-station', targetEraId: journeyArchive.currentEraId, proposedPeriod: 'Confirmed period' } },
  { label: 'ADD CURRENT INTERNSHIP', draft: { kind: 'add-station', proposedStationId: 'test-plan-internship', targetEraId: journeyArchive.currentEraId, proposedPeriod: 'Confirmed period', category: 'internship', organization: 'CONFIRMED ORGANIZATION REQUIRED', role: 'CONFIRMED ROLE REQUIRED', makeCurrent: true, completePreviousCurrent: true } },
  { label: 'ADD REAL ERA', draft: { kind: 'add-era', proposedEraId: 'test-plan-era', proposedPeriod: 'Confirmed period', confirmedRealEntry: true } },
  { label: 'ADD SUB-STOP', draft: { kind: 'add-sub-stop', proposedSubStopId: 'test-plan-sub-stop', targetStationId: journeyArchive.currentStationId } },
  { label: 'ADD ARTIFACT', draft: { kind: 'add-artifact', proposedArtifactId: 'test-plan-artifact', targetStationId: journeyArchive.currentStationId, artifactType: 'photo', artifactSrc: '/assets/journey/confirmed-export.png', artifactAlt: 'Concise confirmed archive description', artifactCaption: 'Confirmed archive context.' } },
  { label: 'MOVE CURRENT STATION', draft: { kind: 'move-current-station', proposedStationId: journeyStations.find(station => station.id !== journeyArchive.currentStationId)?.id, completePreviousCurrent: true } },
  { label: 'COMPLETE CURRENT STATION', draft: { kind: 'complete-current-station', proposedStationId: journeyStations.find(station => station.id !== journeyArchive.currentStationId)?.id, proposedPeriod: 'Confirmed final period', completePreviousCurrent: true } },
  { label: 'SPECULATIVE FUTURE GUARD', draft: { kind: 'add-era', proposedEraId: 'test-plan-speculative', proposedPeriod: 'Planned future period', confirmedRealEntry: false, speculative: true } },
]

export default function JourneyScaleLab() {
  const fixture = useMemo(createJourneyScaleFixture, [])
  const validation = useMemo(() => validateJourneyData({ ...fixture, profile: 'synthetic-scale' }), [fixture])
  const productionSnapshot = useMemo(() => ({
    eras: journeyEras,
    stations: journeyStations,
    subStops: journeySubStops,
    artifacts: journeyArtifacts,
    nextRoutes: [journeyNextRoute],
  }), [])
  const plannerResults = useMemo(() => {
    const before = JSON.stringify(productionSnapshot)
    const plans = plannerDrafts.map(example => ({ ...example, plan: buildJourneyUpdatePlan(productionSnapshot, example.draft) }))
    return { plans, immutable: before === JSON.stringify(productionSnapshot) }
  }, [productionSnapshot])

  const currentEra = fixture.eras.find(era => era.id === fixture.archive.currentEraId) ?? fixture.eras[0]
  const stressStation = fixture.stations[0]
  const [view, setView] = useState<LabView>('world')
  const [activeEraId, setActiveEraId] = useState(currentEra.id)
  const [activeStationId, setActiveStationId] = useState(stressStation.id)
  const [activeSubStopId, setActiveSubStopId] = useState(stressStation.subStopIds[0] ?? null)
  const [activeArtifactId, setActiveArtifactId] = useState<string | null>(null)
  const [expandedEraIds, setExpandedEraIds] = useState<Set<string>>(() => getDefaultExpandedEraIds(fixture.eras, currentEra.id))
  const [collapsedEraIds, setCollapsedEraIds] = useState<Set<string>>(() => new Set())
  const viewportRef = useRef<HTMLDivElement>(null)

  const activeEra = fixture.eras.find(era => era.id === activeEraId) ?? currentEra
  const activeStation = fixture.stations.find(station => station.id === activeStationId && station.eraId === activeEra.id)
    ?? fixture.stations.find(station => station.eraId === activeEra.id)
    ?? stressStation
  const presentationCounts = fixture.eras.reduce<Record<string, number>>((counts, era) => {
    const mode = getEraPresentationMode({ eras: fixture.eras, era, activeEraId, currentEraId: currentEra.id, expandedEraIds, collapsedEraIds })
    counts[mode] = (counts[mode] ?? 0) + 1
    return counts
  }, { expanded: 0, compact: 0, summary: 0 })

  const setStation = (station: JourneyStation) => {
    setActiveEraId(station.eraId)
    setActiveStationId(station.id)
    setActiveSubStopId(station.subStopIds[0] ?? null)
    setActiveArtifactId(null)
  }

  const setEraExpanded = (eraId: string, expanded: boolean) => {
    setExpandedEraIds(previous => {
      const next = new Set(previous)
      expanded ? next.add(eraId) : next.delete(eraId)
      return next
    })
    setCollapsedEraIds(previous => {
      const next = new Set(previous)
      expanded ? next.delete(eraId) : next.add(eraId)
      return next
    })
  }

  const selectEra = (eraId: string) => {
    const eraStation = fixture.stations.find(station => station.eraId === eraId)
    setActiveEraId(eraId)
    if (eraStation) setStation(eraStation)
  }

  const openStressView = (nextView: LabView) => {
    setStation(stressStation)
    setView(nextView)
    requestAnimationFrame(() => viewportRef.current?.scrollTo({ top: 0, behavior: 'auto' }))
  }

  return (
    <div className="journey-scale-lab" data-testid="journey-scale-lab">
      <header className="journey-scale-lab__header">
        <div>
          <span>DEVELOPMENT ONLY / SYNTHETIC STRUCTURAL DATA</span>
          <h3>JOURNEY SCALE LAB</h3>
          <p>No entries in this lab represent Hadyan's biography or production chronology.</p>
        </div>
        <strong data-validation={validation.isValid ? 'pass' : 'fail'}>{validation.isValid ? 'STRUCTURE PASS' : 'BLOCKING ERRORS'}</strong>
      </header>

      <dl className="journey-scale-lab__counts">
        <div><dt>ERAS</dt><dd>{fixture.eras.length}</dd></div>
        <div><dt>STATIONS</dt><dd>{fixture.stations.length}</dd></div>
        <div><dt>SUB-STOPS</dt><dd>{fixture.subStops.length}</dd></div>
        <div><dt>ARTIFACTS</dt><dd>{fixture.artifacts.length}</dd></div>
        <div><dt>CURRENT ERA</dt><dd>{currentEra.title}</dd></div>
        <div><dt>CURRENT STATION</dt><dd>{fixture.stations.find(station => station.id === fixture.archive.currentStationId)?.title}</dd></div>
        <div><dt>NEXT ROUTE</dt><dd>{fixture.nextRoutes.length}</dd></div>
        <div><dt>MODES</dt><dd>{presentationCounts.expanded} E / {presentationCounts.compact} C / {presentationCounts.summary} S</dd></div>
      </dl>

      <nav className="journey-scale-lab__views" aria-label="Scale Lab views">
        <button type="button" aria-pressed={view === 'world'} onClick={() => setView('world')}>10-ERA WORLD</button>
        <button type="button" aria-pressed={view === 'region'} onClick={() => openStressView('region')}>DENSE REGION</button>
        <button type="button" aria-pressed={view === 'station'} onClick={() => openStressView('station')}>10-SUB-STOP STATION</button>
        <button type="button" aria-pressed={view === 'district'} onClick={() => openStressView('district')}>20-ARTIFACT DISTRICT</button>
      </nav>

      <div ref={viewportRef} className="journey-scale-lab__viewport">
        {view === 'world' ? (
          <JourneyWorldMap
            eras={fixture.eras}
            nextRoute={fixture.nextRoutes[0]}
            activeEraId={activeEra.id}
            currentEraId={currentEra.id}
            expandedEraIds={expandedEraIds}
            collapsedEraIds={collapsedEraIds}
            onSetEraExpanded={setEraExpanded}
            onActiveEraChange={selectEra}
            onEnterRegion={eraId => { selectEra(eraId); setView('region') }}
            scrollRootRef={viewportRef}
            restoreScrollTop={0}
            reducedMotion
            stationsOverride={fixture.stations}
            artifactsOverride={fixture.artifacts}
          />
        ) : view === 'region' ? (
          <JourneyRegionMap
            era={activeEra}
            activeStationId={activeStation.id}
            onSelectStation={stationId => {
              const station = fixture.stations.find(candidate => candidate.id === stationId)
              if (station) setStation(station)
            }}
            onExploreStation={() => setView('station')}
            scrollRootRef={viewportRef}
            restoreScrollTop={0}
            reducedMotion
            stationsOverride={fixture.stations}
            subStopsOverride={fixture.subStops}
            artifactsOverride={fixture.artifacts}
          />
        ) : view === 'station' ? (
          <JourneyStationFocus
            era={activeEra}
            station={activeStation}
            activeSubStopId={activeSubStopId}
            onSelectSubStop={setActiveSubStopId}
            onNavigateStation={stationId => {
              const station = fixture.stations.find(candidate => candidate.id === stationId)
              if (station) setStation(station)
            }}
            onExploreChapter={() => setView('district')}
            switchingDirection={null}
            stationsOverride={fixture.stations}
            subStopsOverride={fixture.subStops}
            artifactsOverride={fixture.artifacts}
          />
        ) : (
          <JourneyChapterDistrict
            era={activeEra}
            station={activeStation}
            activeSubStopId={activeSubStopId}
            activeArtifactId={activeArtifactId}
            onActiveArtifactChange={setActiveArtifactId}
            onBackToStation={() => setView('station')}
            onBackToRegion={() => setView('region')}
            scrollRootRef={viewportRef}
            reducedMotion
            subStopsOverride={fixture.subStops}
            artifactsOverride={fixture.artifacts}
          />
        )}
      </div>

      <section className="journey-scale-lab__validation" aria-label="Scale validation result">
        <h4>VALIDATION + UPDATE PLANNER</h4>
        <p>BLOCKING ERRORS: {validation.errors.length} / WARNINGS: {validation.warnings.length}</p>
        <p>PRODUCTION SNAPSHOT IMMUTABLE: {plannerResults.immutable ? 'PASS' : 'FAIL'}</p>
        <ul>
          {plannerResults.plans.map(({ label, plan }) => (
            <li key={label}>
              <strong>{label}</strong>
              <span>{plan.isValid ? 'READY TO REVIEW' : `${plan.blockingIssues.length} BLOCKING`}</span>
              <small>PREVIOUS CURRENT: {plan.previousCurrentStationId ?? 'NONE'} / NEXT ROUTE PRESERVED</small>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
