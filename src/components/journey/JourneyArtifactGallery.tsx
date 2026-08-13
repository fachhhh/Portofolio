import type { JourneyStation, JourneySubStop } from '../../types/journey'
import JourneyArtifactNavigator from './JourneyArtifactNavigator'
import JourneyArtifactPlate, { type JourneyDistrictArtifact } from './JourneyArtifactPlate'
import JourneyContactSheet from './JourneyContactSheet'

type JourneyArtifactGalleryProps = {
  station: JourneyStation
  subStops: JourneySubStop[]
  artifacts: JourneyDistrictArtifact[]
  activeArtifactId: string
  onSelectArtifact: (artifactId: string) => void
}

export default function JourneyArtifactGallery({
  station,
  subStops,
  artifacts,
  activeArtifactId,
  onSelectArtifact,
}: JourneyArtifactGalleryProps) {
  const selectedArtifact = artifacts.find(artifact => artifact.id === activeArtifactId) ?? artifacts[0]

  return (
    <section className="journey-artifact-gallery" aria-labelledby="journey-artifact-gallery-title">
      <header className="journey-artifact-gallery__heading">
        <span>DISTRICT EVIDENCE / GENERATED + REGISTERED</span>
        <h2 id="journey-artifact-gallery-title">ARTIFACT ARCHIVE</h2>
      </header>

      <JourneyContactSheet artifacts={artifacts} activeArtifactId={selectedArtifact.id} onSelect={onSelectArtifact} />

      {subStops.length > 0 && (
        <section className="journey-district-groups" aria-labelledby="journey-district-groups-title">
          <header>
            <span>ROUTE INTERSECTIONS</span>
            <h3 id="journey-district-groups-title">SUB-STOP ARCHIVE GROUPS</h3>
          </header>
          <div>
            {subStops.map((subStop, index) => {
              const groupArtifacts = artifacts.filter(artifact => artifact.relatedSubStop?.id === subStop.id)
              return (
                <article key={subStop.id} data-emphasized={groupArtifacts.some(artifact => artifact.id === activeArtifactId) || undefined}>
                  <span>{String(index + 1).padStart(2, '0')} / TRANSFER GROUP</span>
                  <strong>{subStop.title}</strong>
                  <small>{subStop.period ?? 'PERIOD PARTIALLY DOCUMENTED'}</small>
                  <p>{groupArtifacts.length} {groupArtifacts.length === 1 ? 'ARCHIVE PLATE' : 'ARCHIVE PLATES'}</p>
                </article>
              )
            })}
          </div>
        </section>
      )}

      <section
        key={selectedArtifact.id}
        className="journey-selected-artifact"
        data-selected-artifact={selectedArtifact.id}
        aria-labelledby="journey-selected-artifact-title"
        aria-live="polite"
      >
        <header>
          <span>SELECTED ARTIFACT / {String(selectedArtifact.districtOrder + 1).padStart(2, '0')}</span>
          <h3 id="journey-selected-artifact-title">{selectedArtifact.label}</h3>
          <p>{selectedArtifact.type.replace('-', ' ')} / {selectedArtifact.publicStatus}</p>
        </header>
        <JourneyArtifactPlate artifact={selectedArtifact} station={station} variant="selected" />
        <JourneyArtifactNavigator artifacts={artifacts} activeArtifactId={selectedArtifact.id} onSelect={onSelectArtifact} />
      </section>
    </section>
  )
}
