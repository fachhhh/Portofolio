import type { ArchiveRecord } from '../../types/archive'
import ArchiveMediaPlate from './ArchiveMediaPlate'

interface ArchiveRecordTileProps {
  record: ArchiveRecord
  onOpen: (record: ArchiveRecord, trigger: HTMLButtonElement) => void
  buttonRef: (element: HTMLButtonElement | null) => void
}

export default function ArchiveRecordTile({ record, onOpen, buttonRef }: ArchiveRecordTileProps) {
  return (
    <article className="archive-record" data-category={record.category}>
      <button
        ref={buttonRef}
        type="button"
        className="archive-record__button"
        aria-label={`Open ${record.accession}: ${record.title}, ${record.category}, ${record.format}`}
        onClick={(event) => onOpen(record, event.currentTarget)}
      >
        <div className="archive-record__index">
          <strong>{record.accession}</strong>
          <span>{record.category}</span>
        </div>
        <ArchiveMediaPlate media={record.media[0]} record={record} compact />
        <div className="archive-record__copy">
          <h2>{record.title}</h2>
          <span>{record.period}</span>
          <small>{record.format}</small>
        </div>
      </button>
    </article>
  )
}

