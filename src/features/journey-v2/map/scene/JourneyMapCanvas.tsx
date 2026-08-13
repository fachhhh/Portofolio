import { Canvas } from '@react-three/fiber'
import { Component, useCallback, useEffect, useRef, type ErrorInfo, type ReactNode } from 'react'
import type { WebGLRenderer } from 'three'
import { JOURNEY_MAP_COLORS, JOURNEY_MAP_DPR } from '../data/journeyMapConfig'
import type { JourneyMapCameraFocusRequest, JourneyMapCameraPreset, JourneyMapEntry, JourneyMapScenePhase } from '../types/journeyMap'
import FictionalCityMap from './FictionalCityMap'

type JourneyMapCanvasProps = {
  entries: readonly JourneyMapEntry[]
  selectedEntryId: string | null
  reducedMotion: boolean
  preset: JourneyMapCameraPreset
  resetToken: number
  focusRequest: JourneyMapCameraFocusRequest | null
  cancelFocusRef?: React.MutableRefObject<() => void>
  interactionEnabled?: boolean
  motionEnabled?: boolean
  scenePhase?: JourneyMapScenePhase
  cameraControlsEnabled?: boolean
  hoveredEntryId?: string | null
  focusedEntryId?: string | null
  modalOpen?: boolean
  impactEntryId?: string | null
  transitionKey?: string
  markerRefs: React.MutableRefObject<Map<string, HTMLButtonElement>>
  onActivate: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewEnter?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewLeave?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewFocus?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onPreviewBlur?: (entry: JourneyMapEntry, trigger: HTMLButtonElement) => void
  onReady: () => void
  onFailure: () => void
  onCameraSettled: (signature: string) => void
  onFocusSettled?: (token: number) => void
}

class JourneyMapCanvasBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(_error: Error, _info: ErrorInfo) { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

const initialCamera = { position: [13, 17, 18] as [number, number, number], zoom: 47, near: 0.1, far: 120 }
const canvasGL = { antialias: true, alpha: false, powerPreference: 'high-performance' as const }

export default function JourneyMapCanvas(props: JourneyMapCanvasProps) {
  const readyRef = useRef(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const onReadyRef = useRef(props.onReady)
  const onFailureRef = useRef(props.onFailure)
  onReadyRef.current = props.onReady
  onFailureRef.current = props.onFailure

  const handleContextLost = useCallback((event: Event) => {
    event.preventDefault()
    onFailureRef.current()
  }, [])

  const handleCreated = useCallback(({ gl }: { gl: WebGLRenderer }) => {
    if (readyRef.current) return
    readyRef.current = true
    gl.shadowMap.enabled = false
    gl.setClearColor(JOURNEY_MAP_COLORS.ink)
    gl.domElement.dataset.journeyV2MapCanvas = 'ready'
    canvasRef.current = gl.domElement
    gl.domElement.addEventListener('webglcontextlost', handleContextLost, { once: true })
    onReadyRef.current()
  }, [handleContextLost])

  useEffect(() => () => {
    canvasRef.current?.removeEventListener('webglcontextlost', handleContextLost)
    canvasRef.current = null
  }, [handleContextLost])

  return (
    <JourneyMapCanvasBoundary onFailure={props.onFailure}>
      <Canvas
        className="journey-v2-map__canvas"
        orthographic
        camera={initialCamera}
        dpr={JOURNEY_MAP_DPR}
        frameloop="demand"
        shadows={false}
        gl={canvasGL}
        onCreated={handleCreated}
        fallback={<div className="journey-v2-map__canvas-failure">STATIC MAP REQUIRED</div>}
      >
        <FictionalCityMap {...props} />
      </Canvas>
    </JourneyMapCanvasBoundary>
  )
}
