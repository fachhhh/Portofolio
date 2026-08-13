import { useEffect, useRef, type KeyboardEvent } from 'react'
import type { JourneyEra, JourneyNextRoute } from '../../types/journey'

type JourneyEraNavigatorProps = {
  eras: JourneyEra[]
  nextRoute: JourneyNextRoute
  activeEraId: string
  onSelectEra: (eraId: string) => void
  onFocusEraGate: (eraId: string) => void
  onSelectNextRoute: () => void
}

export default function JourneyEraNavigator({
  eras,
  nextRoute,
  activeEraId,
  onSelectEra,
  onFocusEraGate,
  onSelectNextRoute,
}: JourneyEraNavigatorProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const index = eras.findIndex(era => era.id === activeEraId)
    buttonRefs.current[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [activeEraId, eras])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = eras.findIndex(era => era.id === activeEraId)
    let targetIndex = currentIndex
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') targetIndex = Math.min(eras.length - 1, currentIndex + 1)
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') targetIndex = Math.max(0, currentIndex - 1)
    else if (event.key === 'Home') targetIndex = 0
    else if (event.key === 'End') targetIndex = eras.length - 1
    else if (event.key === 'Enter' && currentIndex >= 0) {
      event.preventDefault()
      onFocusEraGate(activeEraId)
      return
    } else return

    event.preventDefault()
    const era = eras[targetIndex]
    onSelectEra(era.id)
    buttonRefs.current[targetIndex]?.focus({ preventScroll: true })
  }

  return (
    <nav className="journey-era-nav" aria-label="Journey eras">
      <div className="journey-era-nav__heading">
        <span>ERA NAV</span>
        <strong>{String(eras.length).padStart(2, '0')} REGIONS</strong>
      </div>
      <div className="journey-era-nav__list" onKeyDown={handleKeyDown}>
        {eras.map((era, index) => {
          const active = era.id === activeEraId
          return (
            <button
              key={era.id}
              ref={element => { buttonRefs.current[index] = element }}
              type="button"
              className="journey-era-nav__item"
              data-active={active || undefined}
              aria-current={active ? 'location' : undefined}
              onClick={() => onSelectEra(era.id)}
            >
              <span>{era.index}</span>
              <strong>{era.title}</strong>
              {era.status === 'current' && <small>CURRENT</small>}
            </button>
          )
        })}
        <button type="button" className="journey-era-nav__item journey-era-nav__item--terminal" onClick={onSelectNextRoute}>
          <span>N+1</span>
          <strong>{nextRoute.title}</strong>
          <small>INFO</small>
        </button>
      </div>
    </nav>
  )
}
