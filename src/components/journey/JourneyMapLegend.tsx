export default function JourneyMapLegend() {
  return (
    <dl className="journey-legend" aria-label="Journey map legend">
      <div><dt><span className="journey-legend__mark journey-legend__mark--current" /></dt><dd>Current</dd></div>
      <div><dt><span className="journey-legend__mark journey-legend__mark--complete" /></dt><dd>Completed</dd></div>
      <div><dt><span className="journey-legend__mark journey-legend__mark--open" /></dt><dd>Unknown route</dd></div>
    </dl>
  )
}
