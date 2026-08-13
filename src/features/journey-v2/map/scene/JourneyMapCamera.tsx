import { MapControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useCallback, useEffect, useRef } from 'react'
import type { MutableRefObject } from 'react'
import type { OrthographicCamera } from 'three'
import type { MapControls as MapControlsImpl } from 'three-stdlib'
import type { JourneyMapCameraFocusRequest, JourneyMapCameraPreset } from '../types/journeyMap'
import useJourneyMapCameraFocus from '../motion/useJourneyMapCameraFocus'

type JourneyMapCameraProps = {
  preset: JourneyMapCameraPreset
  resetToken: number
  reducedMotion: boolean
  focusRequest: JourneyMapCameraFocusRequest | null
  cancelFocusRef?: MutableRefObject<() => void>
  controlsEnabled?: boolean
  onCameraSettled: (signature: string) => void
  onFocusSettled?: (token: number) => void
}

function signature(camera: { position: { x: number; y: number; z: number }; zoom: number }) {
  return `${camera.position.x.toFixed(2)},${camera.position.y.toFixed(2)},${camera.position.z.toFixed(2)}@${camera.zoom.toFixed(2)}`
}

export default function JourneyMapCamera({ preset, resetToken, reducedMotion, focusRequest, cancelFocusRef, controlsEnabled = true, onCameraSettled, onFocusSettled }: JourneyMapCameraProps) {
  const controlsRef = useRef<MapControlsImpl>(null)
  const { camera, invalidate } = useThree()
  const orthographicCamera = camera as OrthographicCamera

  const reset = useCallback(() => {
    camera.position.set(...preset.position)
    camera.zoom = preset.zoom
    camera.updateProjectionMatrix()
    const controls = controlsRef.current
    controls?.target.set(...preset.target)
    controls?.update()
    invalidate()
    onCameraSettled(signature(camera))
  }, [camera, invalidate, onCameraSettled, preset])

  useEffect(() => reset(), [reset, resetToken])

  const cancelFocus = useJourneyMapCameraFocus({
    camera: orthographicCamera,
    controlsRef,
    preset,
    request: focusRequest,
    reducedMotion,
    invalidate,
    onActiveChange: () => {},
    onSettled: (token) => {
      onCameraSettled(signature(camera))
      onFocusSettled?.(token)
    },
  })

  useEffect(() => {
    if (cancelFocusRef) {
      cancelFocusRef.current = cancelFocus
      return () => { cancelFocusRef.current = () => {} }
    }
    return undefined
  }, [cancelFocus, cancelFocusRef])

  const constrain = useCallback(() => {
    const controls = controlsRef.current
    if (!controls) return
    const priorX = controls.target.x
    const priorZ = controls.target.z
    const nextX = Math.min(preset.xBounds[1], Math.max(preset.xBounds[0], priorX))
    const nextZ = Math.min(preset.zBounds[1], Math.max(preset.zBounds[0], priorZ))
    camera.position.x += nextX - priorX
    camera.position.z += nextZ - priorZ
    controls.target.x = nextX
    controls.target.z = nextZ
    camera.zoom = Math.min(preset.maxZoom, Math.max(preset.minZoom, camera.zoom))
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, invalidate, preset])

  return (
    <MapControls
      ref={controlsRef}
      makeDefault
      enabled={controlsEnabled}
      enableRotate={false}
      enableDamping
      dampingFactor={0.08}
      screenSpacePanning={false}
      minZoom={preset.minZoom}
      maxZoom={preset.maxZoom}
      mouseButtons={{ LEFT: 2, MIDDLE: 1, RIGHT: 2 }}
      touches={{ ONE: 2, TWO: 1 }}
      onChange={constrain}
      onEnd={() => onCameraSettled(signature(camera))}
    />
  )
}
