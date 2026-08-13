import { useEffect, useMemo, type RefObject } from 'react'
import { getDistrictArtifactsByStationId, getSubStopsByStationId } from '../../data/journeySelectors'
import type { JourneyArtifact, JourneyEra, JourneyStation, JourneySubStop } from '../../types/journey'
import JourneyArtifactGallery from './JourneyArtifactGallery'
import type { JourneyDistrictArtifact } from './JourneyArtifactPlate'
import JourneyDistrictClosing from './JourneyDistrictClosing'
import JourneyDistrictHeader from './JourneyDistrictHeader'
import JourneyDistrictHero from './JourneyDistrictHero'
import JourneyPhotoStory from './JourneyPhotoStory'
import JourneyRelatedQuests from './JourneyRelatedQuests'
import { getPublicJourneyStoryLines } from './JourneyStationStory'

type JourneyChapterDistrictProps = {
  era: JourneyEra
  station: JourneyStation
  activeSubStopId: string | null
  activeArtifactId: string | null
  onActiveArtifactChange: (artifactId: string) => void
  onBackToStation: () => void
  onBackToRegion: () => void
  scrollRootRef: RefObject<HTMLElement | null>
  reducedMotion: boolean
  subStopsOverride?: readonly JourneySubStop[]
  artifactsOverride?: readonly JourneyArtifact[]
}

const movementSources = [
  { label: 'THE SETTING / FIELD NOTE', field: 'happened' },
  { label: 'THE WORK / FIELD NOTE', field: 'contribution' },
  { label: 'THE SHIFT / FIELD NOTE', field: 'shift' },
  { label: 'WHAT REMAINS / FIELD NOTE', field: 'outputs' },
] as const

function resolveArtifactSubStop(artifact: JourneyArtifact, subStops: JourneySubStop[]) {
  return subStops.find(subStop => subStop.id === artifact.subStopId || subStop.artifactIds.includes(artifact.id))
}

// Future exports live under src/assets/journey/<era>/<station>; journey.ts remains the only src registry.
function buildDistrictArtifacts(
  station: JourneyStation,
  subStops: JourneySubStop[],
  artifactsOverride?: readonly JourneyArtifact[],
): JourneyDistrictArtifact[] {
  const subStopIds = new Set(subStops.map(subStop => subStop.id))
  const referencedIds = new Set([...station.artifactIds, ...subStops.flatMap(subStop => subStop.artifactIds)])
  const sourceArtifacts = artifactsOverride
    ? artifactsOverride
      .filter(artifact => artifact.verification !== 'needs-confirmation')
      .filter(artifact => artifact.stationId === station.id || Boolean(artifact.subStopId && subStopIds.has(artifact.subStopId)) || referencedIds.has(artifact.id))
      .sort((left, right) => left.order - right.order || left.id.localeCompare(right.id))
      .filter((artifact, index, artifacts) => artifacts.findIndex(candidate => candidate.id === artifact.id) === index)
    : getDistrictArtifactsByStationId(station.id)
  const registered = sourceArtifacts.map((artifact, index) => ({
    ...artifact,
    districtOrder: index,
    generated: !(artifact.src && artifact.assetStatus === 'available' && artifact.isPublicReady),
    publicCaption: artifact.isPublicReady
      ? artifact.caption
      : 'Visual material for this route record is awaiting export.',
    publicStatus: artifact.assetStatus === 'available' && artifact.isPublicReady
      ? 'ARCHIVE MATERIAL AVAILABLE'
      : 'VISUAL MATERIAL AWAITING EXPORT',
    relatedSubStop: resolveArtifactSubStop(artifact, subStops),
  }))

  const artifacts: JourneyDistrictArtifact[] = [...registered]
  subStops.forEach(subStop => {
    if (artifacts.some(artifact => artifact.relatedSubStop?.id === subStop.id)) return
    artifacts.push({
      id: `district-${station.id}-${subStop.id}`,
      stationId: station.id,
      subStopId: subStop.id,
      order: 100 + subStop.order,
      districtOrder: artifacts.length,
      type: 'placeholder',
      alt: '',
      label: `${subStop.title} / ARCHIVE PLATE`,
      caption: '',
      publicCaption: 'This sub-stop archive is partially documented.',
      publicStatus: 'CHAPTER DOCUMENTATION IN PROGRESS',
      sourceIds: [],
      assetStatus: 'placeholder',
      verification: 'placeholder',
      isPublicReady: true,
      generated: true,
      relatedSubStop: subStop,
    })
  })

  let movementIndex = 0
  while (artifacts.length < 4) {
    const movement = movementSources[movementIndex % movementSources.length]
    const publicLines = getPublicJourneyStoryLines(station[movement.field])
    artifacts.push({
      id: `district-${station.id}-movement-${movementIndex + 1}`,
      stationId: station.id,
      order: 200 + movementIndex,
      districtOrder: artifacts.length,
      type: 'placeholder',
      alt: '',
      label: movement.label,
      caption: '',
      publicCaption: publicLines[0] ?? 'Chapter documentation is in progress.',
      publicStatus: 'CHAPTER DOCUMENTATION IN PROGRESS',
      sourceIds: [],
      assetStatus: 'placeholder',
      verification: 'placeholder',
      isPublicReady: true,
      generated: true,
    })
    movementIndex += 1
  }

  return artifacts.map((artifact, index) => ({ ...artifact, districtOrder: index }))
}

