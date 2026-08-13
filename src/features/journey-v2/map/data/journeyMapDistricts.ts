import type { JourneyMapDistrict } from '../types/journeyMap'

export const journeyMapDistricts = [
  { id: 'campus-quarter', label: 'CAMPUS QUARTER', shortLabel: 'CAMPUS', center: { x: -5.2, z: -2.9 }, size: { width: 7.1, depth: 5.1 }, elevation: 0.34, accent: 'blue', buildingDensity: 'medium' },
  { id: 'creative-block', label: 'CREATIVE BLOCK', shortLabel: 'CREATIVE', center: { x: -4.0, z: 3.6 }, size: { width: 8.5, depth: 4.8 }, elevation: 0.48, accent: 'red', buildingDensity: 'high' },
  { id: 'data-lab', label: 'DATA LAB', shortLabel: 'DATA', center: { x: 1.9, z: -2.8 }, size: { width: 5.0, depth: 5.0 }, elevation: 0.4, accent: 'green', buildingDensity: 'medium' },
  { id: 'systems-yard', label: 'SYSTEMS YARD', shortLabel: 'SYSTEMS', center: { x: 5.0, z: 2.7 }, size: { width: 7.2, depth: 5.8 }, elevation: 0.58, accent: 'yellow', buildingDensity: 'high' },
  { id: 'unmapped-edge', label: 'UNMAPPED EDGE', shortLabel: 'EDGE', center: { x: 6.7, z: -4.0 }, size: { width: 4.3, depth: 2.9 }, elevation: 0.28, accent: 'blue', buildingDensity: 'low' },
] as const satisfies readonly JourneyMapDistrict[]
