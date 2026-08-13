import type { RefObject } from 'react'
import type { ProjectAction } from '../../types/project'

interface ProjectActionPanelProps {
  actions: ProjectAction[]
  caseStudyButtonRef?: RefObject<HTMLButtonElement | null>
  onOpenCaseStudy?: () => void
}

const unavailableLabels: Record<ProjectAction['kind'], { label: string; note: string }> = {
  'case-study': {
    label: 'CASE STUDY NOT INSTALLED',
    note: 'The full case study remains unavailable until Phase 4C.',
  },
  demo: {
    label: 'DEMO COMING SOON',
    note: 'No public demo destination is available for this package.',
  },
  repository: {
    label: 'REPOSITORY LINK NOT AVAILABLE',
    note: 'No repository destination is currently published.',
  },
  'build-log': {
    label: 'BUILD LOG IN DEVELOPMENT',
    note: 'The project build log has not been published yet.',
  },
  'coming-soon': {
    label: 'PROJECT DOCUMENTATION PARTIALLY INSTALLED',
    note: 'The case-study template is available; final project content remains in progress.',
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
            <span>CASE STUDY TEMPLATE / BUILD STORY IN PROGRESS</span>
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
