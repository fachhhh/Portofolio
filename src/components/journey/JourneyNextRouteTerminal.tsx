import type { JourneyNextRoute } from '../../types/journey'

type JourneyNextRouteTerminalProps = {
  route: JourneyNextRoute
  terminalRef: (element: HTMLDivElement | null) => void
}

export default function JourneyNextRouteTerminal({ route, terminalRef }: JourneyNextRouteTerminalProps) {
  return (
    <li className="journey-next-route-wrap" data-era-section="next-route">
      <section ref={terminalRef} className="journey-next-route" tabIndex={0} aria-label={`${route.title}: ${route.subtitle}. Informational terminal.`}>
        <span className="journey-next-route__node" data-world-route-node aria-hidden="true" />
        <span className="journey-next-route__index">N+1 / OPEN TERMINAL</span>
        <h2>{route.title}</h2>
        <strong>{route.subtitle}</strong>
        <p>{route.summary[0]}</p>
        <div className="journey-next-route__interests" aria-label="Possible directions">
          {route.interests.map(interest => <span key={interest}>{interest}</span>)}
        </div>
        <small>INFORMATIONAL / NO REGION ASSIGNED</small>
      </section>
    </li>
  )
}
