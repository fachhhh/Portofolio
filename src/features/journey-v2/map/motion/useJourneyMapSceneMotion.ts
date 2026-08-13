import { flushSync } from 'react-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import type {
  JourneyMapAnchorRect,
  JourneyMapScenePhase,
} from '../types/journeyMap'

export type JourneyMapOverlayMode =
  | 'expand'
  | 'reveal'
  | 'cover'
  | 'retract'

type JourneyMapSceneMotionOptions = {
  reducedMotion: boolean
  mapMounted: boolean
  onCommitMap: () => void
  onCommitMenu: () => void
}

const menuAnchorSelector = '[data-journey-v2-transition-anchor]'
const mapViewportSelector = '.journey-v2-map__viewport'

function findVisibleElement(selector: string) {
  return [...document.querySelectorAll<HTMLElement>(selector)].find((candidate) => {
    const rect = candidate.getBoundingClientRect()
    const style = getComputedStyle(candidate)

    return (
      rect.width > 0
      && rect.height > 0
      && style.display !== 'none'
      && style.visibility !== 'hidden'
    )
  }) ?? null
}

function rectFromElement(element: HTMLElement): JourneyMapAnchorRect {
  const rect = element.getBoundingClientRect()

  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    centerX: rect.left + rect.width / 2,
    centerY: rect.top + rect.height / 2,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    fallback: false,
  }
}

export function measureJourneyV2Anchor(
  selector = menuAnchorSelector,
): JourneyMapAnchorRect | null {
  const element = findVisibleElement(selector)
  return element ? rectFromElement(element) : null
}

