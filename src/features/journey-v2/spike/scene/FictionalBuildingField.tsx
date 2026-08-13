import { useLayoutEffect, useRef } from 'react'
import { Color, InstancedMesh, Object3D } from 'three'
import { journeySpikeBuildings } from '../data/journeySpikeConfig'

export default function FictionalBuildingField() {
  const meshRef = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const transform = new Object3D()
    journeySpikeBuildings.forEach((building, index) => {
      transform.position.set(building.x, building.height / 2 + 0.08, building.z)
      transform.scale.set(building.width, building.height, building.depth)
      transform.updateMatrix()
      mesh.setMatrixAt(index, transform.matrix)
      mesh.setColorAt(index, new Color(building.color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [])

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, journeySpikeBuildings.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshLambertMaterial />
    </instancedMesh>
  )
}
