import type { JourneyAccent } from '../../types/journey'

type JourneyArtifactPlaceholderProps = {
  title: string
  index: string
  period: string
  accent: JourneyAccent
  artifactLabel?: string
  assetStatus?: string
  compact?: boolean
}

export default function JourneyArtifactPlaceholder({
  title,
  index,
  period,
  accent,
  artifactLabel = 'ROUTE ARCHIVE FRAGMENT',
  assetStatus = 'ARCHIVE MATERIAL AWAITING EXPORT',
  compact = false,
}: JourneyArtifactPlaceholderProps) {
  return (
    <div
      className={`journey-artifact${compact ? ' journey-artifact--compact' : ''}`}
      data-accent={accent}
      aria-hidden="true"
    >
      <span className="journey-artifact__registration">+ ROUTE / {index}</span>
      <strong className="journey-artifact__index">{index}</strong>
      <span className="journey-artifact__title">{title}</span>
      <span className="journey-artifact__period">{period}</span>
      <span className="journey-artifact__label">{artifactLabel}</span>
      <span className="journey-artifact__status">{assetStatus}</span>
      <i className="journey-artifact__line journey-artifact__line--a" />
      <i className="journey-artifact__line journey-artifact__line--b" />
    </div>
  )
}
