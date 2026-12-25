import type { JourneyMapBuilding, JourneyMapCameraPreset, JourneyMapCameraPresetId, JourneyMapRoad } from '../types/journeyMap'
import { journeyMapDistricts } from './journeyMapDistricts'

export const JOURNEY_MAP_COLORS = {
  ink: '#0A090B', paper: '#FFF8E8', red: '#EF2B1F', yellow: '#FFC928', blue: '#1677FF', green: '#A7E22E',
  inkRaised: '#151216', inkLine: '#373038', paperMuted: '#CBBE9E', blueDark: '#0759C7', greenDark: '#7FB414', redDark: '#C91B15',
} as const

export const JOURNEY_MAP_BOARD = { width: 20, depth: 14, elevation: 0.2 } as const
export const JOURNEY_MAP_DPR: [number, number] = [1, 1.5]

export const journeyMapCameraPresets: Record<JourneyMapCameraPresetId, JourneyMapCameraPreset> = {
  desktop: { id: 'desktop', position: [13, 17, 18], target: [-0.25, 0, -0.45], zoom: 40, minZoom: 30, maxZoom: 76, xBounds: [-3.2, 3.2], zBounds: [-2.1, 2.1], markerScale: 1 },
  tablet: { id: 'tablet', position: [13.2, 17, 18], target: [0.1, 0, -0.35], zoom: 35, minZoom: 28, maxZoom: 68, xBounds: [-3.8, 3.8], zBounds: [-2.7, 2.7], markerScale: 1.08 },
  mobile: { id: 'mobile', position: [13.9, 17, 18], target: [0.8, 0, -0.25], zoom: 19, minZoom: 18, maxZoom: 58, xBounds: [-4.8, 4.8], zBounds: [-3.5, 3.5], markerScale: 1.18 },
  zoomed: { id: 'zoomed', position: [13, 17, 18], target: [-0.2, 0, -0.4], zoom: 28, minZoom: 24, maxZoom: 55, xBounds: [-5, 5], zBounds: [-3.8, 3.8], markerScale: 1.18 },
}

export function getJourneyMapCameraPreset(width: number, zoomedLayout: boolean) {
  if (zoomedLayout) return journeyMapCameraPresets.zoomed
  if (width <= 520) return journeyMapCameraPresets.mobile
  if (width <= 980) return journeyMapCameraPresets.tablet
  return journeyMapCameraPresets.desktop
}

export const journeyMapRoads: readonly JourneyMapRoad[] = [
  { id: 'spine', position: [0, 0.58, 0], size: [18.2, 0.62], rotationY: 0.03, kind: 'primary' },
  { id: 'north-cross', position: [-2.1, 0.59, 2.2], size: [0.48, 10.4], rotationY: 0.02, kind: 'secondary' },
  { id: 'east-cross', position: [4.1, 0.59, -0.6], size: [0.48, 9.8], rotationY: -0.08, kind: 'secondary' },
  { id: 'west-link', position: [-5.9, 0.59, -0.2], size: [0.42, 6.8], rotationY: 0.42, kind: 'secondary' },
  { id: 'south-link', position: [2.2, 0.59, -3.9], size: [7.0, 0.42], rotationY: -0.12, kind: 'secondary' },
  { id: 'edge-link', position: [6.6, 0.59, -2.2], size: [0.4, 4.0], rotationY: 0.22, kind: 'secondary' },
]

const familyCycle = ['low', 'medium', 'low', 'medium', 'low', 'landmark'] as const

function makeBuildings(): JourneyMapBuilding[] {
  const buildings: JourneyMapBuilding[] = []
  journeyMapDistricts.forEach((district, districtIndex) => {
    const count = district.buildingDensity === 'high' ? 14 : district.buildingDensity === 'medium' ? 11 : 6
    const columns = district.buildingDensity === 'high' ? 5 : 4
    for (let index = 0; index < count; index += 1) {
      const column = index % columns
      const row = Math.floor(index / columns)
      const xStep = district.size.width / (columns + 0.8)
      const rows = Math.ceil(count / columns)
      const zStep = district.size.depth / (rows + 1)
      const jitterX = ((index * 7 + districtIndex * 3) % 5 - 2) * 0.09
      const jitterZ = ((index * 5 + districtIndex * 2) % 4 - 1.5) * 0.08
      const x = district.center.x - district.size.width / 2 + xStep * (column + 0.85) + jitterX
      const z = district.center.z - district.size.depth / 2 + zStep * (row + 0.9) + jitterZ
      const family = familyCycle[(index + districtIndex) % familyCycle.length]
      const height = family === 'landmark' ? 1.55 + districtIndex * 0.05 : family === 'medium' ? 0.9 + (index % 3) * 0.12 : 0.48 + (index % 4) * 0.08
      const width = family === 'landmark' ? 0.7 : 0.48 + (index % 3) * 0.09
      const depth = family === 'landmark' ? 0.62 : 0.46 + ((index + 1) % 3) * 0.08
      buildings.push({
        id: `${district.id}-building-${String(index + 1).padStart(2, '0')}`,
        family,
        districtId: district.id,
        position: [x, district.elevation + height / 2 + 0.24, z],
        scale: [width, height, depth],
        rotationY: ((index + districtIndex) % 4) * 0.035,
      })
    }
  })
  return buildings
}

export const journeyMapBuildings = makeBuildings()
export const JOURNEY_MAP_BUILDING_COUNT = journeyMapBuildings.length
export const JOURNEY_MAP_INSTANCE_GROUPS = 3

export function canUseJourneyMapWebGL() {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}
