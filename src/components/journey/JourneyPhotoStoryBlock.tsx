import type { JourneyStation } from '../../types/journey'
import JourneyArtifactPlate, { type JourneyDistrictArtifact } from './JourneyArtifactPlate'

type JourneyPhotoStoryBlockProps = {
  index: string
  title: string
  lines: string[]
  artifact: JourneyDistrictArtifact
  station: JourneyStation
  sectionRef: (element: HTMLElement | null) => void
}

export default function JourneyPhotoStoryBlock({
  index,
  title,
  lines,
  artifact,
  station,
  sectionRef,
}: JourneyPhotoStoryBlockProps) {
  return (
    <section
      ref={sectionRef}
      id={`journey-district-movement-${index}`}
      className="journey-photo-story-block"
      data-movement={index}
      aria-labelledby={`journey-district-movement-title-${index}`}
    >
      <div className="journey-photo-story-block__copy">
        <span>{index} / DISTRICT MOVEMENT</span>
        <h2 id={`journey-district-movement-title-${index}`}>{title}</h2>
        {lines.length > 0
          ? lines.map(line => <p key={line}>{line}</p>)
          : <p className="journey-photo-story-block__availability">CHAPTER DOCUMENTATION IN PROGRESS</p>}
      </div>
      <JourneyArtifactPlate artifact={artifact} station={station} variant="story" />
    </section>
  )
}
