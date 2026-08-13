import { useCallback, useEffect, useRef, useState } from 'react'
import type {
  JourneyAnchorRect,
  JourneyAnchorTarget,
  JourneyMotionActiveState,
  JourneyMotionPhase,
  JourneyMotionState,
  JourneyMotionType,
  JourneyTransitionRequest,
} from '../types/journeyMotion'

type PhaseStep = { at: number; phase: JourneyMotionPhase; commit?: boolean; finish?: boolean }

const normalTimelines: Record<JourneyMotionType, PhaseStep[]> = {
  'menu-to-journey': [
    { at: 35, phase: 'ticket-punch' }, { at: 170, phase: 'route-trace' },
    { at: 550, phase: 'cover' }, { at: 735, phase: 'commit', commit: true },
    { at: 770, phase: 'reveal' }, { at: 1110, phase: 'reveal', finish: true },
  ],
  'journey-to-menu': [
    { at: 35, phase: 'route-retrace' }, { at: 330, phase: 'ticket-form' },
    { at: 520, phase: 'cover' }, { at: 690, phase: 'commit', commit: true },
    { at: 735, phase: 'dock' }, { at: 1040, phase: 'dock', finish: true },
  ],
  'world-to-region': [
    { at: 30, phase: 'gate-impact' }, { at: 190, phase: 'cover' },
    { at: 410, phase: 'commit', commit: true }, { at: 445, phase: 'region-reveal' },
    { at: 730, phase: 'region-reveal', finish: true },
  ],
  'region-to-world': [
    { at: 30, phase: 'fold' }, { at: 235, phase: 'cover' },
    { at: 420, phase: 'commit', commit: true }, { at: 455, phase: 'world-reveal' },
    { at: 735, phase: 'world-reveal', finish: true },
  ],
  'region-to-station': [
    { at: 30, phase: 'route-highlight' }, { at: 175, phase: 'arrival-impact' },
    { at: 350, phase: 'cover' }, { at: 525, phase: 'commit', commit: true },
    { at: 560, phase: 'station-reveal' }, { at: 850, phase: 'station-reveal', finish: true },
  ],
  'station-to-region': [
    { at: 30, phase: 'station-retract' }, { at: 220, phase: 'cover' },
    { at: 405, phase: 'commit', commit: true }, { at: 440, phase: 'region-reveal' },
    { at: 720, phase: 'region-reveal', finish: true },
  ],
  'station-transfer': [
    { at: 20, phase: 'retract' }, { at: 145, phase: 'transfer' },
    { at: 285, phase: 'commit', commit: true }, { at: 315, phase: 'settle' },
    { at: 575, phase: 'settle', finish: true },
  ],
  'station-to-district': [
    { at: 30, phase: 'anchor-lift' }, { at: 260, phase: 'cover' },
    { at: 470, phase: 'commit', commit: true }, { at: 510, phase: 'district-reveal' },
    { at: 820, phase: 'district-reveal', finish: true },
  ],
  'district-to-station': [
    { at: 30, phase: 'pullback' }, { at: 260, phase: 'cover' },
    { at: 465, phase: 'commit', commit: true }, { at: 505, phase: 'station-restore' },
    { at: 810, phase: 'station-restore', finish: true },
  ],
  'district-to-region': [
    { at: 30, phase: 'district-collapse' }, { at: 210, phase: 'route-return' },
    { at: 390, phase: 'cover' }, { at: 550, phase: 'commit', commit: true },
    { at: 590, phase: 'region-restore' }, { at: 850, phase: 'region-restore', finish: true },
  ],
}

const reducedTimeline: PhaseStep[] = [
  { at: 15, phase: 'cover' },
  { at: 60, phase: 'commit', commit: true },
  { at: 85, phase: 'reveal' },
  { at: 135, phase: 'reveal', finish: true },
]

