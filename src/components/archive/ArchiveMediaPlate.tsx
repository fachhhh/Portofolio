import type { ArchiveMedia, ArchiveRecord } from '../../types/archive'

interface ArchiveMediaPlateProps {
  media: ArchiveMedia
  record: ArchiveRecord
  compact?: boolean
}

export default function ArchiveMediaPlate({ media, record, compact = false }: ArchiveMediaPlateProps) {
  if (media.kind === 'image' && media.src) {
    return (
      <figure className="archive-media archive-media--image" data-compact={compact || undefined}>
        <img src={media.src} alt={compact ? '' : media.alt} />
        {!compact && <figcaption>{media.caption}</figcaption>}
      </figure>
    )
  }

  return (
    <figure
      className="archive-media archive-media--plate"
      data-category={record.category}
      data-compact={compact || undefined}
      role="img"
      aria-label={media.alt}
    >
      <span className="archive-media__register" aria-hidden="true" />
      <div className="archive-media__accession">{record.accession}</div>
      <strong>{media.label}</strong>
      {!compact && <figcaption>{media.caption}</figcaption>}
      <small>{record.format}</small>
    </figure>
  )
}
