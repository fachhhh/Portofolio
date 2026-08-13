import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type RefObject,
} from 'react'
import {
  getArtifactsByStationId,
  getStationsByEraId,
} from '../../data/journeySelectors'
import { getEraPresentationMode } from '../../data/journeyArchivePolicy'
import type { JourneyArtifact, JourneyEra, JourneyNextRoute, JourneyStation } from '../../types/journey'
import JourneyEraNavigator from './JourneyEraNavigator'
import JourneyMapLegend from './JourneyMapLegend'
import JourneyNextRouteTerminal from './JourneyNextRouteTerminal'
import JourneyRegionGate from './JourneyRegionGate'
import JourneyRouteLayer from './JourneyRouteLayer'

export type JourneyWorldMapHandle = {
  focusEraGate: (eraId: string) => void
}

type JourneyWorldMapProps = {
  eras: JourneyEra[]
  nextRoute: JourneyNextRoute
  activeEraId: string
  onActiveEraChange: (eraId: string) => void
  onEnterRegion: (eraId: string) => void
  scrollRootRef: RefObject<HTMLElement | null>
  restoreScrollTop: number | null
  reducedMotion: boolean
  currentEraId: string
  expandedEraIds: ReadonlySet<string>
  collapsedEraIds: ReadonlySet<string>
  onSetEraExpanded: (eraId: string, expanded: boolean) => void
  stationsOverride?: readonly JourneyStation[]
  artifactsOverride?: readonly JourneyArtifact[]
}

