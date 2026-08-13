import { projects } from '../../data/projects'
import type { JourneyStation } from '../../types/journey'

type JourneyRelatedQuestsProps = {
  station: JourneyStation
}

export default function JourneyRelatedQuests({ station }: JourneyRelatedQuestsProps) {
  const relatedProjects = station.relatedProjectIds
    .map(projectId => projects.find(project => project.id === projectId))
    .filter((project): project is (typeof projects)[number] => Boolean(project))

  return (
    <section className="journey-related-quests" aria-labelledby="journey-related-quests-title">
      <header>
        <span>ROUTE CONNECTIONS</span>
        <h2 id="journey-related-quests-title">RELATED QUESTS</h2>
      </header>
      {relatedProjects.length > 0 ? (
        <ul>
          {relatedProjects.map(project => (
            <li key={project.id}>
              <span>RELATED QUEST / {project.index}</span>
              <strong>{project.title}</strong>
              <small>{project.category} / {project.status}</small>
              <p>PROJECT CONNECTED TO THIS STOP</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="journey-related-quests__empty">NO RELATED QUEST LINKED YET</p>
      )}
    </section>
  )
}