export default function useJourneyMapSceneMotion({
  reducedMotion,
  mapMounted,
  onCommitMap,
  onCommitMenu,
}: JourneyMapSceneMotionOptions) {
  const [phase, setPhase] = useState<JourneyMapScenePhase>('idle')
  const [overlayMode, setOverlayMode] =
    useState<JourneyMapOverlayMode | null>(null)
  const [anchorRect, setAnchorRect] =
    useState<JourneyMapAnchorRect | null>(null)
  const [isLocked, setIsLocked] = useState(false)

  const lockedRef = useRef(false)
  const directionRef = useRef<'enter' | 'exit' | null>(null)

  const timerRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)
  const focusRafRef = useRef<number | null>(null)
  const pressedAnchorRef = useRef<HTMLElement | null>(null)

  const clearPressedAnchor = useCallback(() => {
    pressedAnchorRef.current?.removeAttribute(
      'data-journey-v2-transition-press',
    )
    pressedAnchorRef.current = null
  }, [])

  const clearScheduled = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
    }

    if (focusRafRef.current !== null) {
      window.cancelAnimationFrame(focusRafRef.current)
    }

    timerRef.current = null
    rafRef.current = null
    focusRafRef.current = null

    clearPressedAnchor()
  }, [clearPressedAnchor])

  const lock = useCallback(() => {
    lockedRef.current = true
    setIsLocked(true)
  }, [])

  const unlock = useCallback(() => {
    lockedRef.current = false
    setIsLocked(false)
  }, [])

  const focusMap = useCallback(() => {
    focusRafRef.current = window.requestAnimationFrame(() => {
      document
        .querySelector<HTMLButtonElement>(
          '[data-journey-v2-back="true"]',
        )
        ?.focus({ preventScroll: true })

      focusRafRef.current = null
    })
  }, [])

  const focusMenu = useCallback(() => {
    focusRafRef.current = window.requestAnimationFrame(() => {
      focusRafRef.current = window.requestAnimationFrame(() => {
        document
          .querySelector<HTMLButtonElement>(
            '[data-focus-target="menu-journey-item"] button',
          )
          ?.focus({ preventScroll: true })

        focusRafRef.current = null
      })
    })
  }, [])

  const resetMotionState = useCallback(() => {
    clearScheduled()
    setOverlayMode(null)
    setAnchorRect(null)
    setPhase(mapMounted ? 'active' : 'idle')
    directionRef.current = null
    unlock()
  }, [clearScheduled, mapMounted, unlock])

  const startDeploy = useCallback(() => {
    if (lockedRef.current) {
      return false
    }

    const anchorElement = findVisibleElement(menuAnchorSelector)

    if (!anchorElement) {
      return false
    }

    clearScheduled()
    lock()

    directionRef.current = 'enter'
    setAnchorRect(rectFromElement(anchorElement))
    setPhase('deploying')

    pressedAnchorRef.current = anchorElement
    anchorElement.setAttribute(
      'data-journey-v2-transition-press',
      'true',
    )

    const pressDelay = reducedMotion ? 0 : 80
    setOverlayMode('expand')

    if (pressDelay === 0) {
      clearPressedAnchor()
    } else {
      timerRef.current = window.setTimeout(() => {
        clearPressedAnchor()
        timerRef.current = null
      }, pressDelay)
    }

    return true
  }, [
    clearPressedAnchor,
    clearScheduled,
    lock,
    reducedMotion,
  ])

  const startRetract = useCallback(
    (prepareExit: () => void) => {
      if (lockedRef.current) {
        return false
      }

      clearScheduled()
      lock()

      directionRef.current = 'exit'

      prepareExit()
      setPhase('flattening')

      const beginCover = () => {
        const mapRect = measureJourneyV2Anchor(
          mapViewportSelector,
        )

        if (!mapRect) {
          resetMotionState()
          return
        }

        setAnchorRect(mapRect)
        setPhase('covering')
        setOverlayMode('cover')

        timerRef.current = null
      }

      const flattenDelay = reducedMotion ? 48 : 210

      timerRef.current = window.setTimeout(
        beginCover,
        flattenDelay,
      )

      return true
    },
    [
      clearScheduled,
      lock,
      reducedMotion,
      resetMotionState,
    ],
  )

  const handleOverlayComplete = useCallback(
    (completedMode: JourneyMapOverlayMode) => {
      if (
        completedMode === 'expand'
        && directionRef.current === 'enter'
      ) {
        flushSync(onCommitMap)

        setPhase('covering')

        rafRef.current = window.requestAnimationFrame(() => {
          setPhase('revealing')
          setOverlayMode('reveal')
          rafRef.current = null
        })

        return
      }

      if (
        completedMode === 'reveal'
        && directionRef.current === 'enter'
      ) {
        const finishBoot = () => {
          setOverlayMode(null)
          setAnchorRect(null)
          setPhase('active')

          directionRef.current = null

          unlock()
          focusMap()

          timerRef.current = null
        }

        const bootTail = reducedMotion ? 0 : 120

        if (bootTail === 0) {
          finishBoot()
        } else {
          timerRef.current = window.setTimeout(
            finishBoot,
            bootTail,
          )
        }

        return
      }

      if (
        completedMode === 'cover'
        && directionRef.current === 'exit'
      ) {
        flushSync(onCommitMenu)

        setPhase('covering')

        rafRef.current = window.requestAnimationFrame(() => {
          const menuRect =
            measureJourneyV2Anchor(menuAnchorSelector)

          if (!menuRect) {
            resetMotionState()
            return
          }

          setAnchorRect(menuRect)
          setPhase('retracting')
          setOverlayMode('retract')

          rafRef.current = null
        })

        return
      }

      if (
        completedMode === 'retract'
        && directionRef.current === 'exit'
      ) {
        setOverlayMode(null)
        setAnchorRect(null)
        setPhase('idle')

        directionRef.current = null

        unlock()
        focusMenu()
      }
    },
    [
      focusMap,
      focusMenu,
      onCommitMap,
      onCommitMenu,
      reducedMotion,
      resetMotionState,
      unlock,
    ],
  )

  const cancel = useCallback(() => {
    resetMotionState()
  }, [resetMotionState])

  useEffect(() => () => {
    clearScheduled()

    lockedRef.current = false
    directionRef.current = null
  }, [clearScheduled])

  return {
    phase,
    overlayMode,
    anchorRect,
    isLocked,
    startDeploy,
    startRetract,
    handleOverlayComplete,
    cancel,
  }
}
