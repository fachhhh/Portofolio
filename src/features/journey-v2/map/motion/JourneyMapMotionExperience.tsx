import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../../../lib/reducedMotion'
import JourneyMapExperience from '../JourneyMapExperience'
import JourneyMapTransitionOverlay from './JourneyMapTransitionOverlay'
import useJourneyMapSceneMotion from './useJourneyMapSceneMotion'
import './journeyMapMotion.css'

export type JourneyMapMotionController = {
  startDeploy: () => boolean
  cancel: () => void
}

type JourneyMapMotionExperienceProps = {
  mapMounted: boolean
  reviewEnabled?: boolean
  onCommitMap: () => void
  onCommitMenu: () => void
  onRegisterController?: (controller: JourneyMapMotionController | null) => void
  onLockChange?: (locked: boolean) => void
}

export default function JourneyMapMotionExperience({
  mapMounted,
  reviewEnabled = false,
  onCommitMap,
  onCommitMenu,
  onRegisterController,
  onLockChange,
}: JourneyMapMotionExperienceProps) {
  const reducedMotion = useReducedMotion()
  const motion = useJourneyMapSceneMotion({
    reducedMotion,
    mapMounted,
    onCommitMap,
    onCommitMenu,
  })
  const prepareExitRef = useRef<() => void>(() => {})

  useEffect(() => {
    onRegisterController?.({
      startDeploy: motion.startDeploy,
      cancel: motion.cancel,
    })

    return () => onRegisterController?.(null)
  }, [motion.cancel, motion.startDeploy, onRegisterController])

  useEffect(() => {
    onLockChange?.(motion.isLocked)
  }, [motion.isLocked, onLockChange])

  useEffect(() => () => {
    onLockChange?.(false)
  }, [onLockChange])

  useEffect(() => {
    if (!mapMounted) {
      prepareExitRef.current = () => {}
    }
  }, [mapMounted])

  return (
    <div
      className="journey-v2-map-motion"
      data-scene-phase={motion.phase}
      data-transition-locked={motion.isLocked || undefined}
      data-journey-v2-motion-root="true"
    >
      {mapMounted && (
        <JourneyMapExperience
          interactionEnabled
          motionEnabled
          reviewEnabled={reviewEnabled}
          scenePhase={motion.phase}
          transitionLocked={motion.isLocked}
          onBack={() => motion.startRetract(prepareExitRef.current)}
          onRegisterPrepareExit={(handler) => {
            prepareExitRef.current = handler ?? (() => {})
          }}
        />
      )}

      <JourneyMapTransitionOverlay
        mode={motion.overlayMode}
        anchorRect={motion.anchorRect}
        reducedMotion={reducedMotion}
        onComplete={motion.handleOverlayComplete}
      />
    </div>
  )
}
