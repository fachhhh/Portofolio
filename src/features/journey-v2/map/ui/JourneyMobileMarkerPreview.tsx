import { AnimatePresence, motion } from 'motion/react'
import type { JourneyMapEntry } from '../types/journeyMap'

type JourneyMobileMarkerPreviewProps = {
  entry: JourneyMapEntry | null
  reducedMotion: boolean
  onOpen: (trigger: HTMLButtonElement) => void
  onDismiss: () => void
}

export default function JourneyMobileMarkerPreview({ entry, reducedMotion, onOpen, onDismiss }: JourneyMobileMarkerPreviewProps) {
  return (
    <AnimatePresence>
      {entry && (
        <motion.aside
          key="journey-mobile-marker-preview"
          className="journey-v2-map__mobile-preview"
          data-mobile-preview-entry={entry.id}
          aria-label={`${entry.title} mobile marker preview`}
          initial={reducedMotion ? { opacity: 0 } : { y: '100%', opacity: 0 }}
          animate={reducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { y: '35%', opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.22 }}
        >
          <div className="journey-v2-map__mobile-preview-copy">
            <span>{entry.category} // {entry.period}</span>
            <h2>{entry.title}</h2>
            <p>{entry.teaser}</p>
            {(entry.status === 'current' || entry.status === 'locked') && <strong>{entry.status.toUpperCase()}</strong>}
          </div>
          <div className="journey-v2-map__mobile-preview-actions">
            {entry.status !== 'locked' && <button type="button" onClick={(event) => onOpen(event.currentTarget)}>OPEN RECORD</button>}
            <button type="button" className="journey-v2-map__mobile-dismiss" onClick={onDismiss} aria-label="Dismiss marker preview">DISMISS</button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
