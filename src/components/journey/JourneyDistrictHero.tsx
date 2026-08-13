import type { JourneyEra, JourneyStation, JourneySubStop } from '../../types/journey'
import JourneyArtifactPlate, { type JourneyDistrictArtifact } from './JourneyArtifactPlate'

type JourneyDistrictHeroProps = {
  era: JourneyEra
  station: JourneyStation
  artifact: JourneyDistrictArtifact
  subStops: JourneySubStop[]
  archiveStatus: string
}

export default function JourneyDistrictHero({ era, station, artifact, subStops, archiveStatus }: JourneyDistrictHeroProps) {
  return (
    <section className="journey-district-hero" data-journey-district-anchor aria-label={`${station.title} District hero`}>
      <JourneyArtifactPlate artifact={artifact} station={station} variant="hero" priority />
      <aside className="journey-district-index">
        <span>DISTRICT INDEX</span>
        <strong>{era.index}.{station.index}</strong>
        <dl>
          <div><dt>STATION</dt><dd>{station.title}</dd></div>
          <div><dt>REGION</dt><dd>{era.title}</dd></div>
          <div><dt>ACTIVE PLATE</dt><dd>{artifact.label}</dd></div>
          <div><dt>SUB-STOPS</dt><dd>{subStops.length || 'NONE RECORDED'}</dd></div>
          <div><dt>ARCHIVE STATUS</dt><dd>{archiveStatus}</dd></div>
        </dl>
      </aside>
    </section>
  )
}
