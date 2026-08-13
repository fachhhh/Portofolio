import type { JourneyEra, JourneyStation } from '../types/journey'

export type JourneyEraPresentationMode = 'expanded' | 'compact' | 'summary'

type EraPresentationInput = {
  eras: readonly JourneyEra[]
  era: JourneyEra
  activeEraId: string
  currentEraId: string
  expandedEraIds: ReadonlySet<string>
  collapsedEraIds: ReadonlySet<string>
}

export function getDefaultExpandedEraIds(eras: readonly JourneyEra[], currentEraId: string): Set<string> {
  if (eras.length <= 4) return new Set(eras.map(era => era.id))
  const ordered = [...eras].sort((left, right) => left.order - right.order)
  if (eras.length <= 7) {
    return new Set(ordered.filter((era, index) => era.id === currentEraId || index === ordered.length - 2).map(era => era.id))
  }
  return new Set(ordered.filter(era => era.id === currentEraId).map(era => era.id))
}

export function getEraPresentationMode({
  eras,
  era,
  activeEraId,
  currentEraId,
  expandedEraIds,
  collapsedEraIds,
}: EraPresentationInput): JourneyEraPresentationMode {
  if (era.id === currentEraId || era.status === 'current') return 'expanded'
  if (expandedEraIds.has(era.id)) return 'expanded'
  if (collapsedEraIds.has(era.id)) return 'compact'
  if (era.id === activeEraId) return 'expanded'
  if (eras.length <= 4) return 'expanded'

  const ordered = [...eras].sort((left, right) => left.order - right.order)
  const eraIndex = ordered.findIndex(candidate => candidate.id === era.id)
  const currentIndex = ordered.findIndex(candidate => candidate.id === currentEraId)
  const archiveDistance = currentIndex >= 0 ? Math.max(0, currentIndex - eraIndex) : ordered.length - 1 - eraIndex

  if (eras.length <= 7) return archiveDistance <= 2 ? 'expanded' : 'compact'
  if (archiveDistance <= 2) return 'compact'
  return 'summary'
}

export function getMajorStations(stations: readonly JourneyStation[]): JourneyStation[] {
  return [...stations].filter(station => station.importance === 'major').sort((left, right) => left.order - right.order)
}

export function getSupportingStations(stations: readonly JourneyStation[]): JourneyStation[] {
  return [...stations].filter(station => station.importance === 'supporting').sort((left, right) => left.order - right.order)
}

export function shouldGroupSupportingStations(stations: readonly JourneyStation[]): boolean {
  const supportingCount = stations.filter(station => station.importance === 'supporting').length
  return supportingCount >= 2 || (stations.length >= 8 && supportingCount > 0)
}
