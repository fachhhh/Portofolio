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
import type {
  JourneyArchive,
  JourneyArtifact,
  JourneyAuditIssue,
  JourneyEra,
  JourneyNextRoute,
  JourneySource,
  JourneyStation,
  JourneySubStop,
} from '../types/journey'

export type JourneyValidationIssue = {
  code: string
  message: string
  severity: 'error' | 'warning'
}

export type JourneyValidationResult = {
  isValid: boolean
  errors: JourneyValidationIssue[]
  warnings: JourneyValidationIssue[]
}

export type JourneyValidationInput = {
  profile?: 'production' | 'synthetic-scale'
  archive: JourneyArchive
  eras: readonly JourneyEra[]
  stations: readonly JourneyStation[]
  subStops: readonly JourneySubStop[]
  artifacts: readonly JourneyArtifact[]
  nextRoutes: readonly JourneyNextRoute[]
  sources: readonly JourneySource[]
  auditIssues: readonly JourneyAuditIssue[]
}

const defaultInput: JourneyValidationInput = {
  archive: journeyArchive,
  eras: journeyEras,
  stations: journeyStations,
  subStops: journeySubStops,
  artifacts: journeyArtifacts,
  nextRoutes: [journeyNextRoute],
  sources: journeySources,
  auditIssues: journeyAuditIssues,
}