export default function JourneyChapterDistrict({
  era,
  station,
  activeSubStopId,
  activeArtifactId,
  onActiveArtifactChange,
  onBackToStation,
  onBackToRegion,
  scrollRootRef,
  reducedMotion,
  subStopsOverride,
  artifactsOverride,
}: JourneyChapterDistrictProps) {
  const subStops = useMemo(() => subStopsOverride
    ? [...subStopsOverride].filter(subStop => subStop.stationId === station.id).sort((left, right) => left.order - right.order)
    : getSubStopsByStationId(station.id), [station.id, subStopsOverride])
  const artifacts = useMemo(() => buildDistrictArtifacts(station, subStops, artifactsOverride), [artifactsOverride, station, subStops])
  const activeSubStopArtifact = activeSubStopId
    ? artifacts.find(artifact => artifact.relatedSubStop?.id === activeSubStopId)
    : undefined
  const selectedArtifact = artifacts.find(artifact => artifact.id === activeArtifactId)
    ?? activeSubStopArtifact
    ?? artifacts.find(artifact => !artifact.relatedSubStop)
    ?? artifacts[0]
  const archiveStatus = station.status === 'current'
    ? 'CURRENT CHAPTER STILL IN PROGRESS'
    : artifacts.some(artifact => !artifact.generated)
      ? 'ARCHIVE PARTIALLY DOCUMENTED'
      : 'VISUAL MATERIAL AWAITING EXPORT'

  useEffect(() => {
    if (selectedArtifact && selectedArtifact.id !== activeArtifactId) onActiveArtifactChange(selectedArtifact.id)
  }, [activeArtifactId, onActiveArtifactChange, selectedArtifact])

  return (
    <article
      className="journey-chapter-district"
      data-accent={station.accent}
      aria-labelledby="journey-district-heading"
    >
      <JourneyDistrictHeader
        era={era}
        station={station}
        artifactCount={artifacts.length}
        subStopCount={subStops.length}
        archiveStatus={archiveStatus}
      />
      <JourneyDistrictHero era={era} station={station} artifact={selectedArtifact} subStops={subStops} archiveStatus={archiveStatus} />
      <JourneyPhotoStory station={station} artifacts={artifacts} scrollRootRef={scrollRootRef} reducedMotion={reducedMotion} />
      <JourneyArtifactGallery
        station={station}
        subStops={subStops}
        artifacts={artifacts}
        activeArtifactId={selectedArtifact.id}
        onSelectArtifact={onActiveArtifactChange}
      />
      <JourneyRelatedQuests station={station} />
      <JourneyDistrictClosing station={station} onBackToStation={onBackToStation} onBackToRegion={onBackToRegion} />
    </article>
  )
}
