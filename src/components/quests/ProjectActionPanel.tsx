import type { RefObject } from 'react'
import type { ProjectAction } from '../../types/project'

interface ProjectActionPanelProps {
  actions: ProjectAction[]
  caseStudyButtonRef?: RefObject<HTMLButtonElement | null>
  onOpenCaseStudy?: () => void
}

const unavailableLabels: Record<ProjectAction['kind'], { label: string; note: string }> = {
  'case-study': {
    label: 'FULL CASE STUDY AVAILABLE ABOVE',
    note: 'Open the full manual view for architecture notes, decisions, and artifacts.',
  },
  demo: {
    label: 'PRIVATE / LOCAL DEMO',
    note: 'Interactive build documented in the case study manual.',
  },
  repository: {
    label: 'PRIVATE REPOSITORY',
    note: 'Source repository is private; architecture notes are documented here.',
  },
  'build-log': {
    label: 'ACTIVE BUILD LOG',
    note: 'Ongoing work-in-progress tracked inside the case study chapters.',
  },
  'coming-soon': {
    label: 'DOCUMENTATION AVAILABLE',
    note: 'Read the full case study manual above for build details.',
  },
}

export function getProjectActionState(action: ProjectAction): { label: string; note: string; available: boolean } {
  if (action.href) {
    return {
      label: action.label,
      note: `${action.kind.replace(/-/g, ' ')} destination available`,
      available: true,
    }
  }

  return { ...unavailableLabels[action.kind], available: false }
}

export default function ProjectActionPanel({ actions, caseStudyButtonRef, onOpenCaseStudy }: ProjectActionPanelProps) {
  const actionCount = actions.length + (onOpenCaseStudy ? 1 : 0)

  return (
    <section className="quests-action-panel" aria-label="Project actions">
      <div className="quests-detail-label">AVAILABLE ACTIONS / {String(actionCount).padStart(2, '0')}</div>
      <div className="quests-action-list">
        {onOpenCaseStudy && (
          <button
            ref={caseStudyButtonRef}
            type="button"
            className="quests-action quests-action--available quests-action--internal"
            onClick={onOpenCaseStudy}
          >
            <strong>VIEW FULL CASE STUDY</strong>
            <span>READ ARCHITECTURE, DECISIONS + ARTIFACT PLATES</span>
          </button>
        )}
        {actions.map((action, index) => {
          const state = getProjectActionState(action)
          const external = Boolean(action.href && /^https?:\/\//.test(action.href))

          if (action.href) {
            return (
              <a
                key={`${action.kind}-${index}`}
                className="quests-action quests-action--available"
                href={action.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
              >
                <strong>{state.label}</strong>
                <span>{state.note}{external ? ' / OPENS IN NEW TAB' : ''}</span>
              </a>
            )
          }

          return (
            <div
              key={`${action.kind}-${index}`}
              className="quests-action quests-action--unavailable"
              aria-disabled="true"
            >
              <strong>{state.label}</strong>
              <span>{state.note}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
