import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { canUseJourneyMapWebGL, getJourneyMapCameraPreset } from './data/journeyMapConfig'
import { getJourneyMapEntry, journeyMapEntries } from './data/journeyMapEntries'
import JourneyMapFallback from './fallback/JourneyMapFallback'
import useJourneyMarkerPreview from './hooks/useJourneyMarkerPreview'
import JourneyMapCanvas from './scene/JourneyMapCanvas'
import useJourneyMapFoundationState from './state/useJourneyMapFoundationState'
import JourneyEntryModal from './ui/JourneyEntryModal'
import JourneyMapHUD from './ui/JourneyMapHUD'
import JourneyMapMarkerIndex from './ui/JourneyMapMarkerIndex'
import JourneyMarkerPreview from './ui/JourneyMarkerPreview'
import JourneyMobileMarkerPreview from './ui/JourneyMobileMarkerPreview'
import type { JourneyMapCameraFocusRequest, JourneyMapEntry, JourneyMapTriggerType, JourneyMapScenePhase } from './types/journeyMap'
import './journeyMap.css'

const JourneyMapFoundationReview = import.meta.env.DEV
  ? lazy(() => import('./dev/JourneyMapFoundationReview'))
  : null

const JourneyMapInteractionReview = import.meta.env.DEV
  ? lazy(() => import('./dev/JourneyMapInteractionReview'))
  : null

