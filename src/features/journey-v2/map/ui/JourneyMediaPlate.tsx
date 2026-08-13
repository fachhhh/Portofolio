import type { JourneyMapEntry, JourneyMapMedia } from '../types/journeyMap'

type JourneyMediaPlateProps = {
  entry: JourneyMapEntry
  media: JourneyMapMedia
  compact?: boolean
}

export default function JourneyMediaPlate({ entry, media, compact = false }: JourneyMediaPlateProps) {
  const mediaIndex = Number(media.id.slice(-1))
  const coordinate = `${entry.mapPosition.x.toFixed(1)} / ${entry.mapPosition.z.toFixed(1)}`
  return (
    <figure className="journey-v2-map__media-figure" data-media-type={media.type} data-compact={compact || undefined}>
      <div
        className="journey-v2-map__media-plate"
        role={media.src ? undefined : 'img'}
        aria-label={media.src ? undefined : media.alt}
        data-has-asset={media.src ? 'true' : undefined}
      >
        {media.src ? (
          <img src={media.src} alt={compact ? '' : media.alt} />
        ) : (
          <>
            <span className="journey-v2-map__media-crop journey-v2-map__media-crop--a" aria-hidden="true" />
            <span className="journey-v2-map__media-crop journey-v2-map__media-crop--b" aria-hidden="true" />
            <span className="journey-v2-map__media-index" aria-hidden="true">0{mediaIndex}</span>
            <span className="journey-v2-map__media-code">SIGNAL {entry.signalCode} // {coordinate}</span>
            <span className="journey-v2-map__media-type">RECORD PLATE</span>
            <span className="journey-v2-map__media-block journey-v2-map__media-block--one" aria-hidden="true" />
            <span className="journey-v2-map__media-block journey-v2-map__media-block--two" aria-hidden="true" />
            <span className="journey-v2-map__media-lines" aria-hidden="true" />
          </>
        )}
      </div>
      {!compact && <figcaption>{media.caption}</figcaption>}
    </figure>
  )
}
