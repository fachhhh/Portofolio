import { motion } from 'motion/react'
import { createPortal } from 'react-dom'
import { useCallback, useEffect, useRef } from 'react'
import type { JourneyMapAnchorRect } from '../types/journeyMap'
import type { JourneyMapOverlayMode } from './useJourneyMapSceneMotion'

type AbsoluteSize = {
  left: number | string
  top: number | string
  width: number | string
  height: number | string
}

type JourneyMapTransitionOverlayProps = {
  mode: JourneyMapOverlayMode | null
  anchorRect: JourneyMapAnchorRect | null
  reducedMotion: boolean
  onComplete: (mode: JourneyMapOverlayMode) => void
}

function rectStyle(
  rect: JourneyMapAnchorRect,
): AbsoluteSize {
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  }
}

export default function JourneyMapTransitionOverlay(
  props: JourneyMapTransitionOverlayProps,
) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const completedRef = useRef(false)

  const startsAtAnchor =
    props.mode === 'expand'
    || props.mode === 'cover'

  const endsAtAnchor =
    props.mode === 'retract'

  const isReveal =
    props.mode === 'reveal'

  const duration = props.reducedMotion
    ? (
      isReveal || endsAtAnchor
        ? 0.07
        : 0.08
    )
    : isReveal
      ? 0.34
      : endsAtAnchor
        ? 0.31
        : props.mode === 'cover'
          ? 0.18
          : 0.32

  const anchor = props.anchorRect
    ? rectStyle(props.anchorRect)
    : null

  const full = {
    left: -8,
    top: -8,
    width: (props.anchorRect?.viewportWidth ?? window.innerWidth) + 16,
    height: (props.anchorRect?.viewportHeight ?? window.innerHeight) + 16,
  }

  const complete = useCallback(() => {
    if (completedRef.current) return

    if (
      props.mode === 'expand'
      || props.mode === 'cover'
    ) {
      const rect =
        overlayRef.current?.getBoundingClientRect()

      if (
        !rect
        || rect.left > 0
        || rect.top > 0
        || rect.right < window.innerWidth
        || rect.bottom < window.innerHeight
      ) {
        return
      }
    }

    completedRef.current = true
    props.onComplete(
      props.mode as JourneyMapOverlayMode,
    )
  }, [props.mode, props.onComplete])

  useEffect(() => {
    if (!props.mode || !props.anchorRect) return undefined

    completedRef.current = false
    const timer = window.setTimeout(
      complete,
      Math.ceil(duration * 1000) + 80,
    )

    return () => window.clearTimeout(timer)
  }, [complete, duration])

  if (!props.mode || !props.anchorRect || !anchor) {
    return null
  }

  return createPortal(
    <motion.div
      ref={overlayRef}
      key={props.mode}
      className="journey-v2-map-motion__overlay"
      data-journey-v2-transition-overlay="true"
      data-overlay-mode={props.mode}
      data-anchor-fallback={
        props.anchorRect?.fallback || undefined
      }
      aria-hidden="true"
      initial={{
        ...(props.reducedMotion ? full : startsAtAnchor ? anchor : full),
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
      animate={{
        ...(props.reducedMotion ? full : endsAtAnchor ? anchor : full),
        clipPath: isReveal
          ? 'inset(0% 0% 100% 0%)'
          : 'inset(0% 0% 0% 0%)',
      }}
      transition={{
        duration,
        ease: isReveal
          ? [0.7, 0, 1, 0.42]
          : [0.2, 0.9, 0.25, 1],
      }}
      onAnimationComplete={complete}
    >
      <span className="journey-v2-map-motion__registration journey-v2-map-motion__registration--a" />
      <span className="journey-v2-map-motion__registration journey-v2-map-motion__registration--b" />
      <span className="journey-v2-map-motion__blueprint" />

      <strong>
        {props.mode === 'retract'
        || props.mode === 'cover'
          ? 'CITY FLATTEN'
          : 'MAP DEPLOY'}
      </strong>
    </motion.div>,
    document.body,
  )
}