const JourneyWorldMap = forwardRef<JourneyWorldMapHandle, JourneyWorldMapProps>(function JourneyWorldMap({
  eras,
  nextRoute,
  activeEraId,
  onActiveEraChange,
  onEnterRegion,
  scrollRootRef,
  restoreScrollTop,
  reducedMotion,
  currentEraId,
  expandedEraIds,
  collapsedEraIds,
  onSetEraExpanded,
  stationsOverride,
  artifactsOverride,
}, ref) {
  const routeRef = useRef<HTMLOListElement>(null)
  const gateRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const terminalRef = useRef<HTMLDivElement | null>(null)
  const archiveButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const anchorFramesRef = useRef<number[]>([])
  const hasPositioned = useRef(false)

  useImperativeHandle(ref, () => ({
    focusEraGate: (eraId: string) => {
      requestAnimationFrame(() => gateRefs.current[eraId]?.focus({ preventScroll: true }))
    },
  }), [])

  useEffect(() => {
    const root = scrollRootRef.current
    const route = routeRef.current
    if (!root || !route) return
    const sections = Array.from(route.querySelectorAll<HTMLElement>('[data-era-section]:not([data-era-section="next-route"])'))
    let lastId = ''
    const observer = new IntersectionObserver(entries => {
      if (!hasPositioned.current) return
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]
      const id = (visible?.target as HTMLElement | undefined)?.dataset.eraSection
      if (id && id !== lastId) {
        lastId = id
        onActiveEraChange(id)
      }
    }, {
      root,
      rootMargin: '-24% 0px -42% 0px',
      threshold: [0.15, 0.35, 0.6],
    })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [onActiveEraChange, scrollRootRef])

  useEffect(() => {
    if (hasPositioned.current) return
    let secondFrame = 0
    let settleFrame = 0
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        if (restoreScrollTop !== null) {
          scrollRootRef.current?.scrollTo({ top: restoreScrollTop, behavior: 'auto' })
        } else {
          const root = scrollRootRef.current
          const gate = gateRefs.current[activeEraId]?.closest<HTMLElement>('[data-era-section]')
          if (root && gate) {
            const top = root.scrollTop + gate.getBoundingClientRect().top - root.clientHeight * 0.3
            root.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
          }
        }
        settleFrame = requestAnimationFrame(() => { hasPositioned.current = true })
      })
    })
    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
      cancelAnimationFrame(settleFrame)
    }
  }, [activeEraId, restoreScrollTop, scrollRootRef])

  useEffect(() => () => {
    anchorFramesRef.current.forEach(frame => cancelAnimationFrame(frame))
  }, [])

  const stationsForEra = (eraId: string) => stationsOverride
    ? [...stationsOverride].filter(station => station.eraId === eraId).sort((left, right) => left.order - right.order)
    : getStationsByEraId(eraId)

  const eraArtifacts = useMemo(() => Object.fromEntries(eras.map(era => {
    const artifacts = stationsForEra(era.id)
      .flatMap(station => artifactsOverride
        ? artifactsOverride.filter(artifact => artifact.stationId === station.id)
        : getArtifactsByStationId(station.id))
      .filter(artifact => artifact.verification !== 'needs-confirmation')
    return [era.id, artifacts[0]]
  })), [artifactsOverride, eras, stationsOverride])

  const presentationModes = useMemo(() => Object.fromEntries(eras.map(era => [era.id, getEraPresentationMode({
    eras,
    era,
    activeEraId,
    currentEraId,
    expandedEraIds,
    collapsedEraIds,
  })])), [activeEraId, collapsedEraIds, currentEraId, eras, expandedEraIds])

  const scrollToEra = (eraId: string) => {
    onActiveEraChange(eraId)
    onSetEraExpanded(eraId, true)
    const frame = requestAnimationFrame(() => {
      gateRefs.current[eraId]?.closest('[data-era-section]')?.scrollIntoView({
        block: 'center',
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    })
    anchorFramesRef.current.push(frame)
  }

  const toggleEra = (eraId: string, expanded: boolean) => {
    const root = scrollRootRef.current
    const anchor = routeRef.current?.querySelector<HTMLElement>(`[data-era-section="${eraId}"]`)
    const beforeTop = anchor?.getBoundingClientRect().top ?? 0
    onSetEraExpanded(eraId, expanded)
    const first = requestAnimationFrame(() => {
      const second = requestAnimationFrame(() => {
        if (root && anchor) root.scrollBy({ top: anchor.getBoundingClientRect().top - beforeTop, behavior: 'auto' })
        archiveButtonRefs.current[eraId]?.focus({ preventScroll: true })
      })
      anchorFramesRef.current.push(second)
    })
    anchorFramesRef.current.push(first)
  }

  const focusEraGate = (eraId: string) => {
    gateRefs.current[eraId]?.focus({ preventScroll: true })
  }

  const focusTerminal = () => {
    terminalRef.current?.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' })
    terminalRef.current?.focus({ preventScroll: true })
  }

  return (
    <section
      className="journey-world"
      aria-label="Journey World Map"
      data-era-count={eras.length}
      data-large-archive={eras.length >= 8 || undefined}
    >
      <div className="journey-world__navigator">
        <JourneyEraNavigator
          eras={eras}
          nextRoute={nextRoute}
          activeEraId={activeEraId}
          onSelectEra={scrollToEra}
          onFocusEraGate={focusEraGate}
          onSelectNextRoute={focusTerminal}
        />
        <JourneyMapLegend />
      </div>

      <div className="journey-world__map">
        <div className="journey-world__map-label" aria-hidden="true">
          <span>WORLD ROUTE / KNOWN CHRONOLOGY</span>
          <span>SCROLL TO NAVIGATE</span>
        </div>
        <ol ref={routeRef} className="journey-region-list" aria-label="Journey regions">
          <JourneyRouteLayer
            containerRef={routeRef}
            nodeSelector="[data-world-route-node]"
            measureKey={eras.map(era => `${era.id}:${presentationModes[era.id]}`).join(',')}
            variant="world"
          />
          {eras.map(era => (
            <JourneyRegionGate
              key={era.id}
              era={era}
              stationCount={stationsForEra(era.id).length}
              active={era.id === activeEraId}
              artifact={eraArtifacts[era.id]}
              onActivate={() => onActiveEraChange(era.id)}
              onEnter={() => onEnterRegion(era.id)}
              enterButtonRef={element => { gateRefs.current[era.id] = element }}
              presentationMode={presentationModes[era.id]}
              onToggleExpanded={() => toggleEra(era.id, presentationModes[era.id] !== 'expanded')}
              archiveButtonRef={element => { archiveButtonRefs.current[era.id] = element }}
            />
          ))}
          <JourneyNextRouteTerminal route={nextRoute} terminalRef={element => { terminalRef.current = element }} />
        </ol>
      </div>
    </section>
  )
})

export default JourneyWorldMap
