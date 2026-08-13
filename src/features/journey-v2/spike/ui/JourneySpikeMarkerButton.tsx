import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  safePolygon,
  shift,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
} from '@floating-ui/react'
import { motion } from 'motion/react'
import { useCallback } from 'react'
import type { JourneySpikeEntry, JourneySpikeEntryId } from '../data/journeySpikeEntries'
import JourneySpikeMarkerPreview from './JourneySpikeMarkerPreview'

type JourneySpikeMarkerButtonProps = {
  entry: JourneySpikeEntry
  previewId: JourneySpikeEntryId | null
  selected: boolean
  reducedMotion: boolean
  mobile: boolean
  markerRefs: React.MutableRefObject<Map<JourneySpikeEntryId, HTMLButtonElement>>
  onPreview: (id: JourneySpikeEntryId | null) => void
  onHover: (id: JourneySpikeEntryId | null) => void
  onFocus: (id: JourneySpikeEntryId | null) => void
  onSelect: (id: JourneySpikeEntryId) => void
  onOpen: (id: JourneySpikeEntryId) => void
}

export default function JourneySpikeMarkerButton({
  entry,
  previewId,
  selected,
  reducedMotion,
  mobile,
  markerRefs,
  onPreview,
  onHover,
  onFocus,
  onSelect,
  onOpen,
}: JourneySpikeMarkerButtonProps) {
  const open = !mobile && previewId === entry.id
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange(nextOpen, _event, reason) {
      if (nextOpen) {
        onPreview(entry.id)
        if (reason === 'hover') onHover(entry.id)
      } else if (previewId === entry.id) {
        onPreview(null)
        if (reason === 'hover' || reason === 'safe-polygon') onHover(null)
      }
    },
    placement: entry.previewPlacement,
    middleware: [offset(12), flip({ padding: 12 }), shift({ padding: 12 })],
    whileElementsMounted: autoUpdate,
  })
  const hover = useHover(context, {
    enabled: !mobile,
    mouseOnly: true,
    delay: { open: 40, close: 60 },
    handleClose: safePolygon({ buffer: 2 }),
  })
  const focus = useFocus(context, { enabled: !mobile })
  const dismiss = useDismiss(context, { enabled: !mobile })
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, dismiss])

  const setMarkerRef = useCallback((node: HTMLButtonElement | null) => {
    refs.setReference(node)
    if (node) markerRefs.current.set(entry.id, node)
    else markerRefs.current.delete(entry.id)
  }, [entry.id, markerRefs, refs])

  const handleActivation = () => {
    onSelect(entry.id)
    if (mobile) onPreview(entry.id)
  }

  return (
    <>
      <button
        {...getReferenceProps({
          onClick: handleActivation,
          onFocus: () => {
            onFocus(entry.id)
            if (!mobile) onPreview(entry.id)
          },
          onBlur: (event: React.FocusEvent<HTMLButtonElement>) => {
            if (!refs.floating.current?.contains(event.relatedTarget as Node | null)) onFocus(null)
          },
        })}
        ref={setMarkerRef}
        type="button"
        className={`jv2-marker${selected ? ' is-selected' : ''}`}
        aria-label={`${entry.title}, ${entry.category}, ${entry.period}`}
        aria-pressed={selected}
        data-marker-id={entry.id}
      >
        <motion.span
          className="jv2-marker__pulse"
          aria-hidden="true"
          animate={reducedMotion || selected
            ? { opacity: 0.72 }
            : { opacity: [0.72, 0.18, 0.65, 0.2, 0.72, 0.72], scale: [1, 1.42, 1, 1.24, 1, 1] }}
          transition={reducedMotion || selected
            ? { duration: 0 }
            : { duration: 2.8, delay: entry.markerPhase, repeat: Infinity, ease: 'easeInOut', times: [0, 0.08, 0.16, 0.24, 0.32, 1] }}
        />
        <span className="jv2-marker__core" aria-hidden="true">{entry.code}</span>
      </button>

      {open && (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            className="jv2-floating"
            {...getFloatingProps()}
          >
            <JourneySpikeMarkerPreview entry={entry} onOpen={() => onOpen(entry.id)} />
          </div>
        </FloatingPortal>
      )}
    </>
  )
}