function useMediaPreference(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

function useViewportWidth() {
  const [width, setWidth] = useState(() => typeof window === 'undefined' ? 1440 : window.innerWidth)
  useEffect(() => {
    const update = () => setWidth(window.innerWidth)
    window.addEventListener('resize', update, { passive: true })
    return () => window.removeEventListener('resize', update)
  }, [])
  return width
}

type JourneyMapExperienceProps = {
  interactionEnabled?: boolean
  motionEnabled?: boolean
  reviewEnabled?: boolean
  scenePhase?: JourneyMapScenePhase
  transitionLocked?: boolean
  onBack?: () => void
  onRegisterPrepareExit?: (handler: (() => void) | null) => void
}

export default function JourneyMapExperience({
  interactionEnabled = false,
  motionEnabled = false,
  reviewEnabled = import.meta.env.DEV,
  scenePhase = 'active',
  transitionLocked = false,
  onBack,
  onRegisterPrepareExit,
}: JourneyMapExperienceProps) {
  const reducedMotion = useMediaPreference('(prefers-reduced-motion: reduce)')
  const mobile = useMediaPreference('(max-width: 700px)')
  const viewportWidth = useViewportWidth()
  const preset = useMemo(() => getJourneyMapCameraPreset(viewportWidth, false), [viewportWidth])
  const [webglCapable] = useState(canUseJourneyMapWebGL)
  const [webglReady, setWebglReady] = useState(false)
  const [cameraSignature, setCameraSignature] = useState('13.00,17.00,18.00@47.00')
  const markerRefs = useRef(new Map<string, HTMLButtonElement>())
  const indexRefs = useRef(new Map<string, HTMLButtonElement>())
  const lastTriggerRef = useRef<HTMLElement | null>(null)
  const suppressNextPreviewFocusRef = useRef(false)
  const pendingOpenTimerRef = useRef<number | null>(null)
  const impactTimerRef = useRef<number | null>(null)
  const deferredFocusRafRef = useRef<number | null>(null)
  const pendingRecordRef = useRef<{
    token: number
    entry: JourneyMapEntry
    trigger: HTMLElement
    triggerType: JourneyMapTriggerType
  } | null>(null)
  const focusTokenRef = useRef(0)
  const cameraFocusCancelRef = useRef<() => void>(() => {})
  const exitPreparingRef = useRef(false)
  const [focusRequest, setFocusRequest] = useState<JourneyMapCameraFocusRequest | null>(null)
  const [impactEntryId, setImpactEntryId] = useState<string | null>(null)
  const { state, actions } = useJourneyMapFoundationState()

  const fallbackActive = state.renderMode === 'fallback' || state.webglFailed || !webglCapable
  const actualRenderMode = fallbackActive ? 'fallback' : 'webgl'
  const renderLabel = fallbackActive ? 'STATIC FALLBACK' : webglReady ? 'WEBGL READY' : 'WEBGL STARTING'
  const filteredEntries = useMemo(
    () => journeyMapEntries.filter((entry) => state.activeCategory === 'all' || entry.category === state.activeCategory),
    [state.activeCategory],
  )
  const selectedEntry = getJourneyMapEntry(state.selectedEntryId)
  const desktopPreviewId = interactionEnabled && !mobile && !state.modalOpen
    ? state.focusedEntryId ?? state.hoveredEntryId
    : null
  const desktopPreviewEntry = getJourneyMapEntry(desktopPreviewId)
  const floatingPreview = useJourneyMarkerPreview(desktopPreviewId, () => actions.clearPreviews())

  const clearPendingModalOpen = useCallback(() => {
    if (pendingOpenTimerRef.current !== null) {
      window.clearTimeout(pendingOpenTimerRef.current)
      pendingOpenTimerRef.current = null
    }
  }, [])

  const clearImpact = useCallback(() => {
    if (impactTimerRef.current !== null) {
      window.clearTimeout(impactTimerRef.current)
      impactTimerRef.current = null
    }
    setImpactEntryId(null)
  }, [])

  const runSignalPress = useCallback((entry: JourneyMapEntry) => {
    clearImpact()
    if (entry.status === 'locked') return
    setImpactEntryId(entry.id)
    impactTimerRef.current = window.setTimeout(() => {
      impactTimerRef.current = null
      setImpactEntryId(null)
    }, reducedMotion ? 70 : 170)
  }, [clearImpact, reducedMotion])

  const cancelCameraFocus = useCallback(() => {
    cameraFocusCancelRef.current()
    setFocusRequest(null)
    pendingRecordRef.current = null
  }, [])

  const cancelTransientWork = useCallback(() => {
    clearPendingModalOpen()
    clearImpact()
    cancelCameraFocus()
    floatingPreview.cancelClose()
  }, [cancelCameraFocus, clearImpact, clearPendingModalOpen, floatingPreview])

  const sceneCanInteract = interactionEnabled && !transitionLocked

  useEffect(() => {
    if (!onRegisterPrepareExit) return undefined

    const prepareExit = () => {
      exitPreparingRef.current = true

      cancelTransientWork()

      actions.closeModal()
      actions.showMobilePreview(null)
      actions.clearPreviews()

      lastTriggerRef.current = null
    }

    onRegisterPrepareExit(prepareExit)

    return () => onRegisterPrepareExit(null)
  }, [
    actions,
    cancelTransientWork,
    onRegisterPrepareExit,
  ])

  useEffect(() => {
    if (
      !transitionLocked
      && (!motionEnabled || scenePhase === 'active')
    ) {
      exitPreparingRef.current = false
    }
  }, [
    motionEnabled,
    scenePhase,
    transitionLocked,
  ])

  useEffect(() => {
    return () => {
      clearPendingModalOpen()
      clearImpact()

      cameraFocusCancelRef.current()
      cameraFocusCancelRef.current = () => {}

      markerRefs.current.clear()
      indexRefs.current.clear()

      lastTriggerRef.current = null
      exitPreparingRef.current = false
      if (deferredFocusRafRef.current !== null) {
        window.cancelAnimationFrame(deferredFocusRafRef.current)
        deferredFocusRafRef.current = null
      }
    }
  }, [clearImpact, clearPendingModalOpen])

  useEffect(() => {
    cancelTransientWork()
    actions.clearPreviews()
  }, [mobile])

  useEffect(() => {
    cancelTransientWork()
  }, [preset.id, reducedMotion])

  const mobilePreviewEntry = interactionEnabled && mobile && !state.modalOpen
    ? getJourneyMapEntry(state.mobilePreviewEntryId)
    : null

  const createCameraFocusRequest = useCallback((entry: JourneyMapEntry, mobileTarget: boolean) => {
    focusTokenRef.current += 1
    const token = focusTokenRef.current
    return { token, entryId: entry.id, position: entry.mapPosition, mobile: mobileTarget }
  }, [])

  const openRecord = useCallback((entry: JourneyMapEntry, trigger: HTMLElement, triggerType: JourneyMapTriggerType) => {
    if (transitionLocked || entry.status === 'locked') return
    const opensFromPreview = triggerType === 'floating-preview' || triggerType === 'mobile-preview'
    if (!opensFromPreview || !lastTriggerRef.current?.isConnected) lastTriggerRef.current = trigger
    floatingPreview.cancelClose()
    actions.clearPreviews()
    actions.openModal(entry.id, triggerType)
  }, [actions, floatingPreview, transitionLocked])

  const scheduleOpenRecord = useCallback((entry: JourneyMapEntry, trigger: HTMLElement, triggerType: JourneyMapTriggerType, delayOverride?: number) => {
    clearPendingModalOpen()
    const delay = reducedMotion ? 0 : delayOverride ?? 40
    pendingOpenTimerRef.current = window.setTimeout(() => {
      openRecord(entry, trigger, triggerType)
      pendingOpenTimerRef.current = null
    }, delay)
  }, [clearPendingModalOpen, openRecord, reducedMotion])

  const beginExplicitActivation = useCallback((
    entry: JourneyMapEntry,
    trigger: HTMLElement,
    triggerType: JourneyMapTriggerType,
    mobileTarget: boolean,
  ) => {
    if (entry.status === 'locked') {
      actions.select(entry.id, true, true)
      return
    }

    cancelTransientWork()
    runSignalPress(entry)
    actions.select(entry.id)

    if (actualRenderMode === 'fallback') {
      if (mobileTarget) {
        lastTriggerRef.current = trigger
        actions.showMobilePreview(entry.id)
      } else {
        scheduleOpenRecord(entry, trigger, triggerType, 180)
      }
      return
    }

    const request = createCameraFocusRequest(entry, mobileTarget)
    pendingRecordRef.current = mobileTarget
      ? null
      : { token: request.token, entry, trigger, triggerType }
    setFocusRequest(request)

    if (mobileTarget) {
      lastTriggerRef.current = trigger
      actions.showMobilePreview(entry.id)
    }
  }, [
    actions,
    actualRenderMode,
    cancelTransientWork,
    createCameraFocusRequest,
    runSignalPress,
    scheduleOpenRecord,
  ])

  const handleMapActivate = useCallback((entry: JourneyMapEntry, trigger: HTMLButtonElement) => {
    if (!sceneCanInteract) return
    if (!interactionEnabled) {
      actions.select(entry.id, entry.status === 'locked')
      return
    }
    beginExplicitActivation(entry, trigger, 'map-marker', mobile)
  }, [actions, beginExplicitActivation, interactionEnabled, mobile, sceneCanInteract])

  const handleIndexActivate = useCallback((entry: JourneyMapEntry, trigger: HTMLButtonElement) => {
    if (!sceneCanInteract) return
    if (!interactionEnabled) {
      actions.select(entry.id, entry.status === 'locked')
      return
    }
    beginExplicitActivation(entry, trigger, 'marker-index', mobile)
  }, [actions, beginExplicitActivation, interactionEnabled, mobile, sceneCanInteract])

  const handleFocusSettled = useCallback((token: number) => {
    const pending = pendingRecordRef.current
    if (!pending || pending.token !== token) return
    pendingRecordRef.current = null
    scheduleOpenRecord(pending.entry, pending.trigger, pending.triggerType)
  }, [scheduleOpenRecord])

  const handleFailure = useCallback(() => {
    cancelTransientWork()
    setWebglReady(false)
    actions.failWebGL()
  }, [actions, cancelTransientWork])

  const handleRootKeyDown = useCallback((event: KeyboardEvent<HTMLElement>) => {
    if (transitionLocked || event.key !== 'Escape' || state.modalOpen) return
    if (state.mobilePreviewEntryId) {
      event.preventDefault()
      event.stopPropagation()
      actions.showMobilePreview(null)
      return
    }
    if (desktopPreviewId) {
      event.preventDefault()
      event.stopPropagation()
      floatingPreview.cancelClose()
      actions.clearPreviews()
    }
  }, [actions, desktopPreviewId, floatingPreview, state.mobilePreviewEntryId, state.modalOpen, transitionLocked])
  
  const handlePreviewEnter = useCallback((entry: JourneyMapEntry, trigger: HTMLButtonElement) => {
    if (!sceneCanInteract || mobile || state.modalOpen) return
    lastTriggerRef.current = trigger
    floatingPreview.setReference(entry.id, trigger)
    actions.hover(entry.id)
  }, [actions, floatingPreview, mobile, sceneCanInteract, state.modalOpen])

  const handlePreviewLeave = useCallback(() => {
    if (interactionEnabled && !mobile) floatingPreview.scheduleClose()
  }, [floatingPreview, interactionEnabled, mobile])

  const handlePreviewFocus = useCallback((entry: JourneyMapEntry, trigger: HTMLButtonElement) => {
    if (!sceneCanInteract || mobile || state.modalOpen) return
    if (suppressNextPreviewFocusRef.current) {
      suppressNextPreviewFocusRef.current = false
      return
    }
    lastTriggerRef.current = trigger
    floatingPreview.setReference(entry.id, trigger)
    actions.focus(entry.id)
  }, [actions, floatingPreview, mobile, sceneCanInteract, state.modalOpen])

  const handlePreviewBlur = useCallback((_entry: JourneyMapEntry, _trigger: HTMLButtonElement) => {
    if (interactionEnabled && !mobile) floatingPreview.scheduleClose()
  }, [floatingPreview, interactionEnabled, mobile])

  const handleModalChange = useCallback((open: boolean) => {
    if (!open) actions.closeModal()
  }, [actions])

  const handleCloseAutoFocus = useCallback((event: Event) => {
    event.preventDefault()

    if (exitPreparingRef.current || transitionLocked) {
      lastTriggerRef.current = null
      return
    }

    const selectedId = state.selectedEntryId
    const original = lastTriggerRef.current
    const fallback = selectedId
      ? markerRefs.current.get(selectedId) ?? indexRefs.current.get(selectedId) ?? null
      : null
    const target = original?.isConnected ? original : fallback
    lastTriggerRef.current = null
    if (!target) return
    suppressNextPreviewFocusRef.current = true
    if (deferredFocusRafRef.current !== null) {
      window.cancelAnimationFrame(deferredFocusRafRef.current)
    }
    deferredFocusRafRef.current = requestAnimationFrame(() => {
      deferredFocusRafRef.current = null
      if (target.isConnected) target.focus({ preventScroll: true })
    })
  }, [state.selectedEntryId, transitionLocked])


  const handleResetView = useCallback(() => {
    if (transitionLocked) return
    cancelTransientWork()
    actions.resetView()
  }, [actions, cancelTransientWork, transitionLocked])

  const handleCategoryChange = useCallback((category: Parameters<typeof actions.setCategory>[0]) => {
    if (transitionLocked) return
    cancelTransientWork()
    actions.clearPreviews()
    actions.setCategory(category)
  }, [actions, cancelTransientWork, transitionLocked])

  const interactionHandlers = {
    onPreviewEnter: handlePreviewEnter,
    onPreviewLeave: handlePreviewLeave,
    onPreviewFocus: handlePreviewFocus,
    onPreviewBlur: handlePreviewBlur,
  }

  const mapProps = {
    entries: filteredEntries,
    selectedEntryId: state.selectedEntryId,
    hoveredEntryId: state.hoveredEntryId,
    focusedEntryId: state.focusedEntryId,
    modalOpen: state.modalOpen,
    impactEntryId,
    transitionKey: state.activeCategory,
    interactionEnabled,
    motionEnabled,
    scenePhase,
    cameraControlsEnabled: !transitionLocked && (!motionEnabled || scenePhase === 'active'),
    reducedMotion,
    markerRefs,
    onActivate: handleMapActivate,
    ...(interactionEnabled ? interactionHandlers : {}),
  }

  return (
    <main
      className="journey-v2-map"
      data-render-mode={actualRenderMode}
      data-interaction-enabled={interactionEnabled || undefined}
      onKeyDown={handleRootKeyDown}
    >
      <JourneyMapHUD
        renderLabel={renderLabel}
        cameraPreset={preset.id.toUpperCase()}
        reviewEnabled={reviewEnabled}
        selectedEntry={selectedEntry}
        markerCount={filteredEntries.length}
        onReset={handleResetView}
        resetDisabled={transitionLocked}
        onBack={onBack ?? actions.resetView}
      />

      <section className="journey-v2-map__viewport" aria-label="Interactive fictional city map">
        {fallbackActive ? (
          <JourneyMapFallback {...mapProps} />
        ) : (
          <JourneyMapCanvas
            {...mapProps}
            preset={preset}
            reducedMotion={reducedMotion}
            resetToken={state.resetToken}
            focusRequest={focusRequest}
            cancelFocusRef={cameraFocusCancelRef}
            onReady={() => setWebglReady(true)}
            onFailure={handleFailure}
            onCameraSettled={setCameraSignature}
            onFocusSettled={handleFocusSettled}
          />
        )}
      </section>

      <JourneyMapMarkerIndex
        entries={filteredEntries}
        allEntries={journeyMapEntries}
        selectedEntryId={state.selectedEntryId}
        interactionEnabled={interactionEnabled}
        activeCategory={state.activeCategory}
        filtersDisabled={state.modalOpen || transitionLocked}
        indexRefs={indexRefs}
        onSelect={actions.select}
        onActivate={handleIndexActivate}
        onCategoryChange={handleCategoryChange}
        transitionKey={state.activeCategory}
        {...(interactionEnabled ? interactionHandlers : {})}
      />

      {interactionEnabled && (
        <>
          <JourneyMarkerPreview
            entry={desktopPreviewEntry}
            floatingStyles={floatingPreview.floatingStyles}
            floatingRef={floatingPreview.setFloating}
            reducedMotion={reducedMotion}
            onOpen={(trigger) => desktopPreviewEntry && openRecord(desktopPreviewEntry, trigger, 'floating-preview')}
            onPointerEnter={floatingPreview.cancelClose}
            onPointerLeave={floatingPreview.scheduleClose}
            onFocus={floatingPreview.cancelClose}
            onBlur={() => floatingPreview.scheduleClose()}
          />
          <JourneyMobileMarkerPreview
            entry={mobilePreviewEntry}
            reducedMotion={reducedMotion}
            onOpen={(trigger) => mobilePreviewEntry && openRecord(mobilePreviewEntry, trigger, 'mobile-preview')}
            onDismiss={() => actions.showMobilePreview(null)}
          />
          <JourneyEntryModal
            entry={selectedEntry?.status === 'locked' ? null : selectedEntry}
            open={state.modalOpen}
            activeMediaIndex={state.activeMediaIndex}
            reducedMotion={reducedMotion}
            onOpenChange={handleModalChange}
            onActiveMediaIndexChange={actions.setMedia}
            onCloseAutoFocus={handleCloseAutoFocus}
          />
          {reviewEnabled && JourneyMapInteractionReview && <Suspense fallback={null}><JourneyMapInteractionReview
            entries={journeyMapEntries}
            state={state}
            actualRenderMode={actualRenderMode}
            reducedMotion={reducedMotion}
            cameraSignature={cameraSignature}
            onMode={(mode) => {
              if (transitionLocked) return
              cancelTransientWork()
              actions.closeModal()
              actions.setRenderMode(mode)
            }}
            onReset={handleResetView}
            onCategory={handleCategoryChange}
            onSelect={(id) => {
              if (!transitionLocked) {
                cancelTransientWork()
                actions.select(id, false, true)
              }
            }}
            onOpen={(id, trigger) => {
              if (transitionLocked) return
              const entry = getJourneyMapEntry(id)
              if (entry) openRecord(entry, trigger, 'review')
            }}
            onClose={() => {
              if (!transitionLocked) actions.closeModal()
            }}
            onSimulateFailure={() => {
              if (!transitionLocked) handleFailure()
            }}
          /></Suspense>}
        </>
      )}

      {!interactionEnabled && reviewEnabled && JourneyMapFoundationReview && (
        <Suspense fallback={null}><JourneyMapFoundationReview
          entries={journeyMapEntries}
          selectedEntryId={state.selectedEntryId}
          renderMode={actualRenderMode}
          webglCapable={webglCapable}
          webglReady={webglReady}
          reducedMotion={reducedMotion}
          cameraPreset={preset.id}
          cameraSignature={cameraSignature}
          onMode={actions.setRenderMode}
          onSelect={actions.select}
          onClear={actions.clearSelection}
          onReset={actions.resetView}
          onSimulateFailure={handleFailure}
        /></Suspense>
      )}

      <p className="journey-v2-map__sr-status" aria-live="polite">
        {selectedEntry ? `${selectedEntry.title} selected` : 'No map marker selected'}
      </p>
    </main>
  )
}