function resolveTarget(target: JourneyAnchorTarget | (() => JourneyAnchorTarget)): HTMLElement | null {
  const resolved = typeof target === 'function' ? target() : target
  if (typeof resolved === 'string') {
    const candidates = [...document.querySelectorAll<HTMLElement>(resolved)]
    return candidates.find(element => {
      const rect = element.getBoundingClientRect()
      const style = window.getComputedStyle(element)
      return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none'
    }) ?? null
  }
  return resolved instanceof HTMLElement ? resolved : null
}

export function measureJourneyAnchor(target?: JourneyAnchorTarget | (() => JourneyAnchorTarget)): JourneyAnchorRect {
  const element = target ? resolveTarget(target) : null
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  const fallbackSize = Math.max(52, Math.min(viewportWidth, viewportHeight) * 0.12)
  const rect = element?.getBoundingClientRect() ?? new DOMRect(
    (viewportWidth - fallbackSize) / 2,
    (viewportHeight - fallbackSize) / 2,
    fallbackSize,
    fallbackSize,
  )
  const width = Math.max(1, Math.min(rect.width, viewportWidth))
  const height = Math.max(1, Math.min(rect.height, viewportHeight))
  const left = Math.max(0, Math.min(rect.left, viewportWidth - width))
  const top = Math.max(0, Math.min(rect.top, viewportHeight - height))
  return {
    left, top, width, height, right: left + width, bottom: top + height,
    centerX: left + width / 2, centerY: top + height / 2,
    viewportWidth, viewportHeight,
  }
}

type BodyLockSnapshot = {
  overflow: string
  paddingRight: string
  cursor: string
  lockAttribute: string | null
}

type InteractionLockSnapshot = {
  root: HTMLElement
  inert: boolean
  ariaBusy: string | null
}

export type JourneyTransitionCoordinator = ReturnType<typeof useJourneyTransitionCoordinator>

