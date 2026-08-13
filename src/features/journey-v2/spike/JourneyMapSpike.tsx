import { useCallback, useEffect, useRef, useState } from 'react'
import { canUseWebGL } from './data/journeySpikeConfig'
import { getJourneySpikeEntry, journeySpikeEntries, type JourneySpikeEntryId } from './data/journeySpikeEntries'
import JourneySpikeReview from './dev/JourneySpikeReview'
import JourneySpikeFallbackMap from './fallback/JourneySpikeFallbackMap'
import JourneySpikeCanvas from './scene/JourneySpikeCanvas'
import type { JourneySpikeSceneStats } from './scene/FictionalMapPrototype'
import useJourneySpikeState from './state/useJourneySpikeState'
import JourneySpikeEntryModal from './ui/JourneySpikeEntryModal'
import JourneySpikeHUD from './ui/JourneySpikeHUD'
import JourneySpikeMobilePreview from './ui/JourneySpikeMobilePreview'
import './journeyMapSpike.css'

function useMobileMap() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches)
  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)')
    const update = () => setMobile(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return mobile
}

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

export default function JourneyMapSpike() {
  const reducedMotion = useReducedMotionPreference()
  const mobile = useMobileMap()
  const [webglCapable] = useState(canUseWebGL)
  const markerRefs = useRef(new Map<JourneySpikeEntryId, HTMLButtonElement>())
  const { state, actions } = useJourneySpikeState()
  const [webglReady, setWebglReady] = useState(false)
  const [cameraSignature, setCameraSignature] = useState('12.00,16.00,18.00@42.00')
  const [stats, setStats] = useState<JourneySpikeSceneStats | null>(null)

  const fallbackActive = state.renderPreference === 'fallback'
    || state.webglFailed
    || !webglCapable
  const renderLabel = fallbackActive ? 'STATIC FALLBACK' : 'WEBGL'
  const previewEntry = getJourneySpikeEntry(state.previewId)
  const selectedEntry = getJourneySpikeEntry(state.selectedId)

  const handleFailure = useCallback(() => {
    setWebglReady(false)
    actions.failWebGL()
  }, [actions])

  const handleReady = useCallback(() => setWebglReady(true), [])

  const handleModalChange = useCallback((open: boolean) => {
    if (!open) actions.close()
  }, [actions])

  const restoreMarkerFocus = useCallback(() => {
    if (!state.selectedId) return
    requestAnimationFrame(() => markerRefs.current.get(state.selectedId!)?.focus({ preventScroll: true }))
  }, [state.selectedId])

  useEffect(() => {
    return () => markerRefs.current.clear()
  }, [])

  const sharedMapProps = {
    entries: journeySpikeEntries,
    previewId: state.previewId,
    selectedId: state.selectedId,
    reducedMotion,
    mobile,
    resetToken: state.resetToken,
    markerRefs,
    onPreview: actions.setPreview,
    onHover: actions.setHovered,
    onFocus: actions.setFocused,
    onSelect: actions.select,
    onOpen: actions.open,
  }

  return (
    <main className="jv2-spike" data-render-mode={fallbackActive ? 'fallback' : 'webgl'}>
      <div className="jv2-map-shell" aria-label="Fictional Journey V2 map prototype">
        {fallbackActive ? (
          <JourneySpikeFallbackMap {...sharedMapProps} />
        ) : (
          <JourneySpikeCanvas
            {...sharedMapProps}
            onReady={handleReady}
            onFailure={handleFailure}
            onCameraSettled={setCameraSignature}
            onStats={setStats}
          />
        )}
      </div>

      <JourneySpikeHUD
        entries={journeySpikeEntries}
        selectedId={state.selectedId}
        renderLabel={renderLabel}
        webglReady={webglReady}
        stats={stats}
        onReset={actions.resetView}
        onSelect={actions.select}
        onOpen={actions.open}
      />

      {mobile && !state.modalOpen && (
        <JourneySpikeMobilePreview
          entry={previewEntry}
          onOpen={() => previewEntry && actions.open(previewEntry.id)}
          onDismiss={() => actions.setPreview(null)}
        />
      )}

      <JourneySpikeEntryModal
        entry={selectedEntry}
        open={state.modalOpen}
        activeMediaIndex={state.activeMediaIndex}
        reducedMotion={reducedMotion}
        onOpenChange={handleModalChange}
        onActiveMediaIndexChange={actions.setMedia}
        onExitComplete={restoreMarkerFocus}
      />

      <JourneySpikeReview
        entries={journeySpikeEntries}
        renderPreference={state.renderPreference}
        renderLabel={renderLabel}
        webglCapable={webglCapable}
        reducedMotion={reducedMotion}
        hoveredId={state.hoveredId}
        focusedId={state.focusedId}
        selectedId={state.selectedId}
        activeMediaIndex={state.activeMediaIndex}
        modalOpen={state.modalOpen}
        cameraSignature={cameraSignature}
        onMode={actions.setRenderPreference}
        onReset={actions.resetView}
        onOpen={actions.open}
        onClose={actions.close}
        onSimulateFailure={handleFailure}
      />
      <div className="jv2-sr-status" aria-live="polite">
        {state.selectedId ? `${getJourneySpikeEntry(state.selectedId)?.title} selected` : 'No map record selected'}
      </div>
    </main>
  )
}
