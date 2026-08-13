import { FloatingPortal } from '@floating-ui/react'
import { AnimatePresence, motion } from 'motion/react'
import type { CSSProperties, Ref } from 'react'
import type { JourneyMapEntry } from '../types/journeyMap'

type JourneyMarkerPreviewProps = {
  entry: JourneyMapEntry | null
  floatingStyles: CSSProperties
  floatingRef: Ref<HTMLDivElement>
  reducedMotion: boolean
  onOpen: (trigger: HTMLButtonElement) => void
  onPointerEnter: () => void
  onPointerLeave: () => void
  onFocus: () => void
  onBlur: () => void
}

export default function JourneyMarkerPreview(props: JourneyMarkerPreviewProps) {
  const entry = props.entry
  const status = entry?.status === 'current' ? 'CURRENT' : entry?.status === 'locked' ? 'LOCKED' : 'AVAILABLE'

  return (
    <FloatingPortal>
      <AnimatePresence>
        {entry && (
          <motion.div
            key="journey-marker-preview"
            ref={props.floatingRef}
            className="journey-v2-map__preview"
            data-preview-entry={entry.id}
            role="region"
            aria-label={`${entry.title} marker preview`}
            style={props.floatingStyles}
            initial={props.reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, clipPath: 'inset(0 18% 0 0)' }}
            animate={props.reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0)' }}
            exit={props.reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, clipPath: 'inset(0 0 0 18%)' }}
            transition={{ duration: props.reducedMotion ? 0.08 : 0.16 }}
            onPointerEnter={props.onPointerEnter}
            onPointerLeave={props.onPointerLeave}
            onFocusCapture={props.onFocus}
            onBlurCapture={props.onBlur}
          >
            <div className="journey-v2-map__preview-topline">
              <span>{entry.category}</span>
              <strong data-status={entry.status}>{status}</strong>
            </div>
            <h2>{entry.title}</h2>
            <p className="journey-v2-map__preview-period">{entry.period}</p>
            <p>{entry.teaser}</p>
            {entry.status !== 'locked' ? (
              <button type="button" onClick={(event) => props.onOpen(event.currentTarget)}>OPEN RECORD</button>
            ) : (
              <span className="journey-v2-map__preview-locked">RECORD UNAVAILABLE // INFORMATIONAL ONLY</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </FloatingPortal>
  )
}
