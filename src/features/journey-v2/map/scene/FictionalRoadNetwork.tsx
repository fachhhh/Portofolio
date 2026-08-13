import { JOURNEY_MAP_COLORS, journeyMapRoads } from '../data/journeyMapConfig'

export default function FictionalRoadNetwork() {
  return (
    <group aria-hidden="true">
      {journeyMapRoads.map((road) => (
        <group key={road.id} position={road.position} rotation={[0, road.rotationY, 0]}>
          <mesh>
            <boxGeometry args={[road.size[0], 0.07, road.size[1]]} />
            <meshBasicMaterial color={road.kind === 'primary' ? JOURNEY_MAP_COLORS.paper : JOURNEY_MAP_COLORS.paperMuted} />
          </mesh>
          {road.kind === 'primary' && (
            <mesh position={[0, 0.041, 0]}>
              <boxGeometry args={[road.size[0] - 0.4, 0.015, 0.06]} />
              <meshBasicMaterial color={JOURNEY_MAP_COLORS.red} />
            </mesh>
          )}
        </group>
      ))}
      <mesh position={[0, 0.64, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.08, 8]} />
        <meshBasicMaterial color={JOURNEY_MAP_COLORS.paper} />
      </mesh>
      <mesh position={[0, 0.69, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.04, 8]} />
        <meshBasicMaterial color={JOURNEY_MAP_COLORS.ink} />
      </mesh>
    </group>
  )
}
