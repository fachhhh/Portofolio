type JourneyStationStorySectionProps = {
  index: string
  title: string
  lines: string[]
}

export default function JourneyStationStorySection({ index, title, lines }: JourneyStationStorySectionProps) {
  return (
    <section className="journey-story-section" aria-labelledby={`journey-story-${index}`}>
      <div className="journey-story-section__number" aria-hidden="true">{index}</div>
      <div className="journey-story-section__body">
        <h2 id={`journey-story-${index}`}>{title}</h2>
        {lines.length > 0 ? (
          lines.map(line => <p key={line}>{line}</p>)
        ) : (
          <p className="journey-story-section__availability">STORY PARTIALLY DOCUMENTED</p>
        )}
      </div>
    </section>
  )
}
