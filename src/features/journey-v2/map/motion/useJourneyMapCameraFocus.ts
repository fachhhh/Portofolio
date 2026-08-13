import { useCallback, useEffect, useRef, type RefObject } from 'react'
import type { MapControls as MapControlsImpl } from 'three-stdlib'
import type { OrthographicCamera } from 'three'
import type { JourneyMapCameraFocusRequest, JourneyMapCameraPreset } from '../types/journeyMap'

type CameraFocusOptions = {
  camera: OrthographicCamera
  controlsRef: RefObject<MapControlsImpl | null>
  preset: JourneyMapCameraPreset
  request: JourneyMapCameraFocusRequest | null
  reducedMotion: boolean
  invalidate: () => void
  onActiveChange: (active: boolean) => void
  onSettled: (token: number) => void
}

const clamp = (value: number, bounds: [number, number]) => Math.min(bounds[1], Math.max(bounds[0], value))
const ease = (value: number) => 1 - Math.pow(1 - value, 3)

export default function useJourneyMapCameraFocus(options: CameraFocusOptions) {
  const rafRef = useRef<number | null>(null)
  const optionsRef = useRef(options)
  optionsRef.current = options

  const cancel = useCallback(() => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    optionsRef.current.onActiveChange(false)
  }, [])

  useEffect(() => {
    const current = optionsRef.current
    const controls = current.controlsRef.current
    const request = current.request
    if (!controls || !request) return
    cancel()

    const startTarget = controls.target.clone()
    const startPosition = current.camera.position.clone()
    const startZoom = current.camera.zoom
    const targetX = clamp(request.position.x + (request.mobile ? 0 : -0.6), current.preset.xBounds)
    const targetZ = clamp(request.position.z + (request.mobile ? 1.15 : 0.25), current.preset.zBounds)
    const targetDeltaX = targetX - startTarget.x
    const targetDeltaZ = targetZ - startTarget.z
    const targetZoom = Math.min(current.preset.maxZoom, Math.max(startZoom, current.preset.zoom * (request.mobile ? 1.03 : 1.06)))
    const duration = current.reducedMotion ? 0 : 300
    const startedAt = performance.now()
    current.onActiveChange(true)

    const apply = (progress: number) => {
      controls.target.set(
        startTarget.x + targetDeltaX * progress,
        startTarget.y,
        startTarget.z + targetDeltaZ * progress,
      )
      current.camera.position.set(
        startPosition.x + targetDeltaX * progress,
        startPosition.y,
        startPosition.z + targetDeltaZ * progress,
      )
      current.camera.zoom = startZoom + (targetZoom - startZoom) * progress
      current.camera.updateProjectionMatrix()
      controls.update()
      current.invalidate()
    }

    if (duration === 0) {
      apply(1)
      current.onActiveChange(false)
      current.onSettled(request.token)
      return
    }

    const frame = (now: number) => {
      const raw = Math.min(1, (now - startedAt) / duration)
      apply(ease(raw))
      if (raw < 1) rafRef.current = window.requestAnimationFrame(frame)
      else {
        rafRef.current = null
        current.onActiveChange(false)
        current.onSettled(request.token)
      }
    }
    rafRef.current = window.requestAnimationFrame(frame)
    return cancel
  }, [cancel, options.preset, options.reducedMotion, options.request?.token])

  return cancel
}