export function validateJourneyData(input: JourneyValidationInput = defaultInput): JourneyValidationResult {
  const errors: JourneyValidationIssue[] = []
  const warnings: JourneyValidationIssue[] = []
  const error = (code: string, message: string) => errors.push({ code, message, severity: 'error' })
  const warning = (code: string, message: string) => warnings.push({ code, message, severity: 'warning' })
  const profile = input.profile ?? 'production'

  const duplicateIds = (items: readonly { id: string }[], label: string) => {
    const seen = new Set<string>()
    items.forEach(item => {
      if (seen.has(item.id)) error(`DUPLICATE_${label}_ID`, `Duplicate ${label.toLowerCase()} ID: ${item.id}`)
      seen.add(item.id)
    })
  }

  duplicateIds(input.eras, 'ERA')
  duplicateIds(input.stations, 'STATION')
  duplicateIds(input.subStops, 'SUB_STOP')
  duplicateIds(input.artifacts, 'ARTIFACT')
  duplicateIds(input.nextRoutes, 'NEXT_ROUTE')
  duplicateIds(input.sources, 'SOURCE')

  const eraIds = new Set(input.eras.map(era => era.id))
  const stationIds = new Set(input.stations.map(station => station.id))
  const subStopIds = new Set(input.subStops.map(subStop => subStop.id))
  const artifactIds = new Set(input.artifacts.map(artifact => artifact.id))
  const sourceIds = new Set(input.sources.map(source => source.id))

  const checkSources = (owner: string, ids: readonly string[]) => {
    if (ids.length === 0) error('MISSING_SOURCE_REFERENCE', `${owner} has no source references.`)
    ids.forEach(id => {
      if (!sourceIds.has(id)) error('UNREGISTERED_SOURCE_ID', `${owner} references unregistered source: ${id}`)
    })
  }

  input.eras.forEach(era => checkSources(`Era ${era.id}`, era.sourceIds))
  input.stations.forEach(station => checkSources(`Station ${station.id}`, station.sourceIds))
  input.subStops.forEach(subStop => checkSources(`Sub-stop ${subStop.id}`, subStop.sourceIds))
  input.artifacts.forEach(artifact => checkSources(`Artifact ${artifact.id}`, artifact.sourceIds))
  input.nextRoutes.forEach(nextRoute => checkSources(`NEXT ROUTE ${nextRoute.id}`, nextRoute.sourceIds))
  input.auditIssues.forEach(issue => checkSources(`Audit issue ${issue.id}`, issue.relatedSourceIds))

  input.archive.eraIds.forEach(id => {
    if (!eraIds.has(id)) error('MISSING_ARCHIVE_ERA', `Archive references missing era: ${id}`)
  })
  input.eras.forEach(era => {
    if (era.stationIds.length === 0) error('EMPTY_ERA', `Era ${era.id} must contain at least one station.`)
    era.stationIds.forEach(id => {
      if (!stationIds.has(id)) error('MISSING_ERA_STATION', `Era ${era.id} references missing station: ${id}`)
    })
  })
  input.stations.forEach(station => {
    if (!eraIds.has(station.eraId)) error('MISSING_STATION_ERA', `Station ${station.id} references missing era: ${station.eraId}`)
    station.subStopIds.forEach(id => {
      if (!subStopIds.has(id)) error('MISSING_STATION_SUB_STOP', `Station ${station.id} references missing sub-stop: ${id}`)
    })
    station.artifactIds.forEach(id => {
      if (!artifactIds.has(id)) error('BROKEN_STATION_ARTIFACT', `Station ${station.id} references missing artifact: ${id}`)
    })
  })
  input.subStops.forEach(subStop => {
    if (!stationIds.has(subStop.stationId)) error('MISSING_SUB_STOP_STATION', `Sub-stop ${subStop.id} references missing station: ${subStop.stationId}`)
    subStop.artifactIds.forEach(id => {
      if (!artifactIds.has(id)) error('BROKEN_SUB_STOP_ARTIFACT', `Sub-stop ${subStop.id} references missing artifact: ${id}`)
    })
  })
  input.artifacts.forEach(artifact => {
    if (artifact.stationId && !stationIds.has(artifact.stationId)) error('MISSING_ARTIFACT_STATION', `Artifact ${artifact.id} references missing station: ${artifact.stationId}`)
    if (artifact.subStopId && !subStopIds.has(artifact.subStopId)) error('MISSING_ARTIFACT_SUB_STOP', `Artifact ${artifact.id} references missing sub-stop: ${artifact.subStopId}`)
  })

  const currentEras = input.eras.filter(era => era.status === 'current')
  const currentStations = input.stations.filter(station => station.status === 'current')
  if (currentEras.length !== 1) error('CURRENT_ERA_COUNT', `Expected exactly one current era; found ${currentEras.length}.`)
  if (currentStations.length === 0) error('NO_CURRENT_STATION', 'No current station exists.')
  if (currentStations.length > 1) error('MULTIPLE_CURRENT_STATIONS', `Expected exactly one current station; found ${currentStations.length}.`)
  if (!eraIds.has(input.archive.currentEraId)) error('MISSING_CURRENT_ERA', `Archive current era does not exist: ${input.archive.currentEraId}`)
  if (!stationIds.has(input.archive.currentStationId)) error('MISSING_CURRENT_STATION', `Archive current station does not exist: ${input.archive.currentStationId}`)
  if (currentEras.length === 1 && currentEras[0].id !== input.archive.currentEraId) {
    error('CURRENT_ERA_POINTER_MISMATCH', 'Archive currentEraId does not match the era marked current.')
  }
  if (currentStations.length === 1 && currentStations[0].id !== input.archive.currentStationId) {
    error('CURRENT_STATION_POINTER_MISMATCH', 'Archive currentStationId does not match the station marked current.')
  }

  const currentStation = input.stations.find(station => station.id === input.archive.currentStationId)
  if (currentStation && currentStation.eraId !== input.archive.currentEraId) {
    error('CURRENT_STATION_OUTSIDE_CURRENT_ERA', `Current station ${currentStation.id} is outside current era ${input.archive.currentEraId}.`)
  }

  if (input.nextRoutes.length === 0) error('MISSING_NEXT_ROUTE', 'NEXT ROUTE is missing.')
  if (input.nextRoutes.length > 1) error('MULTIPLE_NEXT_ROUTES', `Expected one NEXT ROUTE; found ${input.nextRoutes.length}.`)
  const nextRoute = input.nextRoutes[0]
  if (nextRoute && nextRoute.id !== input.archive.nextRouteId) error('NEXT_ROUTE_ARCHIVE_MISMATCH', 'Archive nextRouteId does not resolve to the registered NEXT ROUTE.')
  if (input.stations.some(station => station.id === input.archive.nextRouteId || station.title === 'NEXT ROUTE')) {
    error('NEXT_ROUTE_COMPLETED_EVENT', 'NEXT ROUTE must not be represented as a completed or current station.')
  }

  const checkOrdered = (items: readonly { id: string; order: number }[], label: string) => {
    const seenOrders = new Set<number>()
    items.forEach(item => {
      if (!Number.isInteger(item.order) || item.order < 0) error('INVALID_ORDERING', `${label} ${item.id} has invalid order ${item.order}.`)
      if (seenOrders.has(item.order)) error('INVALID_ORDERING', `${label} order ${item.order} is duplicated.`)
      seenOrders.add(item.order)
    })
  }
  checkOrdered(input.eras, 'Era')
  input.eras.forEach(era => checkOrdered(input.stations.filter(station => station.eraId === era.id), `Station in ${era.id}`))
  checkOrdered(input.artifacts, 'Artifact')
  input.stations.forEach(station => checkOrdered(input.subStops.filter(subStop => subStop.stationId === station.id), `Sub-stop in ${station.id}`))

  const orderedEraIds = [...input.eras].sort((left, right) => left.order - right.order).map(era => era.id)
  if (orderedEraIds.join('|') !== input.archive.eraIds.join('|')) error('INVALID_ARCHIVE_ORDER', 'Archive eraIds do not match deterministic era order.')
  input.eras.forEach(era => {
    const orderedStationIds = input.stations.filter(station => station.eraId === era.id).sort((left, right) => left.order - right.order).map(station => station.id)
    if (orderedStationIds.join('|') !== era.stationIds.join('|')) error('INVALID_ERA_STATION_ORDER', `Era ${era.id} stationIds do not match station order.`)
  })
  input.stations.forEach(station => {
    const orderedSubStopIds = input.subStops.filter(subStop => subStop.stationId === station.id).sort((left, right) => left.order - right.order).map(subStop => subStop.id)
    if (orderedSubStopIds.join('|') !== station.subStopIds.join('|')) error('INVALID_STATION_SUB_STOP_ORDER', `Station ${station.id} subStopIds do not match sub-stop order.`)
  })

  if (profile === 'production') {
    input.stations.forEach(station => {
      const startYear = Number(station.period.match(/\b(20\d{2})\b/)?.[1])
      if (startYear > 2026) error('SPECULATIVE_FUTURE_STATION', `Station ${station.id} begins after the confirmed current route.`)
    })
    const publicText = JSON.stringify({ eras: input.eras, stations: input.stations, subStops: input.subStops, artifacts: input.artifacts, nextRoutes: input.nextRoutes })
    if (/test-(?:era|station|artifact)|TEST (?:ERA|STATION|SUB-STOP|ARTIFACT)/i.test(publicText)) {
      error('SYNTHETIC_DATA_IN_PRODUCTION', 'Synthetic scale fixture content must not enter production Journey data.')
    }
  }

  const requiredLabels: Array<[string, string | undefined]> = [
    ...input.eras.flatMap(era => [[`Era ${era.id} title`, era.title], [`Era ${era.id} subtitle`, era.subtitle], [`Era ${era.id} period`, era.period]] as Array<[string, string]>),
    ...input.stations.flatMap(station => [[`Station ${station.id} title`, station.title], [`Station ${station.id} subtitle`, station.subtitle], [`Station ${station.id} period`, station.period]] as Array<[string, string]>),
    ...input.subStops.map(subStop => [`Sub-stop ${subStop.id} title`, subStop.title] as [string, string]),
    ...input.artifacts.flatMap(artifact => [[`Artifact ${artifact.id} alt`, artifact.alt], [`Artifact ${artifact.id} label`, artifact.label], [`Artifact ${artifact.id} caption`, artifact.caption]] as Array<[string, string]>),
    ...input.nextRoutes.flatMap(route => [[`NEXT ROUTE ${route.id} title`, route.title], [`NEXT ROUTE ${route.id} subtitle`, route.subtitle]] as Array<[string, string]>),
  ]
  requiredLabels.forEach(([label, value]) => {
    if (!value?.trim()) error('EMPTY_REQUIRED_LABEL', `${label} is empty.`)
  })

  input.stations.forEach(station => {
    if (station.isPublicReady && station.verification === 'needs-confirmation') error('UNVERIFIED_PUBLIC_ITEM', `Station ${station.id} is public-ready but needs confirmation.`)
  })
  input.subStops.forEach(subStop => {
    if (subStop.isPublicReady && subStop.verification === 'needs-confirmation') error('UNVERIFIED_PUBLIC_ITEM', `Sub-stop ${subStop.id} is public-ready but needs confirmation.`)
  })
  input.artifacts.forEach(artifact => {
    if (artifact.isPublicReady && artifact.verification === 'needs-confirmation') error('UNVERIFIED_PUBLIC_ITEM', `Artifact ${artifact.id} is public-ready but needs confirmation.`)
    if (artifact.assetStatus === 'available' && !artifact.src) error('AVAILABLE_ASSET_WITHOUT_SRC', `Available artifact ${artifact.id} has no src.`)
    if (artifact.assetStatus === 'awaiting-export' && artifact.src) error('AWAITING_EXPORT_WITH_SRC', `Awaiting-export artifact ${artifact.id} must not reference a provisional path.`)
    if (artifact.assetStatus === 'awaiting-export') warning('ARTIFACT_AWAITING_EXPORT', `${artifact.label} is awaiting export.`)
  })

  if (profile === 'production') {
    const betisVpic = input.stations.find(station => station.id === 'leading-visual-direction')
    if (!betisVpic || betisVpic.period !== 'October 2024 \u2014 April 2026') error('BETIS_VPIC_DATE', 'BETIS VPIC must use October 2024 through April 2026.')
    if (betisVpic?.period.toLowerCase().includes('present')) error('BETIS_VPIC_PRESENT', 'BETIS VPIC must not use Present.')

    const bemStaff = input.subStops.find(subStop => subStop.id === 'bem-media-bureau-staff')
    if (!bemStaff || bemStaff.period !== 'June 2024 \u2014 March 2025') error('BEM_STAFF_DATE', 'BEM Media Bureau Staff must use June 2024 through March 2025.')

    const university = input.stations.find(station => station.id === 'entering-computer-science')
    const universityCopy = university?.summary.join(' ').toLowerCase() ?? ''
    if (!university || !universityCopy.includes('still in progress') || /\bgraduate\b/i.test(university.role ?? '')) {
      error('UI_DEGREE_COMPLETION', 'Universitas Indonesia must remain an undergraduate degree in progress through 2027.')
    }

    if (currentStations.length === 1 && (currentStations[0].id !== 'data-systems-interfaces' || currentStations[0].title !== 'DATA, SYSTEMS + INTERFACES')) {
      error('CURRENT_STATION_IDENTITY', 'The only current station must be DATA, SYSTEMS + INTERFACES.')
    }
  }

  const privateFieldPattern = /^(address|streetAddress|phone|phoneNumber|housing|cluster|homeLocation)$/i
  const contactValuePattern = /\b(?:\+62|0)8\d{7,13}\b/
  const inspectPrivacy = (value: unknown, path = 'journey') => {
    if (Array.isArray(value)) {
      value.forEach((entry, index) => inspectPrivacy(entry, `${path}[${index}]`))
      return
    }
    if (value && typeof value === 'object') {
      Object.entries(value).forEach(([key, entry]) => {
        if (privateFieldPattern.test(key)) error('PRIVATE_FIELD_PRESENT', `Private contact field exists at ${path}.${key}.`)
        inspectPrivacy(entry, `${path}.${key}`)
      })
      return
    }
    if (typeof value === 'string' && contactValuePattern.test(value.replace(/[\s()-]/g, ''))) {
      error('PRIVATE_CONTACT_VALUE', `Private contact-like value exists at ${path}.`)
    }
  }
  inspectPrivacy({ archive: input.archive, eras: input.eras, stations: input.stations, subStops: input.subStops, artifacts: input.artifacts, nextRoutes: input.nextRoutes })

  input.auditIssues.filter(issue => issue.status === 'open').forEach(issue => {
    warning('OPEN_AUDIT_ISSUE', `${issue.subject}: ${issue.question}`)
  })

  return { isValid: errors.length === 0, errors, warnings }
}
