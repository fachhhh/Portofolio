import { useRef, type KeyboardEvent } from 'react'

export type ProjectDetailTab = 'overview' | 'build-notes' | 'artifacts' | 'specifications'

const TABS: { id: ProjectDetailTab; label: string }[] = [
  { id: 'overview', label: 'OVERVIEW' },
  { id: 'build-notes', label: 'BUILD NOTES' },
  { id: 'artifacts', label: 'ARTIFACTS' },
  { id: 'specifications', label: 'SPECIFICATIONS' },
]

interface ProjectDetailTabsProps {
  activeTab: ProjectDetailTab
  onChange: (tab: ProjectDetailTab) => void
}

export default function ProjectDetailTabs({ activeTab, onChange }: ProjectDetailTabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = TABS.length - 1
    if (nextIndex === null) return
    event.preventDefault()
    onChange(TABS[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="quests-detail-tabs" role="tablist" aria-label="Project detail sections">
      {TABS.map((tab, index) => {
        const selected = tab.id === activeTab
        return (
          <button
            key={tab.id}
            ref={element => { tabRefs.current[index] = element }}
            id={`quests-tab-${tab.id}`}
            type="button"
            role="tab"
            className={`quests-detail-tab${selected ? ' quests-detail-tab--active' : ''}`}
            aria-selected={selected}
            aria-controls={`quests-panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={event => handleKeyDown(event, index)}
          >
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
