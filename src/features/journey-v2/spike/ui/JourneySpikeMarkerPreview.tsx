import type { JourneySpikeEntry } from '../data/journeySpikeEntries'

type JourneySpikeMarkerPreviewProps = {
  entry: JourneySpikeEntry
  onOpen: () => void
  onDismiss?: () => void
  mobile?: boolean
}

export default function JourneySpikeMarkerPreview({ entry, onOpen, onDismiss, mobile = false }: JourneySpikeMarkerPreviewProps) {
  return (
    <div className={`jv2-preview${mobile ? ' jv2-preview--mobile' : ''}`} data-entry-id={entry.id}>
      <div className="jv2-preview__signal" aria-hidden="true">{entry.code}</div>
      <div className="jv2-preview__body">
        <p className="jv2-kicker">{entry.category}</p>
        <h3>{entry.title}</h3>
        <p className="jv2-preview__period">{entry.period}</p>
        <p className="jv2-preview__teaser">{entry.teaser}</p>
        <div className="jv2-preview__actions">
          <button type="button" className="jv2-command" onClick={onOpen}>OPEN RECORD</button>
          {onDismiss && (
            <button type="button" className="jv2-icon-command" onClick={onDismiss} aria-label="Dismiss preview" title="Dismiss preview">
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
