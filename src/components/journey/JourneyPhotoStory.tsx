import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import type { JourneyStation } from '../../types/journey'
import type { JourneyDistrictArtifact } from './JourneyArtifactPlate'
import JourneyPhotoStoryBlock from './JourneyPhotoStoryBlock'
import { getPublicJourneyStoryLines } from './JourneyStationStory'

type JourneyPhotoStoryProps = {
  station: JourneyStation
  artifacts: JourneyDistrictArtifact[]
  scrollRootRef: RefObject<HTMLElement | null>
  reducedMotion: boolean
}

const movementDefinitions = [
  { index: '01', short: 'SETTING', title: 'THE SETTING', field: 'happened' },
  { index: '02', short: 'WORK', title: 'THE WORK', field: 'contribution' },
  { index: '03', short: 'SHIFT', title: 'THE SHIFT', field: 'shift' },
  { index: '04', short: 'REMAINS', title: 'WHAT REMAINS', field: 'outputs' },
] as const

export default function JourneyPhotoStory({ station, artifacts, scrollRootRef, reducedMotion }: JourneyPhotoStoryProps) {
  const [activeMovement, setActiveMovement] = useState(0)
  const sectionRefs = useRef<(HTMLElement | null)[]>([])
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const movements = useMemo(() => movementDefinitions.map((movement, index) => ({
    ...movement,
    lines: getPublicJourneyStoryLines(station[movement.field]),
    artifact: artifacts[index % artifacts.length],
  })), [artifacts, station])

  useEffect(() => {
    setActiveMovement(0)
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]
      if (!visible) return
      const index = sectionRefs.current.findIndex(section => section === visible.target)
      if (index >= 0) setActiveMovement(index)
    }, { root: scrollRootRef.current, rootMargin: '-20% 0px -55%', threshold: [0.15, 0.4, 0.7] })
    sectionRefs.current.forEach(section => section && observer.observe(section))
    return () => observer.disconnect()
  }, [scrollRootRef, station.id])

  const moveTo = (index: number, focusButton = false) => {
    const target = Math.max(0, Math.min(movements.length - 1, index))
    setActiveMovement(target)
    sectionRefs.current[target]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    if (focusButton) buttonRefs.current[target]?.focus({ preventScroll: true })
  }

  const handleProgressKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    let target = activeMovement
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = Math.min(movements.length - 1, activeMovement + 1)
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = Math.max(0, activeMovement - 1)
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = movements.length - 1
    else return
    event.preventDefault()
    moveTo(target, true)
  }

  return (
    <div className="journey-photo-story">
      <nav className="journey-district-progress" aria-label="District story progress" onKeyDown={handleProgressKeyDown}>
        {movements.map((movement, index) => (
          <button
            key={movement.index}
            ref={element => { buttonRefs.current[index] = element }}
            type="button"
            aria-current={activeMovement === index ? 'step' : undefined}
            onClick={() => moveTo(index)}
          >
            <span>{movement.index}</span>
            <strong>{movement.short}</strong>
          </button>
        ))}
      </nav>
      <div className="journey-photo-story__movements">
        {movements.map((movement, index) => (
          <JourneyPhotoStoryBlock
            key={movement.index}
            index={movement.index}
            title={movement.title}
            lines={movement.lines}
            artifact={movement.artifact}
            station={station}
            sectionRef={element => { sectionRefs.current[index] = element }}
          />
        ))}
      </div>
    </div>
  )
}
