import type { RefObject } from 'react'
import type { Project } from '../../types/project'

interface ProjectInfoPanelProps {
  project: Project
  detailsButtonRef: RefObject<HTMLButtonElement | null>
  onOpenDetails: () => void
}

function Field({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="quests-info-field">
      <dt>{label}</dt>
      <dd>{values.join(' / ')}</dd>
    </div>
  )
}

export default function ProjectInfoPanel({ project, detailsButtonRef, onOpenDetails }: ProjectInfoPanelProps) {
  return (
    <section className="quests-info-panel" aria-labelledby="quests-info-title">
      <div className="quests-region-heading">APP INFO</div>
      <div className="quests-info-kicker">{project.index} / {project.versionLabel}</div>
      <h2 id="quests-info-title">{project.title}</h2>
      <p className="quests-info-subtitle">{project.subtitle}</p>
      <p className="quests-info-summary">{project.summary}</p>

      <dl className="quests-info-grid">
        <Field label="STATUS" values={[project.status.replace(/-/g, ' ')]} />
        <Field label="QUEST TYPE" values={[project.questType.replace(/-/g, ' ')]} />
        <Field label="CATEGORY" values={[project.category]} />
        <Field label="YEAR" values={[project.year]} />
        <Field label="ROLE" values={project.role} />
        <Field label="PLATFORM" values={project.platform} />
        <Field label="STACK" values={project.stack} />
      </dl>

      <button
        ref={detailsButtonRef}
        type="button"
        className="quests-details-button"
        onClick={onOpenDetails}
      >
        [VIEW DETAILS]
      </button>
    </section>
  )
}
