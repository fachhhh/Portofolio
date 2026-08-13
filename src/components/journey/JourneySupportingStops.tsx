import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import type { JourneyStation } from '../../types/journey'
import JourneyRouteLayer from './JourneyRouteLayer'
import JourneyStationNode from './JourneyStationNode'

type JourneySupportingStopsProps = {
  stations: JourneyStation[]
  activeStationId: string
  onSelectStation: (stationId: string) => void
  scrollRootRef: RefObject<HTMLElement | null>
  reducedMotion: boolean
}

export default function JourneySupportingStops({
  stations,
  activeStationId,
  onSelectStation,
  scrollRootRef,
  reducedMotion,
}: JourneySupportingStopsProps) {
  const [expanded, setExpanded] = useState(() => stations.some(station => station.id === activeStationId))
  const [revealState, setRevealState] = useState<'closed' | 'opening' | 'open' | 'closing'>(() => expanded ? 'open' : 'closed')
  const sectionRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const frameRefs = useRef<number[]>([])
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (stations.some(station => station.id === activeStationId) && !expanded) {
      setExpanded(true)
      setRevealState('opening')
      timerRef.current = window.setTimeout(() => setRevealState('open'), reducedMotion ? 0 : 220)
    }
  }, [activeStationId, expanded, reducedMotion, stations])

  useEffect(() => () => {
    frameRefs.current.forEach(frame => cancelAnimationFrame(frame))
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
  }, [])

  const compensateAnchor = (beforeTop: number) => {
    const root = scrollRootRef.current
    const first = requestAnimationFrame(() => {
      const second = requestAnimationFrame(() => {
        if (root && sectionRef.current) root.scrollBy({ top: sectionRef.current.getBoundingClientRect().top - beforeTop, behavior: 'auto' })
        sectionRef.current?.querySelector<HTMLButtonElement>('.journey-supporting-stops__toggle')?.focus({ preventScroll: true })
      })
      frameRefs.current.push(second)
    })
    frameRefs.current.push(first)
  }

  const toggle = () => {
    if (revealState === 'closing' || revealState === 'opening') return
    const beforeTop = sectionRef.current?.getBoundingClientRect().top ?? 0
    if (expanded) {
      sectionRef.current?.querySelector<HTMLButtonElement>('.journey-supporting-stops__toggle')?.focus({ preventScroll: true })
      setRevealState('closing')
      timerRef.current = window.setTimeout(() => {
        setExpanded(false)
        setRevealState('closed')
        compensateAnchor(beforeTop)
      }, reducedMotion ? 0 : 180)
      return
    }
    setExpanded(true)
    setRevealState('opening')
    timerRef.current = window.setTimeout(() => setRevealState('open'), reducedMotion ? 0 : 220)
    compensateAnchor(beforeTop)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    const activeIndex = Math.max(0, stations.findIndex(station => station.id === activeStationId))
    let target = activeIndex
    if (event.key === 'ArrowDown') target = Math.min(stations.length - 1, activeIndex + 1)
    else if (event.key === 'ArrowUp') target = Math.max(0, activeIndex - 1)
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = stations.length - 1
    else return
    event.preventDefault()
    onSelectStation(stations[target].id)
    buttonRefs.current[target]?.focus({ preventScroll: true })
    buttonRefs.current[target]?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="journey-supporting-stops"
      data-reveal-state={revealState}
      aria-labelledby="journey-supporting-stops-heading"
    >
      <div className="journey-supporting-stops__header">
        <div>
          <span>LOCAL BRANCH / SUPPORTING HISTORY</span>
          <h3 id="journey-supporting-stops-heading">SUPPORTING STOPS</h3>
        </div>
        <button
          type="button"
          className="journey-supporting-stops__toggle"
          aria-expanded={expanded && revealState !== 'closing'}
          aria-controls="journey-supporting-stops-list"
          onClick={toggle}
        >
          {expanded && revealState !== 'closing' ? 'HIDE STOPS' : `SHOW ${stations.length} STOPS`}
        </button>
      </div>
      {expanded && (
        <ol
          ref={listRef}
          id="journey-supporting-stops-list"
          className="journey-supporting-stops__list"
          aria-hidden={revealState === 'closing' || undefined}
          inert={revealState === 'closing'}
          onKeyDown={handleKeyDown}
        >
          <JourneyRouteLayer
            containerRef={listRef}
            nodeSelector="[data-region-route-node]"
            measureKey={stations.map(station => station.id).join(',')}
            variant="region"
          />
          {stations.map((station, index) => (
            <JourneyStationNode
              key={station.id}
              station={station}
              selected={station.id === activeStationId}
              onSelect={() => onSelectStation(station.id)}
              buttonRef={element => { buttonRefs.current[index] = element }}
            />
          ))}
        </ol>
      )}
    </section>
  )
}
