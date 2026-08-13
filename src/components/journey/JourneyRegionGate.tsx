import type { JourneyArtifact, JourneyEra } from '../../types/journey'
import type { JourneyEraPresentationMode } from '../../data/journeyArchivePolicy'
import JourneyArtifactPlaceholder from './JourneyArtifactPlaceholder'

type JourneyRegionGateProps = {
  era: JourneyEra
  stationCount: number
  active: boolean
  artifact?: JourneyArtifact
  onActivate: () => void
  onEnter: () => void
  enterButtonRef: (element: HTMLButtonElement | null) => void
  presentationMode?: JourneyEraPresentationMode
  onToggleExpanded?: () => void
  archiveButtonRef?: (element: HTMLButtonElement | null) => void
}

export default function JourneyRegionGate({
  era,
  stationCount,
  active,
  artifact,
  onActivate,
  onEnter,
  enterButtonRef,
  presentationMode = 'expanded',
  onToggleExpanded,
  archiveButtonRef,
}: JourneyRegionGateProps) {
  const isCurrent = era.status === 'current'
  const compressed = presentationMode !== 'expanded'
  return (
    <li
      className="journey-region-gate-wrap"
      data-era-section={era.id}
      data-lane={Number(era.index) % 2 === 0 ? 'left' : 'right'}
      data-presentation={presentationMode}
    >
      <article
        className="journey-region-gate"
        data-journey-era-anchor={era.id}
        data-active={active || undefined}
        data-current={isCurrent || undefined}
        data-accent={era.accent}
        onPointerDown={onActivate}
      >
        <span className="journey-region-gate__route-node" data-world-route-node aria-hidden="true" />
        <div className="journey-region-gate__copy">
          <div className="journey-region-gate__eyebrow">
            <span>REGION {era.index}</span>
            <span>{isCurrent ? 'YOU ARE HERE / CURRENT REGION' : 'ROUTE COMPLETE'}</span>
          </div>
          <h2>{era.title}</h2>
          <p className="journey-region-gate__subtitle">{era.subtitle}</p>
          <p className="journey-region-gate__period">{era.period}</p>
          {!compressed && <p className="journey-region-gate__summary">{era.summary[0]}</p>}
          <div className="journey-region-gate__footer">
            <span>{stationCount} {stationCount === 1 ? 'STATION' : 'STATIONS'}</span>
            <span>{era.status.toUpperCase()}</span>
          </div>
          <button
            ref={enterButtonRef}
            type="button"
            className="journey-enter-region"
            aria-label={`Enter ${era.title} region`}
            onFocus={onActivate}
            onClick={onEnter}
          >
            ENTER REGION <span aria-hidden="true">-&gt;</span>
          </button>
          {!isCurrent && onToggleExpanded && (
            <button
              ref={archiveButtonRef}
              type="button"
              className="journey-region-gate__archive-toggle"
              aria-expanded={!compressed}
              aria-label={`${compressed ? 'Expand' : 'Collapse'} ${era.title} era presentation`}
              onPointerDown={event => event.stopPropagation()}
              onClick={event => {
                event.stopPropagation()
                onToggleExpanded()
              }}
            >
              {compressed ? 'EXPAND ERA' : 'COLLAPSE ERA'}
            </button>
          )}
        </div>
        {!compressed && (
          <JourneyArtifactPlaceholder
            title={era.title}
            index={era.index}
            period={era.period}
            accent={era.accent}
            artifactLabel={artifact ? 'VISUAL ARCHIVE REGISTERED' : 'REGION MAP FRAGMENT'}
            compact
          />
        )}
      </article>
    </li>
  )
}
