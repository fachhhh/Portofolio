import { JOURNEY_MAP_BOARD, JOURNEY_MAP_COLORS } from '../data/journeyMapConfig'

export default function FictionalMapBoard() {
  return (
    <group aria-hidden="true">
      <mesh position={[0.28, -0.08, 0.28]}>
        <boxGeometry args={[JOURNEY_MAP_BOARD.width + 0.2, 0.34, JOURNEY_MAP_BOARD.depth + 0.2]} />
        <meshBasicMaterial color={JOURNEY_MAP_COLORS.ink} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[JOURNEY_MAP_BOARD.width, 0.34, JOURNEY_MAP_BOARD.depth]} />
        <meshStandardMaterial color={JOURNEY_MAP_COLORS.blueDark} roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[0, 0.26, 0]}>
        <boxGeometry args={[JOURNEY_MAP_BOARD.width - 0.3, 0.04, JOURNEY_MAP_BOARD.depth - 0.3]} />
        <meshStandardMaterial color={JOURNEY_MAP_COLORS.inkRaised} roughness={1} metalness={0} />
      </mesh>
    </group>
  )
}