export function useJourneyTransitionCoordinator(reducedMotion: boolean) {
  const [state, setState] = useState<JourneyMotionState>({ type: 'idle' })
  const lockedRef = useRef(false)
  const committedRef = useRef(false)
  const timersRef = useRef<number[]>([])
  const framesRef = useRef<number[]>([])
  const requestRef = useRef<JourneyTransitionRequest | null>(null)
  const bodySnapshotRef = useRef<BodyLockSnapshot | null>(null)
  const interactionSnapshotRef = useRef<InteractionLockSnapshot | null>(null)
  const resizeHandlerRef = useRef<(() => void) | null>(null)
  const reducedMotionRef = useRef(reducedMotion)

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach(timer => window.clearTimeout(timer))
    framesRef.current.forEach(frame => window.cancelAnimationFrame(frame))
    timersRef.current = []
    framesRef.current = []
    if (resizeHandlerRef.current) window.removeEventListener('resize', resizeHandlerRef.current)
    resizeHandlerRef.current = null
  }, [])

  const restoreBody = useCallback(() => {
    const snapshot = bodySnapshotRef.current
    if (!snapshot) return
    document.body.style.overflow = snapshot.overflow
    document.body.style.paddingRight = snapshot.paddingRight
    document.body.style.cursor = snapshot.cursor
    if (snapshot.lockAttribute === null) delete document.body.dataset.journeyMotionLock
    else document.body.dataset.journeyMotionLock = snapshot.lockAttribute
    bodySnapshotRef.current = null
  }, [])

  const restoreInteraction = useCallback(() => {
    const snapshot = interactionSnapshotRef.current
    if (!snapshot) return
    snapshot.root.inert = snapshot.inert
    if (snapshot.ariaBusy === null) snapshot.root.removeAttribute('aria-busy')
    else snapshot.root.setAttribute('aria-busy', snapshot.ariaBusy)
    interactionSnapshotRef.current = null
  }, [])

  const cancel = useCallback(() => {
    clearScheduled()
    restoreBody()
    restoreInteraction()
    lockedRef.current = false
    committedRef.current = false
    requestRef.current = null
    setState({ type: 'idle' })
  }, [clearScheduled, restoreBody, restoreInteraction])

  useEffect(() => cancel, [cancel])

  const finish = useCallback(() => {
    const request = requestRef.current
    clearScheduled()
    restoreBody()
    restoreInteraction()
    lockedRef.current = false
    committedRef.current = false
    requestRef.current = null
    setState({ type: 'idle' })
    const frame = window.requestAnimationFrame(() => {
      request?.resolveFocus?.()?.focus({ preventScroll: true })
      request?.onComplete?.()
    })
    framesRef.current.push(frame)
  }, [clearScheduled, restoreBody, restoreInteraction])

  const start = useCallback((request: JourneyTransitionRequest): boolean => {
    if (lockedRef.current) return false
    clearScheduled()
    lockedRef.current = true
    committedRef.current = false
    requestRef.current = request
    const sourceRect = measureJourneyAnchor(request.sourceAnchor)
    const initial: JourneyMotionActiveState = {
      type: request.type,
      phase: 'measure',
      sourceRect,
      destinationRect: null,
      direction: request.direction,
      eraId: request.eraId,
      stationId: request.stationId,
      toStationId: request.toStationId,
      fromStationId: request.fromStationId,
      artifactId: request.artifactId,
      label: request.label,
      routeCode: request.routeCode,
      accent: request.accent ?? 'green',
      reducedMotion,
      committed: false,
    }
    setState(initial)

    const root = document.getElementById('root')
    if (root) {
      interactionSnapshotRef.current = {
        root,
        inert: root.inert,
        ariaBusy: root.getAttribute('aria-busy'),
      }
      root.inert = true
      root.setAttribute('aria-busy', 'true')
    }

    if (request.type !== 'station-transfer') {
      const scrollbarGap = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
      bodySnapshotRef.current = {
        overflow: document.body.style.overflow,
        paddingRight: document.body.style.paddingRight,
        cursor: document.body.style.cursor,
        lockAttribute: document.body.dataset.journeyMotionLock ?? null,
      }
      document.body.style.overflow = 'hidden'
      if (scrollbarGap > 0) document.body.style.paddingRight = `${scrollbarGap}px`
      document.body.style.cursor = 'wait'
      document.body.dataset.journeyMotionLock = 'true'
    }

    const commit = () => {
      if (committedRef.current) return
      committedRef.current = true
      request.commit()
      setState(previous => previous.type === 'idle' ? previous : { ...previous, committed: true })
      const first = window.requestAnimationFrame(() => {
        const second = window.requestAnimationFrame(() => {
          const destinationRect = request.destinationAnchor
            ? measureJourneyAnchor(request.destinationAnchor)
            : null
          request.restoreScroll?.()
          setState(previous => previous.type === 'idle' ? previous : { ...previous, destinationRect })
        })
        framesRef.current.push(second)
      })
      framesRef.current.push(first)
    }

    const timeline = reducedMotion ? reducedTimeline : normalTimelines[request.type]
    timeline.forEach(step => {
      timersRef.current.push(window.setTimeout(() => {
        setState(previous => previous.type === 'idle' ? previous : { ...previous, phase: step.phase })
        if (step.commit) commit()
        if (step.finish) finish()
      }, step.at))
    })

    const resizeHandler = () => {
      if (!committedRef.current) cancel()
    }
    resizeHandlerRef.current = resizeHandler
    window.addEventListener('resize', resizeHandler, { passive: true })
    return true
  }, [cancel, clearScheduled, finish, reducedMotion])

  useEffect(() => {
    if (reducedMotionRef.current === reducedMotion) return
    reducedMotionRef.current = reducedMotion
    if (lockedRef.current) cancel()
  }, [cancel, reducedMotion])

  return {
    state,
    start,
    cancel,
    isLocked: state.type !== 'idle',
    overlayMounted: state.type !== 'idle',
    bodyLocked: state.type !== 'idle' && state.type !== 'station-transfer',
  }
}
