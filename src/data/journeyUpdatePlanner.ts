import type {
  JourneyArtifact,
  JourneyArtifactType,
  JourneyEra,
  JourneyNextRoute,
  JourneyStation,
  JourneySubStop,
} from '../types/journey'

export type JourneyUpdateKind =
  | 'add-station'
  | 'add-era'
  | 'add-sub-stop'
  | 'add-artifact'
  | 'move-current-station'
  | 'complete-current-station'

export type JourneyUpdateDraft = {
  kind: JourneyUpdateKind
  targetEraId?: string
  targetStationId?: string
  targetSubStopId?: string
  proposedEraId?: string
  proposedStationId?: string
  proposedSubStopId?: string
  proposedArtifactId?: string
  proposedPeriod?: string
  category?: JourneyStation['category']
  organization?: string
  role?: string
  artifactType?: JourneyArtifactType
  artifactSrc?: string
  artifactAlt?: string
  artifactCaption?: string
  makeCurrent?: boolean
  completePreviousCurrent?: boolean
  confirmedRealEntry?: boolean
  speculative?: boolean
}

export type JourneyUpdatePlan = {
  isValid: boolean
  previousCurrentStationId: string | null
  actions: string[]
  warnings: string[]
  blockingIssues: string[]
}

export type JourneyUpdateSnapshot = {
  eras: readonly JourneyEra[]
  stations: readonly JourneyStation[]
  subStops: readonly JourneySubStop[]
  artifacts: readonly JourneyArtifact[]
  nextRoutes: readonly JourneyNextRoute[]
}

