import { useState } from 'react'
import type { JourneyStation } from '../../types/journey'

type JourneyStationNodeProps = {
  station: JourneyStation
  selected: boolean
  disabled?: boolean
  onSelect: () => void
  buttonRef: (element: HTMLButtonElement | null) => void
}

export default function JourneyStationNode({
  station,
  selected,
  disabled = false,
  onSelect,
  buttonRef,
}: JourneyStationNodeProps) {
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const transientState = disabled ? 'disabled' : selected ? 'selected' : focused ? 'focused' : hovered ? 'hovered' : 'default'
  const isCurrent = station.status === 'current'

  return (
    <li className="journey-station-position" data-lane={station.routeLane}>
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        className="journey-station-node"
        data-state={transientState}
        data-importance={station.importance}
        data-current={isCurrent || undefined}
        data-accent={station.accent}
        data-journey-station-anchor={station.id}
        data-region-route-node
        aria-current={selected ? 'location' : undefined}
        aria-label={`${station.title}, ${station.period}${isCurrent ? ', current stop' : ''}`}
        onClick={onSelect}
        onFocus={() => { setFocused(true); onSelect() }}
        onBlur={() => setFocused(false)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onPointerDown={() => setHovered(false)}
      >
        <span className="journey-station-node__marker" aria-hidden="true" />
        <span className="journey-station-node__index">STOP {station.index}</span>
        <strong>{station.title}</strong>
        <span className="journey-station-node__period">{station.period}</span>
        {isCurrent && <span className="journey-station-node__current">YOU ARE HERE / CURRENT STOP</span>}
        {station.importance === 'supporting' && <small>SUPPORTING STOP</small>}
      </button>
    </li>
  )
}
