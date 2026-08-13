import type { JourneySpikeEntry } from '../data/journeySpikeEntries'
import JourneySpikeMarkerPreview from './JourneySpikeMarkerPreview'

type JourneySpikeMobilePreviewProps = {
  entry: JourneySpikeEntry | null
  onOpen: () => void
  onDismiss: () => void
}

export default function JourneySpikeMobilePreview({ entry, onOpen, onDismiss }: JourneySpikeMobilePreviewProps) {
  if (!entry) return null
  return (
    <aside className="jv2-mobile-preview" aria-live="polite" aria-label="Selected map record preview">
      <JourneySpikeMarkerPreview entry={entry} onOpen={onOpen} onDismiss={onDismiss} mobile />
    </aside>
  )
}
