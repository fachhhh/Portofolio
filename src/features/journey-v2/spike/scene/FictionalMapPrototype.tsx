import { Html } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import type { WebGLRenderer } from 'three'
import type { JourneySpikeEntry, JourneySpikeEntryId } from '../data/journeySpikeEntries'
import FictionalBuildingField from './FictionalBuildingField'
import JourneySpikeCamera from './JourneySpikeCamera'
import JourneySpikeMarkerButton from '../ui/JourneySpikeMarkerButton'

export type JourneySpikeSceneStats = {
  calls: number
  triangles: number
  geometries: number
  textures: number
}

type FictionalMapPrototypeProps = {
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
  onCameraSettled: (signature: string) => void
  onStats: (stats: JourneySpikeSceneStats) => void
}

function SceneTelemetry({ onStats }: { onStats: FictionalMapPrototypeProps['onStats'] }) {
  const { gl, invalidate } = useThree()

  useEffect(() => {
    let frameOne = 0
    let frameTwo = 0
    invalidate()
    frameOne = requestAnimationFrame(() => {
      frameTwo = requestAnimationFrame(() => {
        const renderer = gl as WebGLRenderer
        onStats({
          calls: renderer.info.render.calls,
          triangles: renderer.info.render.triangles,
          geometries: renderer.info.memory.geometries,
          textures: renderer.info.memory.textures,
        })
      })
    })
    return () => {
      cancelAnimationFrame(frameOne)
      cancelAnimationFrame(frameTwo)
    }
  }, [gl, invalidate, onStats])

  return null
}

export default function FictionalMapPrototype(props: FictionalMapPrototypeProps) {
  return (
    <>
      <color attach="background" args={['#151216']} />
      <ambientLight intensity={1.55} />
      <directionalLight position={[7, 15, 9]} intensity={2.1} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <planeGeometry args={[19, 13]} />
        <meshLambertMaterial color="#373038" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[2.4, 13]} />
        <meshLambertMaterial color="#0A090B" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.01, 0]}>
        <planeGeometry args={[1.6, 19]} />
        <meshLambertMaterial color="#0A090B" />
      </mesh>

      <mesh position={[-5.25, 0.04, 0]}>
        <boxGeometry args={[7.3, 0.08, 0.15]} />
        <meshBasicMaterial color="#EF2B1F" />
      </mesh>
      <mesh position={[5.25, 0.04, 0]}>
        <boxGeometry args={[7.3, 0.08, 0.15]} />
        <meshBasicMaterial color="#FFC928" />
      </mesh>

      <FictionalBuildingField />

      {props.entries.map((entry) => (
        <Html key={entry.id} position={entry.mapPosition} center transform={false} zIndexRange={[30, 20]}>
          <JourneySpikeMarkerButton
            entry={entry}
            previewId={props.previewId}
            selected={props.selectedId === entry.id}
            reducedMotion={props.reducedMotion}
            mobile={props.mobile}
            markerRefs={props.markerRefs}
            onPreview={props.onPreview}
            onHover={props.onHover}
            onFocus={props.onFocus}
            onSelect={props.onSelect}
            onOpen={props.onOpen}
          />
        </Html>
      ))}

      <JourneySpikeCamera resetToken={props.resetToken} onCameraSettled={props.onCameraSettled} />
      <SceneTelemetry onStats={props.onStats} />
    </>
  )
}
