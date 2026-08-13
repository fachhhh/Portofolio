import { MapControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useCallback, useEffect, useRef } from 'react'
import type { MapControls as MapControlsImpl } from 'three-stdlib'
import { JOURNEY_SPIKE_CAMERA } from '../data/journeySpikeConfig'

type JourneySpikeCameraProps = {
  resetToken: number
  onCameraSettled: (signature: string) => void
}

function cameraSignature(camera: { position: { x: number; y: number; z: number }; zoom: number }) {
  const { x, y, z } = camera.position
  return `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}@${camera.zoom.toFixed(2)}`
}

export default function JourneySpikeCamera({ resetToken, onCameraSettled }: JourneySpikeCameraProps) {
  const controlsRef = useRef<MapControlsImpl>(null)
  const { camera, invalidate } = useThree()

  const reset = useCallback(() => {
    const controls = controlsRef.current
    camera.position.set(...JOURNEY_SPIKE_CAMERA.position)
    camera.zoom = JOURNEY_SPIKE_CAMERA.zoom
    camera.updateProjectionMatrix()
    controls?.target.set(...JOURNEY_SPIKE_CAMERA.target)
    controls?.update()
    invalidate()
    onCameraSettled(cameraSignature(camera))
  }, [camera, invalidate, onCameraSettled])

  useEffect(() => reset(), [reset, resetToken])

  const constrainCamera = useCallback(() => {
    const controls = controlsRef.current
    if (!controls) return

    const previousX = controls.target.x
    const previousZ = controls.target.z
    controls.target.x = Math.min(JOURNEY_SPIKE_CAMERA.xBounds[1], Math.max(JOURNEY_SPIKE_CAMERA.xBounds[0], previousX))
    controls.target.z = Math.min(JOURNEY_SPIKE_CAMERA.zBounds[1], Math.max(JOURNEY_SPIKE_CAMERA.zBounds[0], previousZ))
    camera.position.x += controls.target.x - previousX
    camera.position.z += controls.target.z - previousZ
    camera.zoom = Math.min(JOURNEY_SPIKE_CAMERA.maxZoom, Math.max(JOURNEY_SPIKE_CAMERA.minZoom, camera.zoom))
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, invalidate])

  return (
    <MapControls
      ref={controlsRef}
      makeDefault
      enableRotate={false}
      enableDamping
      dampingFactor={0.08}
      screenSpacePanning={false}
      minZoom={JOURNEY_SPIKE_CAMERA.minZoom}
      maxZoom={JOURNEY_SPIKE_CAMERA.maxZoom}
      mouseButtons={{ LEFT: 2, MIDDLE: 1, RIGHT: 2 }}
      touches={{ ONE: 2, TWO: 1 }}
      onChange={constrainCamera}
      onEnd={() => onCameraSettled(cameraSignature(camera))}
    />
  )
}
