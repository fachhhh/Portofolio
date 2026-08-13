import type { JourneySpikeEntry, JourneySpikeMediaPlate } from '../data/journeySpikeEntries'

type JourneySpikeMediaPlateProps = {
  entry: JourneySpikeEntry
  media: JourneySpikeMediaPlate
  compact?: boolean
}

export default function JourneySpikeMediaPlate({ entry, media, compact = false }: JourneySpikeMediaPlateProps) {
  return (
    <figure className={`jv2-media-plate jv2-media-plate--${media.kind}${compact ? ' is-compact' : ''}`} aria-label={media.alt}>
      <div className="jv2-media-plate__crop" aria-hidden="true" />
      <div className="jv2-media-plate__header">
        <span>{entry.code} / {media.kind.toUpperCase()}</span>
        <span>{media.coordinate}</span>
      </div>
      <div className="jv2-media-plate__index" aria-hidden="true">{media.index}</div>
      <div className="jv2-media-plate__blocks" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <figcaption>
        <strong>{media.caption}</strong>
        <span>SYNTHETIC MEDIA / NO REAL ASSET</span>
      </figcaption>
    </figure>
  )
}
