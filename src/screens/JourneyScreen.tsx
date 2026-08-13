import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import BackControl from '../components/BackControl'
import JourneyRegionMap, { type JourneyRegionMapHandle } from '../components/journey/JourneyRegionMap'
import JourneyChapterDistrict from '../components/journey/JourneyChapterDistrict'
import JourneyStationFocus from '../components/journey/JourneyStationFocus'
import JourneyWorldMap, { type JourneyWorldMapHandle } from '../components/journey/JourneyWorldMap'
import {
  getCurrentJourneyEra,
  getCurrentJourneyStation,
  getJourneyErasInOrder,
  getNextRoute,
  getStationsByEraId,
  getSubStopsByStationId,
} from '../data/journeySelectors'
import { validateJourneyData } from '../data/journeyValidation'
import { getDefaultExpandedEraIds } from '../data/journeyArchivePolicy'
import { useReducedMotion } from '../lib/reducedMotion'
import type { JourneyTransitionCoordinator } from '../hooks/useJourneyTransitionCoordinator'
import type { JourneyMotionReviewAction } from '../types/journeyMotion'
import './journey.css'

export type JourneyViewMode = 'world' | 'region' | 'station' | 'district'

type JourneyScreenProps = {
  onBack: () => void
  motion: JourneyTransitionCoordinator
}

