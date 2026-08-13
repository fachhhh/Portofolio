import { useThree } from '@react-three/fiber'
import {
  useLayoutEffect,
  useRef,
  type ReactNode,
} from 'react'
import type { Group } from 'three'
import type { JourneyMapScenePhase } from '../types/journeyMap'

type JourneyCityBootControllerProps = {
  phase: JourneyMapScenePhase
  reducedMotion: boolean
  board: ReactNode
  city: ReactNode
  signals: ReactNode
}

const easeOut = (value: number) =>
  1 - Math.pow(1 - value, 3)

const easeIn = (value: number) =>
  value * value * value

export default function JourneyCityBootController(
  props: JourneyCityBootControllerProps,
) {
  const boardRef = useRef<Group>(null)
  const cityRef = useRef<Group>(null)
  const signalsRef = useRef<Group>(null)

  const rafRef = useRef<number | null>(null)

  const { gl, invalidate } = useThree()

  useLayoutEffect(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
    }

    rafRef.current = null

    const board = boardRef.current
    const city = cityRef.current
    const signals = signalsRef.current

    if (!board || !city || !signals) {
      return
    }

    const booting = props.phase === 'revealing'
    const flattening = props.phase === 'flattening'

    gl.domElement.dataset.journeyV2CityMotion = booting
      ? 'booting'
      : flattening
        ? 'flattening'
        : props.phase === 'active'
          ? 'settled'
          : 'flat'

    const applyExpandedState = (
      boardProgress: number,
      cityProgress: number,
      signalProgress: number,
    ) => {
      board.position.y = -0.12 * (1 - boardProgress)

      city.position.y = -0.42 * (1 - cityProgress)
      city.scale.y = 0.32 + 0.68 * cityProgress

      signals.visible = signalProgress > 0.01
      signals.position.y = -0.2 * (1 - signalProgress)
      const signalScale = 0.86 + 0.14 * signalProgress
      signals.scale.set(signalScale, signalScale, signalScale)

      invalidate()
    }

    if (props.reducedMotion) {
      const expanded = flattening
        || props.phase === 'covering'
        || props.phase === 'retracting'
          ? 0
          : 1
      applyExpandedState(expanded, expanded, expanded)
      gl.domElement.dataset.journeyV2CityMotion = expanded ? 'settled' : 'flattened'

      return
    }

    if (!booting && !flattening) {
      const expanded = props.phase === 'active' ? 1 : 0
      applyExpandedState(expanded, expanded, expanded)

      return
    }

    const duration = booting ? 360 : 190
    const startedAt = performance.now()

    const frame = (now: number) => {
      const raw = Math.min(
        1,
        (now - startedAt) / duration,
      )

      if (booting) {
        const boardProgress = easeOut(Math.min(1, raw / 0.5))
        const cityProgress = easeOut(Math.min(1, raw / 0.78))
        const signalProgress = easeOut(Math.max(0, (raw - 0.8) / 0.2))
        applyExpandedState(boardProgress, cityProgress, signalProgress)
      } else {
        const signalProgress = 1 - easeIn(Math.min(1, raw / 0.28))
        const cityProgress = 1 - easeIn(Math.max(0, (raw - 0.12) / 0.88))
        const boardProgress = 1 - easeIn(Math.max(0, (raw - 0.45) / 0.55))
        applyExpandedState(boardProgress, cityProgress, signalProgress)
      }

      if (raw < 1) {
        rafRef.current =
          window.requestAnimationFrame(frame)
      } else {
        rafRef.current = null
        gl.domElement.dataset.journeyV2CityMotion = booting
          ? 'settled'
          : 'flattened'
      }
    }

    rafRef.current =
      window.requestAnimationFrame(frame)

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }

      rafRef.current = null
    }
  }, [
    gl,
    invalidate,
    props.phase,
    props.reducedMotion,
  ])

  return (
    <>
      <group ref={boardRef}>
        {props.board}
      </group>

      <group ref={cityRef}>
        {props.city}
      </group>

      <group ref={signalsRef}>
        {props.signals}
      </group>
    </>
  )
}
