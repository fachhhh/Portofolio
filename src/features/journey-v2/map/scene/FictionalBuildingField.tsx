import { useLayoutEffect, useMemo, useRef } from 'react'
import { InstancedMesh, Matrix4, Object3D } from 'three'
import { JOURNEY_MAP_COLORS, journeyMapBuildings } from '../data/journeyMapConfig'
import type { JourneyMapBuilding } from '../types/journeyMap'

const familyColors = {
  low: JOURNEY_MAP_COLORS.paperMuted,
  medium: JOURNEY_MAP_COLORS.paper,
  landmark: JOURNEY_MAP_COLORS.ink,
} as const

function BuildingInstances({ family }: { family: JourneyMapBuilding['family'] }) {
  const meshRef = useRef<InstancedMesh>(null)
  const buildings = useMemo(() => journeyMapBuildings.filter((building) => building.family === family), [family])

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const dummy = new Object3D()
    const matrix = new Matrix4()
    buildings.forEach((building, index) => {
      dummy.position.set(...building.position)
      dummy.rotation.set(0, building.rotationY, 0)
      dummy.scale.set(...building.scale)
      dummy.updateMatrix()
      matrix.copy(dummy.matrix)
      mesh.setMatrixAt(index, matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [buildings])

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, buildings.length]} frustumCulled>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={familyColors[family]} roughness={0.88} metalness={0} />
    </instancedMesh>
  )
}

export default function FictionalBuildingField() {
  return (
    <group aria-hidden="true">
      <BuildingInstances family="low" />
      <BuildingInstances family="medium" />
      <BuildingInstances family="landmark" />
    </group>
  )
}