export default function JourneyScreen({ onBack, motion }: JourneyScreenProps) {
  const reducedMotion = useReducedMotion()
  const eras = useMemo(getJourneyErasInOrder, [])
  const currentEra = useMemo(getCurrentJourneyEra, [])
  const currentStation = useMemo(getCurrentJourneyStation, [])
  const nextRoute = useMemo(getNextRoute, [])
  const validation = useMemo(validateJourneyData, [])

  const [journeyViewMode, setJourneyViewMode] = useState<JourneyViewMode>('world')
  const [expandedEraIds, setExpandedEraIds] = useState<Set<string>>(() => getDefaultExpandedEraIds(eras, currentEra?.id ?? ''))
  const [collapsedEraIds, setCollapsedEraIds] = useState<Set<string>>(() => new Set())
  const [activeEraId, setActiveEraId] = useState(currentEra?.id ?? eras[0]?.id ?? '')
  const [activeStationId, setActiveStationId] = useState(currentStation?.id ?? '')
  const [activeSubStopId, setActiveSubStopId] = useState<string | null>(() => {
    const firstSubStop = currentStation ? getSubStopsByStationId(currentStation.id)[0] : undefined
    return firstSubStop?.id ?? null
  })
  const [activeArtifactId, setActiveArtifactId] = useState<string | null>(null)
  const mainRef = useRef<HTMLElement>(null)
  const topbarRef = useRef<HTMLElement>(null)
  const worldMapRef = useRef<JourneyWorldMapHandle>(null)
  const regionMapRef = useRef<JourneyRegionMapHandle>(null)
  const worldScrollTopRef = useRef<number | null>(null)
  const regionScrollTopsRef = useRef<Record<string, number>>({})
  const stationScrollTopsRef = useRef<Record<string, number>>({})
  const hasFocusedInitialRef = useRef(false)

  const activeEra = eras.find(era => era.id === activeEraId) ?? currentEra ?? eras[0]
  const activeStation = activeEra
    ? getStationsByEraId(activeEra.id).find(station => station.id === activeStationId)
    : undefined

  useEffect(() => {
    if (motion.isLocked || journeyViewMode !== 'world' || hasFocusedInitialRef.current) return
    hasFocusedInitialRef.current = true
    const frame = requestAnimationFrame(() => document.getElementById('journey-title')?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(frame)
  }, [journeyViewMode, motion.isLocked])

  useEffect(() => {
    const topbar = topbarRef.current
    const root = mainRef.current
    if (!topbar || !root) return
    const updateOffset = () => root.style.setProperty('--journey-topbar-offset', `${topbar.getBoundingClientRect().height}px`)
    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    observer.observe(topbar)
    return () => observer.disconnect()
  }, [])

  const setStationIdentity = useCallback((stationId: string) => {
    setActiveStationId(stationId)
    setActiveSubStopId(getSubStopsByStationId(stationId)[0]?.id ?? null)
    setActiveArtifactId(null)
  }, [])

  useEffect(() => {
    if (!activeEra) return
    if (!activeStation) {
      const firstStation = getStationsByEraId(activeEra.id)[0]
      if (firstStation) setStationIdentity(firstStation.id)
      return
    }
    const subStops = getSubStopsByStationId(activeStation.id)
    const activeSubStopIsValid = activeSubStopId !== null
      && subStops.some(subStop => subStop.id === activeSubStopId)
    const normalizedSubStopId = subStops[0]?.id ?? null
    if (!activeSubStopIsValid && activeSubStopId !== normalizedSubStopId) {
      setActiveSubStopId(normalizedSubStopId)
    }
  }, [activeEra, activeStation, activeSubStopId, setStationIdentity])

  const selectStationForEra = useCallback((eraId: string) => {
    const stations = getStationsByEraId(eraId)
    const nextStation = eraId === currentEra?.id
      ? stations.find(station => station.id === currentStation?.id) ?? stations[0]
      : stations[0]
    if (nextStation) setStationIdentity(nextStation.id)
  }, [currentEra?.id, currentStation?.id, setStationIdentity])

  const selectEra = useCallback((eraId: string) => {
    setActiveEraId(eraId)
    selectStationForEra(eraId)
  }, [selectStationForEra])

  const setEraExpanded = useCallback((eraId: string, expanded: boolean) => {
    if (motion.isLocked) return
    setExpandedEraIds(previous => {
      const next = new Set(previous)
      if (expanded) next.add(eraId)
      else next.delete(eraId)
      return next
    })
    setCollapsedEraIds(previous => {
      const next = new Set(previous)
      if (expanded) next.delete(eraId)
      else next.add(eraId)
      return next
    })
  }, [motion.isLocked])

  const enterRegion = useCallback((eraId: string) => {
    if (motion.isLocked || !eras.some(era => era.id === eraId)) return
    worldScrollTopRef.current = mainRef.current?.scrollTop ?? 0
    setActiveEraId(eraId)
    selectStationForEra(eraId)
    const era = eras.find(candidate => candidate.id === eraId)
    motion.start({
      type: 'world-to-region',
      sourceAnchor: `[data-journey-era-anchor="${eraId}"]`,
      destinationAnchor: '[data-journey-region-anchor]',
      direction: 'forward', eraId,
      label: era?.title ?? 'REGION', routeCode: `${era?.index ?? '--'} / REGION`, accent: era?.accent,
      commit: () => setJourneyViewMode('region'),
      restoreScroll: () => mainRef.current?.scrollTo({ top: regionScrollTopsRef.current[eraId] ?? 0, behavior: 'auto' }),
      resolveFocus: () => document.getElementById('journey-region-heading'),
    })
  }, [eras, motion, selectStationForEra])

  const selectStation = useCallback((stationId: string) => {
    if (motion.isLocked || !activeEra || !getStationsByEraId(activeEra.id).some(station => station.id === stationId)) return
    setStationIdentity(stationId)
  }, [activeEra, motion.isLocked, setStationIdentity])

  const enterStation = useCallback(() => {
    if (motion.isLocked || !activeEra || !activeStation || activeStation.eraId !== activeEra.id) return
    regionScrollTopsRef.current[activeEra.id] = mainRef.current?.scrollTop ?? 0
    setActiveSubStopId(getSubStopsByStationId(activeStation.id)[0]?.id ?? null)
    motion.start({
      type: 'region-to-station',
      sourceAnchor: `[data-journey-station-anchor="${activeStation.id}"]`,
      destinationAnchor: '[data-journey-artifact-anchor="station-hero"]',
      direction: 'forward', stationId: activeStation.id,
      label: activeStation.title, routeCode: `${activeEra.index}-${activeStation.index} / ARRIVAL`, accent: activeStation.accent,
      commit: () => setJourneyViewMode('station'),
      restoreScroll: () => mainRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' }),
      resolveFocus: () => document.getElementById('journey-station-heading'),
    })
  }, [activeEra, activeStation, motion])

  const backToRegion = useCallback(() => {
    if (motion.isLocked || !activeEra || !activeStation) return
    motion.start({
      type: 'station-to-region',
      sourceAnchor: '[data-journey-artifact-anchor="station-hero"]',
      destinationAnchor: `[data-journey-station-anchor="${activeStation.id}"]`,
      direction: 'back', stationId: activeStation.id,
      label: activeStation.title, routeCode: `${activeEra.index}-${activeStation.index} / RETURN`, accent: activeStation.accent,
      commit: () => setJourneyViewMode('region'),
      restoreScroll: () => mainRef.current?.scrollTo({ top: regionScrollTopsRef.current[activeEra.id] ?? 0, behavior: 'auto' }),
      resolveFocus: () => document.querySelector<HTMLElement>(`[data-journey-station-anchor="${activeStation.id}"]`),
    })
  }, [activeEra, activeStation, motion])

  const enterDistrict = useCallback(() => {
    if (motion.isLocked || !activeEra || !activeStation || activeStation.eraId !== activeEra.id) return
    stationScrollTopsRef.current[activeStation.id] = mainRef.current?.scrollTop ?? 0
    motion.start({
      type: 'station-to-district',
      sourceAnchor: '[data-journey-artifact-anchor="station-hero"]',
      destinationAnchor: '[data-journey-district-anchor]',
      direction: 'forward', stationId: activeStation.id, artifactId: activeArtifactId,
      label: activeStation.title, routeCode: `${activeEra.index}-${activeStation.index} / DISTRICT`, accent: activeStation.accent,
      commit: () => setJourneyViewMode('district'),
      restoreScroll: () => mainRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' }),
      resolveFocus: () => document.getElementById('journey-district-heading'),
    })
  }, [activeArtifactId, activeEra, activeStation, motion])

  const backToStation = useCallback(() => {
    if (motion.isLocked || !activeEra || !activeStation) return
    motion.start({
      type: 'district-to-station',
      sourceAnchor: '[data-journey-district-anchor]',
      destinationAnchor: '[data-journey-artifact-anchor="station-hero"]',
      direction: 'back', stationId: activeStation.id, artifactId: activeArtifactId,
      label: activeStation.title, routeCode: `${activeEra.index}-${activeStation.index} / PULLBACK`, accent: activeStation.accent,
      commit: () => setJourneyViewMode('station'),
      restoreScroll: () => mainRef.current?.scrollTo({ top: stationScrollTopsRef.current[activeStation.id] ?? 0, left: 0, behavior: 'auto' }),
      resolveFocus: () => document.getElementById('journey-explore-chapter'),
    })
  }, [activeArtifactId, activeEra, activeStation, motion])

  const backToRegionFromDistrict = useCallback(() => {
    if (motion.isLocked || !activeEra || !activeStation) return
    motion.start({
      type: 'district-to-region',
      sourceAnchor: '[data-journey-district-anchor]',
      destinationAnchor: `[data-journey-station-anchor="${activeStation.id}"]`,
      direction: 'back', stationId: activeStation.id,
      label: activeStation.title, routeCode: `${activeEra.index}-${activeStation.index} / DIRECT RETURN`, accent: activeStation.accent,
      commit: () => setJourneyViewMode('region'),
      restoreScroll: () => mainRef.current?.scrollTo({ top: regionScrollTopsRef.current[activeEra.id] ?? 0, behavior: 'auto' }),
      resolveFocus: () => document.querySelector<HTMLElement>(`[data-journey-station-anchor="${activeStation.id}"]`),
    })
  }, [activeEra, activeStation, motion])

  const backToWorld = useCallback(() => {
    if (motion.isLocked || !activeEra) return
    regionScrollTopsRef.current[activeEraId] = mainRef.current?.scrollTop ?? 0
    motion.start({
      type: 'region-to-world',
      sourceAnchor: '[data-journey-region-anchor]',
      destinationAnchor: `[data-journey-era-anchor="${activeEraId}"]`,
      direction: 'back', eraId: activeEraId,
      label: activeEra.title, routeCode: `${activeEra.index} / MAP FOLD`, accent: activeEra.accent,
      commit: () => setJourneyViewMode('world'),
      restoreScroll: () => mainRef.current?.scrollTo({ top: worldScrollTopRef.current ?? 0, behavior: 'auto' }),
      resolveFocus: () => document.querySelector<HTMLElement>(`[data-journey-era-anchor="${activeEraId}"] .journey-enter-region`),
    })
  }, [activeEra, activeEraId, motion])

  const selectSubStop = useCallback((subStopId: string) => {
    if (motion.isLocked || !getSubStopsByStationId(activeStationId).some(subStop => subStop.id === subStopId)) return
    setActiveSubStopId(subStopId)
    setActiveArtifactId(null)
  }, [activeStationId, motion.isLocked])

  const navigateStation = useCallback((stationId: string, direction: 'previous' | 'next') => {
    if (motion.isLocked || !activeEra || !activeStation) return
    if (!getStationsByEraId(activeEra.id).some(station => station.id === stationId)) return
    const target = getStationsByEraId(activeEra.id).find(station => station.id === stationId)
    if (!target) return
    motion.start({
      type: 'station-transfer',
      sourceAnchor: '[data-journey-artifact-anchor="station-hero"]',
      destinationAnchor: '[data-journey-artifact-anchor="station-hero"]',
      direction, stationId, toStationId: stationId, fromStationId: activeStation.id,
      label: target.title, routeCode: `${activeStation.index} ${direction === 'next' ? '->' : '<-'} ${target.index}`, accent: target.accent,
      commit: () => setStationIdentity(stationId),
      restoreScroll: () => mainRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' }),
      resolveFocus: () => document.getElementById('journey-station-heading'),
    })
  }, [activeEra, activeStation, motion, setStationIdentity])

  const handleBack = useCallback(() => {
    if (motion.isLocked) return
    if (journeyViewMode === 'district') backToStation()
    else if (journeyViewMode === 'station') backToRegion()
    else if (journeyViewMode === 'region') backToWorld()
    else onBack()
  }, [backToRegion, backToStation, backToWorld, journeyViewMode, motion.isLocked, onBack])

  useEffect(() => {
    if (!import.meta.env.DEV) return
    const handleMotionReview = (event: Event) => {
      const action = (event as CustomEvent<JourneyMotionReviewAction>).detail
      if (action === 'world-to-region' && journeyViewMode === 'world') enterRegion(activeEraId)
      else if (action === 'region-to-world' && journeyViewMode === 'region') backToWorld()
      else if (action === 'region-to-station' && journeyViewMode === 'region') enterStation()
      else if (action === 'station-to-region' && journeyViewMode === 'station') backToRegion()
      else if (action === 'station-to-district' && journeyViewMode === 'station') enterDistrict()
      else if (action === 'district-to-station' && journeyViewMode === 'district') backToStation()
      else if (action === 'district-to-region' && journeyViewMode === 'district') backToRegionFromDistrict()
      else if ((action === 'station-transfer-previous' || action === 'station-transfer-next') && journeyViewMode === 'station' && activeEra && activeStation) {
        const stations = getStationsByEraId(activeEra.id)
        const currentIndex = stations.findIndex(station => station.id === activeStation.id)
        const direction = action === 'station-transfer-previous' ? 'previous' : 'next'
        const targetIndex = direction === 'previous' ? currentIndex - 1 : currentIndex + 1
        const target = stations[targetIndex]
        if (target) navigateStation(target.id, direction)
      }
    }
    window.addEventListener('journey-motion-review', handleMotionReview)
    return () => window.removeEventListener('journey-motion-review', handleMotionReview)
  }, [activeEra, activeEraId, activeStation, backToRegion, backToRegionFromDistrict, backToStation, backToWorld, enterDistrict, enterRegion, enterStation, journeyViewMode, navigateStation])

  const switchJourneyDevView = useCallback((mode: JourneyViewMode) => {
    if (!import.meta.env.DEV || !currentEra || !currentStation) return
    motion.cancel()
    setActiveEraId(currentEra.id)
    setStationIdentity(currentStation.id)
    setActiveArtifactId(null)
    setJourneyViewMode(mode)
    requestAnimationFrame(() => mainRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' }))
  }, [currentEra, currentStation, motion, setStationIdentity])

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    if (motion.isLocked) return
    handleBack()
  }

  if (!validation.isValid || !activeEra || !nextRoute) {
    return (
      <main className="journey-screen journey-screen--fallback" aria-labelledby="journey-title">
        <h1 id="journey-title">JOURNEY</h1>
        <p>ROUTE ARCHIVE TEMPORARILY UNAVAILABLE.</p>
        {import.meta.env.DEV && validation.errors.length > 0 && (
          <ul>{validation.errors.map(error => <li key={`${error.code}:${error.message}`}>{error.code}: {error.message}</li>)}</ul>
        )}
        <BackControl onBack={onBack} showEscHint />
      </main>
    )
  }

  return (
    <main
      ref={mainRef}
      className="journey-screen texture-grain"
      data-view-mode={journeyViewMode}
      data-journey-motion-type={motion.state.type === 'idle' ? undefined : motion.state.type}
      data-journey-motion-phase={motion.state.type === 'idle' ? undefined : motion.state.phase}
      data-journey-motion-direction={motion.state.type === 'idle' ? undefined : motion.state.direction}
      data-journey-motion-locked={motion.isLocked || undefined}
      onKeyDown={handleKeyDown}
    >
      <header ref={topbarRef} className="journey-screen__topbar">
        <BackControl
          label={journeyViewMode === 'district'
            ? 'BACK TO STATION'
            : journeyViewMode === 'station'
              ? 'BACK TO REGION'
              : journeyViewMode === 'region'
                ? 'BACK TO WORLD'
                : 'BACK'}
          onBack={handleBack}
          showEscHint
        />
        <div className="journey-screen__identity">
          <span>JOURNEY / ROUTE ARCHIVE</span>
          {journeyViewMode === 'station' || journeyViewMode === 'district'
            ? <strong className="journey-screen__identity-title">JOURNEY</strong>
            : <h1 id="journey-title" tabIndex={-1}>JOURNEY</h1>}
        </div>
        <div className="journey-screen__current">
          <span>ACTIVE REGION</span>
          <strong>{activeEra.title}</strong>
          <small>{journeyViewMode === 'district'
            ? 'CHAPTER DISTRICT'
            : journeyViewMode === 'station'
              ? 'STATION RECORD'
              : `${journeyViewMode.toUpperCase()} MAP`}</small>
        </div>
      </header>

      {import.meta.env.DEV && (
        <nav className="journey-dev-modes" aria-label="Journey development views">
          {(['world', 'region', 'station', 'district'] as JourneyViewMode[]).map(mode => (
            <button key={mode} type="button" aria-pressed={journeyViewMode === mode} onClick={() => switchJourneyDevView(mode)}>
              {mode.toUpperCase()}
            </button>
          ))}
        </nav>
      )}

      <div className="journey-view-shell" aria-busy={motion.isLocked}>
        {journeyViewMode === 'world' ? (
          <JourneyWorldMap
            ref={worldMapRef}
            eras={eras}
            nextRoute={nextRoute}
            activeEraId={activeEra.id}
            onActiveEraChange={selectEra}
            onEnterRegion={enterRegion}
            scrollRootRef={mainRef}
            restoreScrollTop={worldScrollTopRef.current}
            reducedMotion={reducedMotion}
            currentEraId={currentEra?.id ?? activeEra.id}
            expandedEraIds={expandedEraIds}
            collapsedEraIds={collapsedEraIds}
            onSetEraExpanded={setEraExpanded}
          />
        ) : journeyViewMode === 'region' ? (
          <JourneyRegionMap
            ref={regionMapRef}
            era={activeEra}
            activeStationId={activeStationId}
            onSelectStation={selectStation}
            onExploreStation={enterStation}
            scrollRootRef={mainRef}
            restoreScrollTop={regionScrollTopsRef.current[activeEra.id] ?? 0}
            reducedMotion={reducedMotion}
          />
        ) : journeyViewMode === 'station' && activeStation ? (
          <JourneyStationFocus
            era={activeEra}
            station={activeStation}
            activeSubStopId={activeSubStopId}
            onSelectSubStop={selectSubStop}
            onNavigateStation={navigateStation}
            onExploreChapter={enterDistrict}
            switchingDirection={motion.state.type === 'station-transfer' ? motion.state.direction as 'previous' | 'next' : null}
          />
        ) : journeyViewMode === 'district' && activeStation ? (
          <JourneyChapterDistrict
            era={activeEra}
            station={activeStation}
            activeSubStopId={activeSubStopId}
            activeArtifactId={activeArtifactId}
            onActiveArtifactChange={artifactId => { if (!motion.isLocked) setActiveArtifactId(artifactId) }}
            onBackToStation={backToStation}
            onBackToRegion={backToRegionFromDistrict}
            scrollRootRef={mainRef}
            reducedMotion={reducedMotion}
          />
        ) : (
          <section className="journey-station-unavailable" role="status">
            <h1 id={journeyViewMode === 'district' ? 'journey-district-heading' : 'journey-station-heading'}>
              {journeyViewMode === 'district'
                ? 'DISTRICT ARCHIVE TEMPORARILY UNAVAILABLE'
                : 'STATION RECORD TEMPORARILY UNAVAILABLE'}
            </h1>
            {import.meta.env.DEV && <p>Active station does not resolve inside the active era.</p>}
          </section>
        )}
      </div>
    </main>
  )
}
