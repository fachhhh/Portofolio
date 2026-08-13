import {
  journeyArchive,
  journeyArtifacts,
  journeyAuditIssues,
  journeyEras,
  journeyNextRoute,
  journeyStations,
  journeySubStops,
} from './journey'
import { journeySources } from './journeySources'
import type { JourneyArtifact, JourneyEra, JourneySource, JourneyStation, JourneySubStop } from '../types/journey'

const byOrder = <T extends { order: number }>(left: T, right: T) => left.order - right.order

export function getJourneyErasInOrder(): JourneyEra[] {
  return [...journeyEras].sort(byOrder)
}

export function getJourneyStationsInOrder(): JourneyStation[] {
  return [...journeyStations].sort(byOrder)
}

export function getStationsByEraId(eraId: string): JourneyStation[] {
  return journeyStations.filter(station => station.eraId === eraId).sort(byOrder)
}

export function getMajorStationsByEraId(eraId: string): JourneyStation[] {
  return getStationsByEraId(eraId).filter(station => station.importance === 'major')
}

export function getSubStopsByStationId(stationId: string): JourneySubStop[] {
  return journeySubStops.filter(subStop => subStop.stationId === stationId).sort(byOrder)
}

export function getArtifactsByStationId(stationId: string): JourneyArtifact[] {
  const station = journeyStations.find(candidate => candidate.id === stationId)
  if (!station) return []
  const artifactIds = new Set(station.artifactIds)
  return journeyArtifacts
    .filter(artifact => artifact.stationId === stationId || artifactIds.has(artifact.id))
    .sort(byOrder)
}

export function getArtifactsBySubStopId(subStopId: string): JourneyArtifact[] {
  const subStop = journeySubStops.find(candidate => candidate.id === subStopId)
  if (!subStop) return []
  const artifactIds = new Set(subStop.artifactIds)
  return journeyArtifacts
    .filter(artifact => artifact.subStopId === subStopId || artifactIds.has(artifact.id))
    .sort(byOrder)
}

export function getDistrictArtifactsByStationId(stationId: string): JourneyArtifact[] {
  const station = journeyStations.find(candidate => candidate.id === stationId)
  if (!station) return []

  const subStops = getSubStopsByStationId(stationId)
  const subStopIds = new Set(subStops.map(subStop => subStop.id))
  const referencedIds = new Set([
    ...station.artifactIds,
    ...subStops.flatMap(subStop => subStop.artifactIds),
  ])
  const subStopOrder = new Map(subStops.map(subStop => [subStop.id, subStop.order]))

  return journeyArtifacts
    .filter(artifact => artifact.verification !== 'needs-confirmation')
    .filter(artifact => (
      artifact.stationId === stationId
      || Boolean(artifact.subStopId && subStopIds.has(artifact.subStopId))
      || referencedIds.has(artifact.id)
    ))
    .sort((left, right) => (
      left.order - right.order
      || (subStopOrder.get(left.subStopId ?? '') ?? Number.MAX_SAFE_INTEGER)
        - (subStopOrder.get(right.subStopId ?? '') ?? Number.MAX_SAFE_INTEGER)
      || left.id.localeCompare(right.id)
    ))
    .filter((artifact, index, artifacts) => artifacts.findIndex(candidate => candidate.id === artifact.id) === index)
}

export function getCurrentJourneyEra(): JourneyEra | undefined {
  return journeyEras.find(era => era.id === journeyArchive.currentEraId)
}

export function getCurrentJourneyStation(): JourneyStation | undefined {
  return journeyStations.find(station => station.id === journeyArchive.currentStationId)
}

export function getNextRoute() {
  return journeyNextRoute.id === journeyArchive.nextRouteId ? journeyNextRoute : undefined
}

export function getPendingJourneyAuditIssues() {
  return journeyAuditIssues.filter(issue => issue.status === 'open')
}

export function getJourneySourceById(sourceId: string): JourneySource | undefined {
  return journeySources.find(source => source.id === sourceId)
}

export function getJourneySourcesInPriorityOrder(): JourneySource[] {
  return [...journeySources].sort((left, right) => left.priority - right.priority)
}

export function getHighestPriorityJourneySource(sourceIds: string[]): JourneySource | undefined {
  return sourceIds
    .map(getJourneySourceById)
    .filter((source): source is JourneySource => Boolean(source))
    .sort((left, right) => left.priority - right.priority)[0]
}
