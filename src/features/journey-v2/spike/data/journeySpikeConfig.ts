export const JOURNEY_SPIKE_CAMERA = {
  position: [12, 16, 18] as const,
  target: [0, 0, 0] as const,
  zoom: 42,
  minZoom: 30,
  maxZoom: 72,
  xBounds: [-5.5, 5.5] as const,
  zBounds: [-4.5, 4.5] as const,
}

export type JourneySpikeBuilding = {
  x: number
  z: number
  width: number
  depth: number
  height: number
  color: string
}

const colors = ['#FFF8E8', '#FFC928', '#1677FF', '#A7E22E'] as const

export const journeySpikeBuildings: readonly JourneySpikeBuilding[] = [
  [-7.4, -4.6, 1.1, 1.5, 1.2], [-5.9, -4.5, 1.0, 1.4, 2.1], [-4.4, -4.7, 1.4, 1.2, 1.6],
  [-7.2, -2.4, 1.4, 1.1, 2.5], [-5.3, -2.2, 1.2, 1.1, 1.4], [-3.7, -2.1, 1.1, 1.5, 2.0],
  [-7.0, 1.2, 1.2, 1.5, 1.7], [-5.2, 1.1, 1.5, 1.1, 2.3], [-3.4, 1.4, 1.0, 1.3, 1.3],
  [-7.1, 3.8, 1.4, 1.0, 2.1], [-5.1, 3.9, 1.1, 1.4, 1.5], [-3.3, 4.0, 1.3, 1.0, 2.6],
  [3.4, -4.7, 1.2, 1.2, 1.7], [5.2, -4.5, 1.4, 1.0, 2.4], [7.1, -4.6, 1.0, 1.4, 1.5],
  [3.5, -2.0, 1.1, 1.4, 2.2], [5.3, -2.1, 1.5, 1.1, 1.3], [7.2, -2.0, 1.1, 1.5, 2.5],
  [3.4, 1.4, 1.4, 1.1, 1.5], [5.2, 1.3, 1.0, 1.5, 2.2], [7.0, 1.4, 1.3, 1.1, 1.8],
  [3.5, 4.0, 1.1, 1.4, 2.6], [5.3, 3.9, 1.5, 1.0, 1.4], [7.2, 4.0, 1.0, 1.4, 2.1],
].map(([x, z, width, depth, height], index) => ({
  x,
  z,
  width,
  depth,
  height,
  color: colors[index % colors.length],
}))

export function canUseWebGL() {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}
