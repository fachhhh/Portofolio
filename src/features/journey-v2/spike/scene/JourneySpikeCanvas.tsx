import { Canvas } from '@react-three/fiber'
import { Component, type ErrorInfo, type ReactNode, useCallback, useEffect, useRef } from 'react'
import type { WebGLRenderer } from 'three'
import type { JourneySpikeEntry, JourneySpikeEntryId } from '../data/journeySpikeEntries'
import FictionalMapPrototype, { type JourneySpikeSceneStats } from './FictionalMapPrototype'

type JourneySpikeCanvasProps = {
  entries: readonly JourneySpikeEntry[]
  previewId: JourneySpikeEntryId | null
  selectedId: JourneySpikeEntryId | null
  reducedMotion: boolean
  mobile: boolean
  resetToken: number
  markerRefs: React.MutableRefObject<Map<JourneySpikeEntryId, HTMLButtonElement>>
  onPreview: (id: JourneySpikeEntryId | null) => void
  onHover: (id: JourneySpikeEntryId | null) => void
  onFocus: (id: JourneySpikeEntryId | null) => void
  onSelect: (id: JourneySpikeEntryId) => void
  onOpen: (id: JourneySpikeEntryId) => void
  onReady: () => void
  onFailure: () => void
  onCameraSettled: (signature: string) => void
  onStats: (stats: JourneySpikeSceneStats) => void
}

class CanvasBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onFailure()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

const canvasCamera = { position: [12, 16, 18] as [number, number, number], zoom: 42, near: 0.1, far: 100 }
const canvasDpr: [number, number] = [1, 1.5]
const canvasGl = { antialias: true, alpha: false, powerPreference: 'high-performance' as const }

export default function JourneySpikeCanvas(props: JourneySpikeCanvasProps) {
  const readyRef = useRef(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const onReadyRef = useRef(props.onReady)
  const onFailureRef = useRef(props.onFailure)
  onReadyRef.current = props.onReady
  onFailureRef.current = props.onFailure

  const handleContextLost = useCallback(() => onFailureRef.current(), [])
  const handleReady = useCallback(({ gl }: { gl: WebGLRenderer }) => {
    if (readyRef.current) return
    readyRef.current = true
    gl.shadowMap.enabled = false
    gl.domElement.dataset.journeyV2Canvas = 'ready'
    canvasRef.current = gl.domElement
    gl.domElement.addEventListener('webglcontextlost', handleContextLost, { once: true })
    onReadyRef.current()
  }, [handleContextLost])

  const handleBoundaryFailure = useCallback(() => onFailureRef.current(), [])

  useEffect(() => () => {
    canvasRef.current?.removeEventListener('webglcontextlost', handleContextLost)
    canvasRef.current = null
  }, [handleContextLost])

  return (
    <CanvasBoundary onFailure={handleBoundaryFailure}>
      <Canvas
        className="jv2-canvas"
        orthographic
        camera={canvasCamera}
        dpr={canvasDpr}
        frameloop="demand"
        shadows={false}
        gl={canvasGl}
        onCreated={handleReady}
        fallback={<div className="jv2-canvas-failure">WEBGL INITIALIZATION FAILED</div>}
      >
        <FictionalMapPrototype {...props} />
      </Canvas>
    </CanvasBoundary>
  )
}
