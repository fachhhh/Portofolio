import type { JourneyArtifact, JourneyStation, JourneySubStop } from '../../types/journey'
import JourneyArtifactPlaceholder from './JourneyArtifactPlaceholder'

type JourneyActiveSummaryProps = {
  station: JourneyStation
  subStops: JourneySubStop[]
  artifacts: JourneyArtifact[]
  onExplore: () => void
  exploreButtonRef?: (element: HTMLButtonElement | null) => void
}

export default function JourneyActiveSummary({ station, subStops, artifacts, onExplore, exploreButtonRef }: JourneyActiveSummaryProps) {
  const isCurrent = station.status === 'current'
  const artifactState = artifacts.length > 0
    ? 'VISUAL MATERIAL AWAITING EXPORT'
    : 'NO PUBLIC ARTIFACT ASSIGNED'
  const progressNote = station.summary.find(entry => entry.toLowerCase().includes('still in progress'))
  const displayStatus = progressNote ? 'degree in progress' : station.status

  return (
    <aside
      className="journey-active-summary"
      data-accent={station.accent}
      aria-live="polite"
      aria-label={`Active station: ${station.title}`}
    >
      <div className="journey-active-summary__heading">
        <span>ACTIVE STOP / {station.index}</span>
        <strong>{isCurrent ? 'YOU ARE HERE / CURRENT STOP' : 'ROUTE ARCHIVE'}</strong>
      </div>
      <h3>{station.title}</h3>
      <p className="journey-active-summary__subtitle">{station.subtitle}</p>
      <dl className="journey-active-summary__facts">
        <div><dt>PERIOD</dt><dd>{station.period}</dd></div>
        <div><dt>ROLE</dt><dd>{station.role ?? 'ARCHIVE ROLE NOT LISTED'}</dd></div>
        <div><dt>CATEGORY</dt><dd>{station.category}</dd></div>
        <div><dt>STATUS</dt><dd>{displayStatus}</dd></div>
      </dl>
      <p className="journey-active-summary__copy">{station.summary[0]}</p>
      {progressNote && <p className="journey-active-summary__notice">{progressNote}</p>}
      <div className="journey-active-summary__counts">
        <span>{subStops.length} SUB-STOPS</span>
        <span>{station.relatedProjectIds.length} RELATED PROJECTS</span>
      </div>
      <JourneyArtifactPlaceholder
        title={station.title}
        index={station.index}
        period={station.period}
        accent={station.accent}
        artifactLabel={artifacts.length ? 'REGISTERED VISUAL ARCHIVE' : 'ACTIVE STOP FRAGMENT'}
        assetStatus={artifactState}
        compact
      />
      <p className="journey-active-summary__archive-note">
        {station.contentStatus === 'complete'
          ? 'CATALOG ENTRY DOCUMENTED'
          : 'ARCHIVE ENTRY PARTIALLY DOCUMENTED'}
      </p>
      <button
        ref={exploreButtonRef}
        type="button"
        className="journey-explore-station"
        onClick={onExplore}
      >
        EXPLORE STATION <span aria-hidden="true">-&gt;</span>
      </button>
    </aside>
  )
}
