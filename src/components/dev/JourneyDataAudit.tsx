import { color } from '../../lib/tokens'
import { journeyArtifacts } from '../../data/journey'
import { journeySourcePriorityRules } from '../../data/journeySources'
import {
  getArtifactsByStationId,
  getArtifactsBySubStopId,
  getCurrentJourneyEra,
  getCurrentJourneyStation,
  getHighestPriorityJourneySource,
  getJourneyErasInOrder,
  getJourneySourceById,
  getJourneySourcesInPriorityOrder,
  getJourneyStationsInOrder,
  getMajorStationsByEraId,
  getNextRoute,
  getPendingJourneyAuditIssues,
  getStationsByEraId,
  getSubStopsByStationId,
} from '../../data/journeySelectors'
import { validateJourneyData } from '../../data/journeyValidation'

const statusColor = (status: string) => {
  if (status === 'confirmed' || status === 'complete' || status === 'current' || status === 'available') return color.green400
  if (status === 'needs-confirmation' || status === 'open' || status === 'awaiting-export') return color.yellow400
  if (status === 'placeholder' || status === 'missing') return color.red300
  return color.blue300
}

function AuditTag({ children }: { children: string }) {
  return (
    <span className="journey-audit__tag" style={{ borderColor: statusColor(children), color: statusColor(children) }}>
      {children}
    </span>
  )
}

