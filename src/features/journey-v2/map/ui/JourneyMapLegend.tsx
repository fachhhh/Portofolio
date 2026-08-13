import type { JourneyMapCategory } from '../types/journeyMap'

const categories: JourneyMapCategory[] = ['organization', 'event', 'milestone', 'exploration']

export default function JourneyMapLegend() {
  return (
    <section className="journey-v2-map__legend" aria-label="Map legend">
      <span className="journey-v2-map__legend-title">LEGEND</span>
      {categories.map((category) => (
        <span key={category} className="journey-v2-map__legend-item" data-category={category}>
          <i aria-hidden="true" />{category}
        </span>
      ))}
      <span className="journey-v2-map__legend-item" data-state="current"><i aria-hidden="true" />current</span>
      <span className="journey-v2-map__legend-item" data-state="locked"><i aria-hidden="true" />locked</span>
    </section>
  )
}
