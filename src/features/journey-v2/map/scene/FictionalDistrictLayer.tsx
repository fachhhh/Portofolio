import { Html } from '@react-three/drei'
import { JOURNEY_MAP_COLORS } from '../data/journeyMapConfig'
import { journeyMapDistricts } from '../data/journeyMapDistricts'

const accentColors = {
  blue: JOURNEY_MAP_COLORS.blue,
  green: JOURNEY_MAP_COLORS.green,
  yellow: JOURNEY_MAP_COLORS.yellow,
  red: JOURNEY_MAP_COLORS.red,
} as const

export default function FictionalDistrictLayer() {
  return (
    <group aria-hidden="true">
      {journeyMapDistricts.map((district) => (
        <group key={district.id}>
          <mesh position={[district.center.x, district.elevation / 2 + 0.3, district.center.z]}>
            <boxGeometry args={[district.size.width, district.elevation, district.size.depth]} />
            <meshStandardMaterial color={accentColors[district.accent]} roughness={0.92} metalness={0} />
          </mesh>
          <mesh position={[district.center.x + 0.14, 0.27, district.center.z + 0.14]}>
            <boxGeometry args={[district.size.width + 0.08, 0.08, district.size.depth + 0.08]} />
            <meshBasicMaterial color={JOURNEY_MAP_COLORS.ink} />
          </mesh>
          <Html
            position={[
              district.center.x - district.size.width / 2 + 0.45,
              district.elevation + 0.58,
              district.center.z - district.size.depth / 2 + 0.42,
            ]}
            transform
            sprite
            distanceFactor={13}
            zIndexRange={[8, 3]}
          >
            <span className="journey-v2-map__district-label">{district.shortLabel}</span>
          </Html>
        </group>
      ))}
    </group>
  )
}