export default function JourneyDataAudit() {
  const eras = getJourneyErasInOrder()
  const stations = getJourneyStationsInOrder()
  const subStops = stations.flatMap(station => getSubStopsByStationId(station.id))
  const sources = getJourneySourcesInPriorityOrder()
  const currentEra = getCurrentJourneyEra()
  const currentStation = getCurrentJourneyStation()
  const nextRoute = getNextRoute()
  const pendingIssues = getPendingJourneyAuditIssues()
  const validation = validateJourneyData()

  return (
    <article className="journey-audit" aria-labelledby="journey-audit-title" data-journey-data-audit>
      <header className="journey-audit__header">
        <div>
          <p>DEVELOPMENT DATA INSPECTION / PHASE 5A</p>
          <h3 id="journey-audit-title">JOURNEY DATA AUDIT</h3>
        </div>
        <div className="journey-audit__validation" role="status" data-validation-valid={validation.isValid}>
          <strong>{validation.isValid ? 'VALID / NO BLOCKING ERRORS' : 'BLOCKING ERRORS FOUND'}</strong>
          <span>{validation.errors.length} ERRORS / {validation.warnings.length} WARNINGS</span>
        </div>
      </header>

      <dl className="journey-audit__counts">
        <div><dt>ERAS</dt><dd>{eras.length}</dd></div>
        <div><dt>STATIONS</dt><dd>{stations.length}</dd></div>
        <div><dt>SUB-STOPS</dt><dd>{subStops.length}</dd></div>
        <div><dt>ARTIFACT CANDIDATES</dt><dd>{journeyArtifacts.length}</dd></div>
        <div><dt>OPEN ISSUES</dt><dd>{pendingIssues.length}</dd></div>
        <div><dt>PRIVATE CONTACT DATA</dt><dd>NOT PRESENT</dd></div>
      </dl>

      <section className="journey-audit__section" aria-labelledby="journey-source-heading">
        <div className="journey-audit__section-heading">
          <span>01</span>
          <h4 id="journey-source-heading">SOURCE PRIORITY</h4>
        </div>
        <ol className="journey-audit__source-list">
          {journeySourcePriorityRules.map(rule => {
            const source = sources.find(candidate => candidate.sourceType === rule.sourceType)
            return (
              <li key={rule.sourceType}>
                <strong>{String(rule.rank).padStart(2, '0')} / {rule.label}</strong>
                <span>{rule.rule}</span>
                <small>{source ? `${source.label}${source.fileName ? ` / ${source.fileName}` : ''}` : 'NO SOURCE REGISTERED'}</small>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="journey-audit__section" aria-labelledby="journey-current-heading">
        <div className="journey-audit__section-heading">
          <span>02</span>
          <h4 id="journey-current-heading">CURRENT POINTERS + TERMINAL</h4>
        </div>
        <div className="journey-audit__current-grid">
          <div>
            <small>CURRENT ERA</small>
            <strong>{currentEra?.title ?? 'MISSING'}</strong>
            <span>{currentEra?.period ?? 'NO PERIOD'}</span>
          </div>
          <div>
            <small>ONLY CURRENT STATION</small>
            <strong>{currentStation?.title ?? 'MISSING'}</strong>
            <span>{currentStation?.period ?? 'NO PERIOD'}</span>
          </div>
          <div>
            <small>ONE NEXT ROUTE</small>
            <strong>{nextRoute?.title ?? 'MISSING'}</strong>
            <span>{nextRoute?.subtitle ?? 'NO TERMINAL'}</span>
          </div>
        </div>
      </section>

      <section className="journey-audit__section" aria-labelledby="journey-chronology-heading">
        <div className="journey-audit__section-heading">
          <span>03</span>
          <h4 id="journey-chronology-heading">NORMALIZED CHRONOLOGY</h4>
        </div>
        <div className="journey-audit__eras">
          {eras.map(era => {
            const eraStations = getStationsByEraId(era.id)
            const majorCount = getMajorStationsByEraId(era.id).length
            return (
              <section key={era.id} className="journey-audit__era" aria-labelledby={`audit-era-${era.id}`} data-era-id={era.id}>
                <header>
                  <span>ERA {era.index}</span>
                  <div>
                    <h5 id={`audit-era-${era.id}`}>{era.title}</h5>
                    <p>{era.period} / {era.subtitle}</p>
                  </div>
                  <div className="journey-audit__tags">
                    <AuditTag>{era.status}</AuditTag>
                    <AuditTag>{era.verification}</AuditTag>
                    <AuditTag>{era.contentStatus}</AuditTag>
                  </div>
                </header>
                <p className="journey-audit__era-meta">{eraStations.length} STATIONS / {majorCount} MAJOR</p>
                <ol className="journey-audit__station-list">
                  {eraStations.map(station => {
                    const stationSubStops = getSubStopsByStationId(station.id)
                    const stationArtifacts = getArtifactsByStationId(station.id)
                    const strongestSource = getHighestPriorityJourneySource(station.sourceIds)
                    return (
                      <li key={station.id} data-station-id={station.id}>
                        <div className="journey-audit__station-head">
                          <span>{station.index}</span>
                          <div>
                            <strong>{station.title}</strong>
                            <p>{station.subtitle} / {station.period}</p>
                            {station.role && <small>{station.role}</small>}
                          </div>
                          <div className="journey-audit__tags">
                            <AuditTag>{station.status}</AuditTag>
                            <AuditTag>{station.verification}</AuditTag>
                            <AuditTag>{station.contentStatus}</AuditTag>
                          </div>
                        </div>
                        <p>{station.summary.join(' ')}</p>
                        <dl className="journey-audit__relation-row">
                          <div><dt>PRIMARY SOURCE</dt><dd>{strongestSource?.label ?? 'MISSING'}</dd></div>
                          <div><dt>SUB-STOPS</dt><dd>{stationSubStops.length}</dd></div>
                          <div><dt>ARTIFACT LINKS</dt><dd>{stationArtifacts.length}</dd></div>
                          <div><dt>PUBLIC READY</dt><dd>{station.isPublicReady ? 'YES' : 'NO'}</dd></div>
                        </dl>
                        {stationSubStops.length > 0 && (
                          <ul className="journey-audit__sub-stops">
                            {stationSubStops.map(subStop => {
                              const artifactCount = getArtifactsBySubStopId(subStop.id).length
                              return (
                                <li key={subStop.id}>
                                  <strong>{subStop.title}</strong>
                                  <span>{subStop.period ?? 'PERIOD PENDING'} / {subStop.role ?? 'ROLE PENDING'}</span>
                                  <small>{subStop.verification} / {artifactCount} ARTIFACT LINKS</small>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </section>
            )
          })}
        </div>
      </section>

      <section className="journey-audit__section" aria-labelledby="journey-artifact-heading">
        <div className="journey-audit__section-heading">
          <span>04</span>
          <h4 id="journey-artifact-heading">ARTIFACT CANDIDATE MANIFEST</h4>
        </div>
        <div className="journey-audit__table-wrap">
          <table>
            <thead><tr><th>ARTIFACT</th><th>SOURCE</th><th>PAGE</th><th>ASSET</th><th>VERIFICATION</th></tr></thead>
            <tbody>
              {journeyArtifacts.map(artifact => (
                <tr key={artifact.id} data-artifact-id={artifact.id}>
                  <td><strong>{artifact.label}</strong><span>{artifact.caption}</span></td>
                  <td>{artifact.sourceIds.map(id => getJourneySourceById(id)?.label ?? `MISSING: ${id}`).join(', ')}</td>
                  <td>{artifact.sourcePages?.join(', ') ?? 'N/A'}</td>
                  <td><AuditTag>{artifact.assetStatus}</AuditTag></td>
                  <td><AuditTag>{artifact.verification}</AuditTag></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="journey-audit__section" aria-labelledby="journey-issues-heading">
        <div className="journey-audit__section-heading">
          <span>05</span>
          <h4 id="journey-issues-heading">PENDING CONFIRMATION</h4>
        </div>
        <ul className="journey-audit__issues">
          {pendingIssues.map(issue => (
            <li key={issue.id} data-audit-issue-id={issue.id}>
              <div><strong>{issue.subject}</strong><AuditTag>{issue.status}</AuditTag><AuditTag>{issue.severity}</AuditTag></div>
              <p>{issue.question}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="journey-audit__section" aria-labelledby="journey-validation-heading">
        <div className="journey-audit__section-heading">
          <span>06</span>
          <h4 id="journey-validation-heading">DETERMINISTIC VALIDATION</h4>
        </div>
        <div className="journey-audit__validation-lists">
          <div>
            <strong>ERRORS / {validation.errors.length}</strong>
            {validation.errors.length === 0 ? <p>NO BLOCKING ERRORS</p> : <ul>{validation.errors.map(issue => <li key={`${issue.code}-${issue.message}`}>{issue.code}: {issue.message}</li>)}</ul>}
          </div>
          <div>
            <strong>WARNINGS / {validation.warnings.length}</strong>
            <ul>{validation.warnings.map(issue => <li key={`${issue.code}-${issue.message}`}>{issue.code}: {issue.message}</li>)}</ul>
          </div>
        </div>
      </section>

      <style>{`
        .journey-audit { border: 3px solid ${color.paper50}; background: ${color.ink900}; color: ${color.paper50}; font-family: var(--font-body); }
        .journey-audit * { box-sizing: border-box; }
        .journey-audit__header { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; padding: 24px; border-bottom: 3px solid ${color.paper50}; }
        .journey-audit__header p, .journey-audit__section-heading span, .journey-audit small, .journey-audit dt { margin: 0; color: ${color.paper300}; font-family: var(--font-mono); font-size: 0.625rem; letter-spacing: 0.06em; text-transform: uppercase; }
        .journey-audit__header h3 { margin: 4px 0 0; font-family: var(--font-display); font-size: clamp(1.8rem, 4vw, 3.5rem); line-height: 0.95; }
        .journey-audit__validation { display: grid; gap: 5px; min-width: 240px; padding: 12px; border: 2px solid ${validation.isValid ? color.green400 : color.red500}; color: ${validation.isValid ? color.green400 : color.red300}; font-family: var(--font-mono); font-size: 0.6875rem; }
        .journey-audit__counts { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); margin: 0; border-bottom: 3px solid ${color.paper50}; }
        .journey-audit__counts > div { min-width: 0; padding: 14px; border-right: 1px solid ${color.ink700}; }
        .journey-audit__counts > div:last-child { border-right: 0; }
        .journey-audit__counts dd { margin: 5px 0 0; overflow-wrap: anywhere; color: ${color.yellow400}; font-family: var(--font-display); font-size: 1.25rem; }
        .journey-audit__section { padding: 24px; border-bottom: 3px solid ${color.paper50}; }
        .journey-audit__section:last-of-type { border-bottom: 0; }
        .journey-audit__section-heading { display: flex; align-items: baseline; gap: 12px; margin-bottom: 18px; }
        .journey-audit__section-heading h4 { margin: 0; font-family: var(--font-display); font-size: 1.25rem; }
        .journey-audit__source-list, .journey-audit__station-list, .journey-audit__issues { margin: 0; padding: 0; list-style: none; }
        .journey-audit__source-list { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border: 1px solid ${color.ink700}; }
        .journey-audit__source-list li { display: grid; align-content: start; gap: 8px; min-width: 0; padding: 14px; border-right: 1px solid ${color.ink700}; }
        .journey-audit__source-list li:last-child { border-right: 0; }
        .journey-audit__source-list strong, .journey-audit__source-list small { overflow-wrap: anywhere; }
        .journey-audit__source-list span { color: ${color.paper300}; font-size: 0.75rem; }
        .journey-audit__current-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 2px solid ${color.yellow400}; }
        .journey-audit__current-grid > div { display: grid; gap: 6px; min-width: 0; padding: 16px; border-right: 1px solid ${color.yellow400}; }
        .journey-audit__current-grid > div:last-child { border-right: 0; }
        .journey-audit__current-grid strong { overflow-wrap: anywhere; color: ${color.yellow400}; font-family: var(--font-display); }
        .journey-audit__current-grid span { font-family: var(--font-mono); font-size: 0.6875rem; }
        .journey-audit__eras { display: grid; gap: 18px; }
        .journey-audit__era { border: 2px solid ${color.ink700}; }
        .journey-audit__era > header { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: start; gap: 14px; padding: 14px; border-bottom: 2px solid ${color.ink700}; }
        .journey-audit__era > header > span { color: ${color.yellow400}; font-family: var(--font-mono); font-size: 0.625rem; }
        .journey-audit__era h5 { margin: 0; font-family: var(--font-display); font-size: 1.1rem; }
        .journey-audit__era header p, .journey-audit__station-head p { margin: 3px 0 0; color: ${color.paper300}; font-family: var(--font-mono); font-size: 0.625rem; }
        .journey-audit__era-meta { margin: 0; padding: 8px 14px; border-bottom: 1px solid ${color.ink700}; color: ${color.paper300}; font-family: var(--font-mono); font-size: 0.625rem; }
        .journey-audit__station-list > li { padding: 14px; border-bottom: 1px solid ${color.ink700}; }
        .journey-audit__station-list > li:last-child { border-bottom: 0; }
        .journey-audit__station-list > li > p { margin: 10px 0; color: ${color.paper300}; font-size: 0.8125rem; }
        .journey-audit__station-head { display: grid; grid-template-columns: 28px minmax(0, 1fr) auto; gap: 12px; align-items: start; }
        .journey-audit__station-head > span { color: ${color.red300}; font-family: var(--font-display); }
        .journey-audit__station-head strong { font-family: var(--font-ui); }
        .journey-audit__tags { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 5px; }
        .journey-audit__tag { display: inline-flex; align-items: center; min-height: 24px; padding: 2px 6px; border: 1px solid; font-family: var(--font-mono); font-size: 0.5625rem; text-transform: uppercase; }
        .journey-audit__relation-row { display: grid; grid-template-columns: 2fr repeat(3, 1fr); margin: 0; border: 1px solid ${color.ink700}; }
        .journey-audit__relation-row > div { min-width: 0; padding: 8px; border-right: 1px solid ${color.ink700}; }
        .journey-audit__relation-row > div:last-child { border-right: 0; }
        .journey-audit__relation-row dd { margin: 3px 0 0; overflow-wrap: anywhere; font-family: var(--font-mono); font-size: 0.625rem; }
        .journey-audit__sub-stops { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 10px 0 0; padding: 0; list-style: none; }
        .journey-audit__sub-stops li { display: grid; gap: 4px; min-width: 0; padding: 10px; border-left: 3px solid ${color.blue500}; background: ${color.ink950}; }
        .journey-audit__sub-stops span { color: ${color.paper300}; font-size: 0.6875rem; }
        .journey-audit__table-wrap { overflow-x: auto; }
        .journey-audit table { width: 100%; min-width: 760px; border-collapse: collapse; font-size: 0.6875rem; }
        .journey-audit th, .journey-audit td { padding: 10px; border: 1px solid ${color.ink700}; text-align: left; vertical-align: top; }
        .journey-audit th { color: ${color.paper300}; font-family: var(--font-mono); font-size: 0.5625rem; }
        .journey-audit td:first-child { display: grid; gap: 4px; min-width: 280px; }
        .journey-audit td:first-child span { color: ${color.paper300}; }
        .journey-audit__issues { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border: 1px solid ${color.ink700}; }
        .journey-audit__issues li { min-width: 0; padding: 14px; border-right: 1px solid ${color.ink700}; border-bottom: 1px solid ${color.ink700}; }
        .journey-audit__issues li:nth-child(2n) { border-right: 0; }
        .journey-audit__issues li:nth-last-child(-n+2) { border-bottom: 0; }
        .journey-audit__issues li > div { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; }
        .journey-audit__issues p { margin: 8px 0 0; color: ${color.paper300}; font-size: 0.75rem; }
        .journey-audit__validation-lists { display: grid; grid-template-columns: 1fr 2fr; gap: 16px; }
        .journey-audit__validation-lists > div { min-width: 0; padding: 14px; border: 1px solid ${color.ink700}; }
        .journey-audit__validation-lists > div > strong { color: ${color.yellow400}; font-family: var(--font-mono); }
        .journey-audit__validation-lists p, .journey-audit__validation-lists ul { margin: 10px 0 0; color: ${color.paper300}; font-family: var(--font-mono); font-size: 0.625rem; }
        .journey-audit__validation-lists ul { padding-left: 18px; }
        .journey-audit__validation-lists li + li { margin-top: 5px; }
        @media (max-width: 1050px) {
          .journey-audit__counts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .journey-audit__counts > div:nth-child(3n) { border-right: 0; }
          .journey-audit__source-list { grid-template-columns: 1fr; }
          .journey-audit__source-list li { border-right: 0; border-bottom: 1px solid ${color.ink700}; }
          .journey-audit__source-list li:last-child { border-bottom: 0; }
        }
        @media (max-width: 700px) {
          .journey-audit__header, .journey-audit__era > header { grid-template-columns: 1fr; flex-direction: column; }
          .journey-audit__validation { min-width: 0; width: 100%; }
          .journey-audit__counts, .journey-audit__current-grid, .journey-audit__issues, .journey-audit__validation-lists { grid-template-columns: 1fr; }
          .journey-audit__counts > div, .journey-audit__current-grid > div, .journey-audit__issues li { border-right: 0; border-bottom: 1px solid ${color.ink700}; }
          .journey-audit__counts > div:last-child, .journey-audit__current-grid > div:last-child, .journey-audit__issues li:last-child { border-bottom: 0; }
          .journey-audit__station-head { grid-template-columns: 28px minmax(0, 1fr); }
          .journey-audit__station-head .journey-audit__tags { grid-column: 1 / -1; justify-content: flex-start; }
          .journey-audit__relation-row, .journey-audit__sub-stops { grid-template-columns: 1fr; }
          .journey-audit__relation-row > div { border-right: 0; border-bottom: 1px solid ${color.ink700}; }
          .journey-audit__relation-row > div:last-child { border-bottom: 0; }
        }
      `}</style>
    </article>
  )
}