export function buildJourneyUpdatePlan(snapshot: JourneyUpdateSnapshot, draft: JourneyUpdateDraft): JourneyUpdatePlan {
  const actions: string[] = []
  const warnings: string[] = []
  const blockingIssues: string[] = []
  const currentEras = snapshot.eras.filter(era => era.status === 'current')
  const currentStations = snapshot.stations.filter(station => station.status === 'current')
  const previousCurrentStationId = currentStations[0]?.id ?? null
  const allIds = new Set([
    ...snapshot.eras.map(item => item.id),
    ...snapshot.stations.map(item => item.id),
    ...snapshot.subStops.map(item => item.id),
    ...snapshot.artifacts.map(item => item.id),
    ...snapshot.nextRoutes.map(item => item.id),
  ])

  if (currentEras.length !== 1) blockingIssues.push(`Archive must begin with exactly one current era; found ${currentEras.length}.`)
  if (currentStations.length !== 1) blockingIssues.push(`Archive must begin with exactly one current station; found ${currentStations.length}.`)
  if (snapshot.nextRoutes.length !== 1) blockingIssues.push(`Archive must preserve exactly one NEXT ROUTE; found ${snapshot.nextRoutes.length}.`)
  if (draft.speculative || /planned|aspirational|someday/i.test(draft.proposedPeriod ?? '')) {
    blockingIssues.push('Speculative future history cannot be inserted into the production archive.')
  }

  const requireUniqueId = (id: string | undefined, label: string) => {
    if (!id) blockingIssues.push(`${label} requires a stable proposed ID.`)
    else if (allIds.has(id)) blockingIssues.push(`${label} ID already exists: ${id}.`)
  }
  const requirePeriod = () => {
    if (!draft.proposedPeriod?.trim()) blockingIssues.push('A confirmed period is required.')
  }
  const planCurrentMove = (nextStationId: string | undefined) => {
    if (!nextStationId) blockingIssues.push('A target current station is required.')
    if (nextStationId && nextStationId !== previousCurrentStationId) {
      warnings.push(`Previous current station is ${previousCurrentStationId ?? 'missing'}.`)
      if (!draft.completePreviousCurrent) blockingIssues.push('Explicitly complete or intentionally revise the previous current station before moving current status.')
      else if (draft.kind !== 'complete-current-station') actions.push(`Mark ${previousCurrentStationId} completed with a confirmed final period.`)
      actions.push(`Move current station pointer to ${nextStationId}.`)
    }
    const existingTarget = snapshot.stations.find(station => station.id === nextStationId)
    const targetEraId = existingTarget?.eraId ?? draft.targetEraId
    if (targetEraId && targetEraId !== currentEras[0]?.id) {
      warnings.push(`Target station belongs to ${targetEraId}; moving current status requires an explicit current-era transfer.`)
      actions.push(`Complete ${currentEras[0]?.id ?? 'the previous current era'} and mark ${targetEraId} as the single current era.`)
    } else actions.push('Preserve the single current era around the target station.')
  }

  switch (draft.kind) {
    case 'add-station': {
      requireUniqueId(draft.proposedStationId, 'Station')
      requirePeriod()
      if (!draft.targetEraId || !snapshot.eras.some(era => era.id === draft.targetEraId)) blockingIssues.push('Station requires a valid target era.')
      if (draft.category === 'internship' && (!draft.organization || !draft.role)) blockingIssues.push('A real internship requires confirmed organization and role.')
      actions.push(`Add the station to ${draft.targetEraId ?? 'a verified era'} in deterministic chronological order.`)
      if (draft.makeCurrent) planCurrentMove(draft.proposedStationId)
      else actions.push('Preserve the existing current era and current station.')
      break
    }
    case 'add-era': {
      requireUniqueId(draft.proposedEraId, 'Era')
      requirePeriod()
      if (!draft.confirmedRealEntry) blockingIssues.push('A new era requires a confirmed real life phase before public use.')
      actions.push('Add at least one verified station before the era becomes public-ready.')
      actions.push('Assign a unique deterministic era order.')
      if (draft.makeCurrent) {
        warnings.push(`Previous current era is ${currentEras[0]?.id ?? 'missing'}.`)
        actions.push('Complete the previous current era and keep exactly one current era.')
      } else actions.push('Preserve the existing current era.')
      break
    }
    case 'add-sub-stop': {
      requireUniqueId(draft.proposedSubStopId, 'Sub-stop')
      if (!draft.targetStationId || !snapshot.stations.some(station => station.id === draft.targetStationId)) blockingIssues.push('Sub-stop requires a valid target station.')
      actions.push('Insert the sub-stop in deterministic order under its verified station.')
      break
    }
    case 'add-artifact': {
      requireUniqueId(draft.proposedArtifactId, 'Artifact')
      const validOwner = snapshot.stations.some(station => station.id === draft.targetStationId)
        || snapshot.subStops.some(subStop => subStop.id === draft.targetSubStopId)
      if (!validOwner) blockingIssues.push('Artifact requires a valid station or sub-stop owner.')
      if (!draft.artifactType) blockingIssues.push('Artifact type is required.')
      if (!draft.artifactAlt?.trim()) blockingIssues.push('Artifact alt text is required.')
      if (!draft.artifactCaption?.trim()) blockingIssues.push('Artifact caption is required.')
      if (!draft.artifactSrc?.trim()) blockingIssues.push('Artifact requires a stable exported asset source.')
      actions.push('Assign deterministic artifact order and verify object-fit at all breakpoints.')
      break
    }
    case 'move-current-station': {
      if (!snapshot.stations.some(station => station.id === draft.proposedStationId)) blockingIssues.push('Current station target must already exist.')
      planCurrentMove(draft.proposedStationId)
      break
    }
    case 'complete-current-station': {
      requirePeriod()
      actions.push(`Complete ${previousCurrentStationId ?? 'the current station'} using the confirmed final period.`)
      if (!draft.proposedStationId) blockingIssues.push('Completing the current station requires an explicit replacement current station.')
      else planCurrentMove(draft.proposedStationId)
      break
    }
  }

  actions.push('Keep the single NEXT ROUTE final and informational.')
  return { isValid: blockingIssues.length === 0, previousCurrentStationId, actions, warnings, blockingIssues }
}
