import { getArtifactsBySubStopId } from '../../data/journeySelectors'
import type { JourneyStation, JourneySubStop } from '../../types/journey'
import JourneyArtifactPlaceholder from './JourneyArtifactPlaceholder'

type JourneySubStopPreviewProps = {
  station: JourneyStation
  subStop: JourneySubStop
}

const internalContext = /require(?:s)? confirmation|remain(?:s)? pending confirmation|awaits? (?:a source|confirmation)|unverified/i

export default function JourneySubStopPreview({ station, subStop }: JourneySubStopPreviewProps) {
  const artifact = getArtifactsBySubStopId(subStop.id)
    .find(candidate => candidate.verification !== 'needs-confirmation')
  const summaries = subStop.summary.filter(line => !internalContext.test(line))

  return (
    <section className="journey-sub-stop-preview" aria-live="polite" aria-labelledby="journey-sub-stop-preview-title">
      <div className="journey-sub-stop-preview__copy">
        <span>SELECTED TRANSFER / ARCHIVE LOG</span>
        <h3 id="journey-sub-stop-preview-title">{subStop.title}</h3>
        {subStop.period && <p className="journey-sub-stop-preview__period">{subStop.period}</p>}
        {subStop.role && <p className="journey-sub-stop-preview__role">{subStop.role}</p>}
        {summaries.length > 0
          ? summaries.map(summary => <p key={summary}>{summary}</p>)
          : <p>ARCHIVE ENTRY PARTIALLY DOCUMENTED</p>}
        <small>{artifact ? 'VISUAL MATERIAL AWAITING EXPORT' : 'NO PUBLIC ARTIFACT ASSIGNED'}</small>
      </div>
      <JourneyArtifactPlaceholder
        title={subStop.title}
        index={station.index}
        period={subStop.period ?? station.period}
        accent={station.accent}
        artifactLabel={artifact?.label ?? 'SUB-STOP ARCHIVE FRAGMENT'}
        assetStatus={artifact ? 'VISUAL MATERIAL AWAITING EXPORT' : 'ARCHIVE CONTEXT ONLY'}
        compact
      />
    </section>
  )
}
