import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react'
import { useCallback, useEffect, useRef } from 'react'

export default function useJourneyMarkerPreview(activeEntryId: string | null, onClose: () => void) {
  const closeTimerRef = useRef<number | null>(null)
  const referenceEntryRef = useRef<string | null>(null)
  const floating = useFloating({
    open: activeEntryId !== null,
    placement: 'right-start',
    strategy: 'fixed',
    whileElementsMounted: autoUpdate,
    middleware: [offset(12), flip({ padding: 12 }), shift({ padding: 12 })],
  })

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = null
  }, [])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      const reference = floating.refs.reference.current
      const panel = floating.refs.floating.current
      const activeElement = document.activeElement
      const referenceActive = reference instanceof HTMLElement
        && (reference.matches(':hover, :focus') || reference.contains(activeElement))
      const panelActive = panel
        && (panel.matches(':hover, :focus-within') || panel.contains(activeElement))

      if (!referenceActive && !panelActive) onClose()
    }, 100)
  }, [cancelClose, floating.refs, onClose])

  const setReference = useCallback((entryId: string, node: HTMLElement | null) => {
    cancelClose()
    if (!node || !node.isConnected) return
    referenceEntryRef.current = entryId
    floating.refs.setReference(node)
  }, [cancelClose, floating.refs])

  useEffect(() => {
    if (activeEntryId !== null) return
    referenceEntryRef.current = null
    floating.refs.setReference(null)
  }, [activeEntryId, floating.refs])

  useEffect(() => () => cancelClose(), [cancelClose])

  return {
    floatingStyles: floating.floatingStyles,
    setFloating: floating.refs.setFloating,
    setReference,
    scheduleClose,
    cancelClose,
    referenceEntryId: referenceEntryRef.current,
  }
}
