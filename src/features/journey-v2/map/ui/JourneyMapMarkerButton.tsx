import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import type { JourneyMapEntry } from '../types/journeyMap'

type JourneyMapMarkerButtonProps = {
  entry: JourneyMapEntry
  selected: boolean
  reducedMotion: boolean
  markerScale?: number
  interactionEnabled?: boolean
  hovered?: boolean
  focused?: boolean
  modalOpen?: boolean
  impact?: boolean
  registerRef?: (node: HTMLButtonElement | null) => void
  onActivate: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewEnter?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewLeave?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewFocus?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewBlur?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
}

export default function JourneyMapMarkerButton({
  entry,
  selected,
  reducedMotion,
  markerScale = 1,
  interactionEnabled = false,
  hovered = false,
  focused = false,
  modalOpen = false,
  impact = false,
  registerRef,
  onActivate,
  onPreviewEnter,
  onPreviewLeave,
  onPreviewFocus,
  onPreviewBlur,
}: JourneyMapMarkerButtonProps) {
  const locked = entry.status === 'locked'
  const current = entry.status === 'current'
  const label = `${entry.title}. ${entry.category}. ${current ? 'Current. ' : ''}${locked ? 'Locked.' : selected ? 'Selected.' : 'Select marker.'}`
  const pulseDelay = Number(entry.signalCode) * 0.23

  return (
    <button
      ref={registerRef}
      type="button"
      className="journey-v2-map__marker"
      data-selected={selected || undefined}
      data-current={current || undefined}
      data-locked={locked || undefined}
      data-hovered={hovered || undefined}
      data-focused={focused || undefined}
      data-impact={impact || undefined}
      aria-label={label}
      aria-pressed={locked ? undefined : selected}
      aria-disabled={locked || undefined}
      onClick={(event) => {
        event.stopPropagation()
        onActivate(entry, event.currentTarget)
      }}
      onPointerEnter={(event) => onPreviewEnter?.(entry, event.currentTarget)}
      onPointerLeave={(event) => onPreviewLeave?.(entry, event.currentTarget)}
      onFocus={(event) => onPreviewFocus?.(entry, event.currentTarget)}
      onBlur={(event) => onPreviewBlur?.(entry, event.currentTarget)}
      style={{ '--jv2-marker-scale': markerScale } as CSSProperties}
    >
      {!locked && !reducedMotion && !(interactionEnabled && (hovered || focused)) && (
        <span className="journey-v2-map__marker-pulses" aria-hidden="true">
          <motion.span
            animate={{ scale: [0.72, 1.38, 1.38], opacity: [0, 0.56, 0] }}
            transition={{ duration: 1.05, repeat: Infinity, repeatDelay: 1.75, delay: pulseDelay, times: [0, 0.18, 1] }}
          />
          <motion.span
            animate={{ scale: [0.7, 1.62, 1.62], opacity: [0, 0.34, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.8, delay: pulseDelay + 0.18, times: [0, 0.2, 1] }}
          />
        </span>
      )}
      <span className="journey-v2-map__marker-brackets" aria-hidden="true" />
      <span className="journey-v2-map__marker-core" aria-hidden="true" />
      <span className="journey-v2-map__marker-code" aria-hidden="true">{entry.signalCode}</span>
    </button>
  )
}
