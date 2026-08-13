import type {
  JourneyArchive,
  JourneyArtifact,
  JourneyAuditIssue,
  JourneyEra,
  JourneyNextRoute,
  JourneySource,
  JourneyStation,
  JourneySubStop,
} from '../../types/journey'

export type JourneyScaleFixture = {
  archive: JourneyArchive
  eras: JourneyEra[]
  stations: JourneyStation[]
  subStops: JourneySubStop[]
  artifacts: JourneyArtifact[]
  nextRoutes: JourneyNextRoute[]
  sources: JourneySource[]
  auditIssues: JourneyAuditIssue[]
}

const pad = (value: number, length = 2) => String(value).padStart(length, '0')
const artifactTypes: JourneyArtifact['type'][] = ['photo', 'screenshot', 'poster', 'document', 'note', 'video-thumbnail', 'portfolio-page', 'placeholder']

function syntheticAsset(label: string, accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="#F4ECD8"/><path d="M0 410L800 90" stroke="${accent}" stroke-width="18"/><rect x="70" y="70" width="660" height="360" fill="none" stroke="#09090B" stroke-width="12"/><text x="400" y="270" text-anchor="middle" font-family="monospace" font-size="38" fill="#09090B">${label}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export function createJourneyScaleFixture(): JourneyScaleFixture {
  const source: JourneySource = {
    id: 'test-fixture-source',
    label: 'TEST FIXTURE SOURCE',
    sourceType: 'placeholder',
    priority: 5,
    description: 'Deterministic development-only structural fixture.',
  }

  const stationSeeds = Array.from({ length: 40 }, (_, stationIndex) => {
    const eraIndex = Math.floor(stationIndex / 4)
    const localIndex = stationIndex % 4
    const id = `test-era-${pad(eraIndex + 1)}-station-${pad(localIndex + 1)}`
    const subStopCount = stationIndex === 0
      ? 10
      : stationIndex <= 4
        ? 5
        : stationIndex <= 12
          ? 3
          : stationIndex <= 35
            ? 2
            : 0
    const artifactCount = stationIndex === 0 ? 20 : stationIndex <= 24 ? 5 : 4
    return { stationIndex, eraIndex, localIndex, id, subStopCount, artifactCount }
  })

  const subStops: JourneySubStop[] = stationSeeds.flatMap(seed => Array.from({ length: seed.subStopCount }, (_, localIndex) => ({
    id: `${seed.id}-sub-stop-${pad(localIndex + 1)}`,
    stationId: seed.id,
    order: localIndex,
    title: `TEST SUB-STOP ${pad(stationSeeds.slice(0, seed.stationIndex).reduce((sum, item) => sum + item.subStopCount, 0) + localIndex + 1, 3)}`,
    period: `TEST PERIOD ${pad(seed.stationIndex + 1)}.${pad(localIndex + 1)}`,
    role: 'TEST STRUCTURAL CONTEXT',
    summary: ['Synthetic development-only sub-stop used for scale verification.'],
    artifactIds: [],
    sourceIds: [source.id],
    verification: 'confirmed' as const,
    contentStatus: 'complete' as const,
    isPublicReady: true,
  })))

  let artifactGlobalIndex = 0
  const artifacts: JourneyArtifact[] = stationSeeds.flatMap(seed => {
    const stationSubStops = subStops.filter(subStop => subStop.stationId === seed.id)
    return Array.from({ length: seed.artifactCount }, (_, localIndex) => {
      artifactGlobalIndex += 1
      const available = localIndex % 3 === 0
      const relatedSubStop = seed.stationIndex === 0
        ? stationSubStops[localIndex % stationSubStops.length]
        : localIndex % 2 === 1
          ? stationSubStops[localIndex % stationSubStops.length]
          : undefined
      const label = `TEST ARTIFACT ${pad(artifactGlobalIndex, 3)}`
      return {
        id: `test-artifact-${pad(artifactGlobalIndex, 3)}`,
        stationId: seed.id,
        subStopId: relatedSubStop?.id,
        order: artifactGlobalIndex - 1,
        type: artifactTypes[(artifactGlobalIndex - 1) % artifactTypes.length],
        src: available ? syntheticAsset(label, ['#9BE51B', '#2F80ED', '#FFC928', '#E933A6'][seed.eraIndex % 4]) : undefined,
        alt: `Synthetic scale verification plate ${pad(artifactGlobalIndex, 3)}`,
        label,
        caption: 'Synthetic development-only artifact used to verify archive scale and layout stability.',
        sourceIds: [source.id],
        assetStatus: available ? 'available' as const : 'placeholder' as const,
        verification: 'confirmed' as const,
        isPublicReady: true,
      }
    })
  })

  const finalSubStops = subStops.map(subStop => ({
    ...subStop,
    artifactIds: artifacts.filter(artifact => artifact.subStopId === subStop.id).map(artifact => artifact.id),
  }))

  const stations: JourneyStation[] = stationSeeds.map(seed => ({
    id: seed.id,
    eraId: `test-era-${pad(seed.eraIndex + 1)}`,
    index: pad(seed.stationIndex),
    order: seed.stationIndex,
    title: seed.stationIndex === 0
      ? 'TEST STATION 01 WITH A LONG STRUCTURAL TITLE FOR RESPONSIVE VERIFICATION'
      : `TEST STATION ${pad(seed.stationIndex + 1)}`,
    subtitle: `TEST ROUTE CONTEXT ${pad(seed.eraIndex + 1)}`,
    period: `TEST PERIOD ${pad(seed.stationIndex + 1)}`,
    category: seed.stationIndex === 39 ? 'current' : seed.stationIndex % 3 === 0 ? 'learning' : 'organization',
    status: seed.stationIndex === 39 ? 'current' : 'completed',
    importance: seed.localIndex < 2 ? 'major' : 'supporting',
    role: 'TEST STRUCTURAL ROLE',
    summary: ['Synthetic development-only station. It does not represent real chronology.'],
    happened: ['Synthetic setting paragraph for deterministic scale verification.'],
    contribution: ['Synthetic work paragraph for deterministic scale verification.', 'Second synthetic paragraph verifies reasonable multi-paragraph story flow.'],
    shift: ['Synthetic shift paragraph for deterministic scale verification.'],
    outputs: ['Synthetic archive output for deterministic scale verification.'],
    subStopIds: finalSubStops.filter(subStop => subStop.stationId === seed.id).map(subStop => subStop.id),
    artifactIds: artifacts.filter(artifact => artifact.stationId === seed.id && !artifact.subStopId).map(artifact => artifact.id),
    relatedProjectIds: [],
    routeLane: (['left', 'center', 'right', 'center'] as const)[seed.localIndex],
    accent: (['green', 'blue', 'pink', 'red'] as const)[seed.eraIndex % 4],
    sourceIds: [source.id],
    verification: 'confirmed',
    contentStatus: 'complete',
    isPublicReady: true,
  }))

  const eras: JourneyEra[] = Array.from({ length: 10 }, (_, eraIndex) => {
    const id = `test-era-${pad(eraIndex + 1)}`
    return {
      id,
      index: pad(eraIndex),
      order: eraIndex,
      title: eraIndex === 2
        ? 'TEST ERA 03 WITH AN INTENTIONALLY LONG ARCHIVE TITLE'
        : `TEST ERA ${pad(eraIndex + 1)}`,
      subtitle: 'SYNTHETIC SCALE VERIFICATION REGION',
      period: `TEST ERA PERIOD ${pad(eraIndex + 1)}`,
      summary: ['Synthetic development-only era used to verify archive compression behavior.'],
      status: eraIndex === 9 ? 'current' : 'completed',
      accent: (['green', 'blue', 'pink', 'red', 'yellow'] as const)[eraIndex % 5],
      stationIds: stations.filter(station => station.eraId === id).map(station => station.id),
      sourceIds: [source.id],
      verification: 'confirmed',
      contentStatus: 'complete',
    }
  })

  const nextRoute: JourneyNextRoute = {
    id: 'test-next-route',
    title: 'NEXT ROUTE',
    subtitle: 'TEST DESTINATION NOT FIXED',
    summary: ['Synthetic development-only terminal.'],
    interests: ['TEST DIRECTION'],
    sourceIds: [source.id],
    verification: 'confirmed',
  }

  return {
    archive: {
      version: 'test-scale-1',
      eraIds: eras.map(era => era.id),
      currentEraId: eras[9].id,
      currentStationId: stations[39].id,
      nextRouteId: nextRoute.id,
      lastReviewed: '2026-01-01',
    },
    eras,
    stations,
    subStops: finalSubStops,
    artifacts,
    nextRoutes: [nextRoute],
    sources: [source],
    auditIssues: [],
  }
}
