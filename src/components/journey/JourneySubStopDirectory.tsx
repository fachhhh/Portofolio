import { useRef, useState, type KeyboardEvent } from 'react'
import type { JourneySubStop } from '../../types/journey'

type JourneySubStopDirectoryProps = {
  subStops: JourneySubStop[]
  activeSubStopId: string
  onSelect: (subStopId: string) => void
}

type SubStopButtonProps = {
  subStop: JourneySubStop
  selected: boolean
  onSelect: () => void
  buttonRef: (element: HTMLButtonElement | null) => void
}

function SubStopButton({ subStop, selected, onSelect, buttonRef }: SubStopButtonProps) {
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const disabled = false
  const state = disabled ? 'disabled' : selected ? 'selected' : focused ? 'focused' : hovered ? 'hovered' : 'default'

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={disabled}
      className="journey-sub-stop-button"
      data-state={state}
      aria-current={selected ? 'location' : undefined}
      onClick={onSelect}
      onFocus={() => { setFocused(true); onSelect() }}
      onBlur={() => setFocused(false)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={() => setHovered(false)}
    >
      <span className="journey-sub-stop-button__marker" aria-hidden="true" />
      <strong>{subStop.title}</strong>
      {subStop.period && <span>{subStop.period}</span>}
      {subStop.role && <small>{subStop.role}</small>}
    </button>
  )
}

export default function JourneySubStopDirectory({ subStops, activeSubStopId, onSelect }: JourneySubStopDirectoryProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = Math.max(0, subStops.findIndex(subStop => subStop.id === activeSubStopId))
    let nextIndex = currentIndex
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = Math.min(subStops.length - 1, currentIndex + 1)
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = Math.max(0, currentIndex - 1)
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = subStops.length - 1
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(subStops[currentIndex].id)
      return
    } else return

    event.preventDefault()
    onSelect(subStops[nextIndex].id)
    buttonRefs.current[nextIndex]?.focus({ preventScroll: true })
  }

  return (
    <section className="journey-sub-stops" aria-labelledby="journey-sub-stops-title">
      <header>
        <span>ROUTE TRANSFERS</span>
        <h2 id="journey-sub-stops-title">SUB-STOPS</h2>
        <strong>{subStops.length.toString().padStart(2, '0')}</strong>
      </header>
      <div className="journey-sub-stops__directory" role="list" onKeyDown={handleKeyDown}>
        {subStops.map((subStop, index) => (
          <div role="listitem" key={subStop.id}>
            <SubStopButton
              subStop={subStop}
              selected={subStop.id === activeSubStopId}
              onSelect={() => onSelect(subStop.id)}
              buttonRef={element => { buttonRefs.current[index] = element }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
