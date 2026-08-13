import type { RefObject } from 'react'
import type { Project } from '../../types/project'

interface ProjectDetailHeaderProps {
  project: Project
  headingRef: RefObject<HTMLHeadingElement | null>
}

function MetaBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="quests-detail-meta-block">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export default function ProjectDetailHeader({ project, headingRef }: ProjectDetailHeaderProps) {
  return (
    <header className="quests-detail-header">
      <div className="quests-detail-header-index" aria-hidden="true">{project.index}</div>
      <p className="quests-detail-kicker">QUEST PACKAGE / PROJECT DETAILS</p>
      <h1 ref={headingRef} id="quests-detail-title" tabIndex={-1}>{project.title}</h1>
      <p className="quests-detail-subtitle">{project.subtitle}</p>
      <p className="quests-detail-summary">{project.summary}</p>
      <div className="quests-detail-meta-strip">
        <MetaBlock label="RELEASE CHANNEL" value={project.status.replace(/-/g, ' ')} />
        <MetaBlock label="CURRENT BUILD" value={project.versionLabel} />
        <MetaBlock label="PROJECT CLASS" value={project.questType.replace(/-/g, ' ')} />
        <MetaBlock label="PRIMARY ACTION" value="VIEW FULL CASE STUDY" />
      </div>
    </header>
  )
}
