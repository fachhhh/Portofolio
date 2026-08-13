import type { ProjectCategory } from '../../types/project'

export type QuestFilter = 'all' | ProjectCategory

const FILTERS: { id: QuestFilter; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'product', label: 'PRODUCT' },
  { id: 'data', label: 'DATA' },
  { id: 'design', label: 'DESIGN' },
  { id: 'software', label: 'SOFTWARE' },
  { id: 'experiment', label: 'EXPERIMENT' },
]

interface QuestFilterBarProps {
  activeFilter: QuestFilter
  onChange: (filter: QuestFilter) => void
}

export default function QuestFilterBar({ activeFilter, onChange }: QuestFilterBarProps) {
  return (
    <div className="quests-filter-bar" aria-label="Filter project catalog">
      {FILTERS.map(filter => (
        <button
          key={filter.id}
          type="button"
          className={`quests-filter${activeFilter === filter.id ? ' quests-filter--active' : ''}`}
          aria-pressed={activeFilter === filter.id}
          onClick={() => onChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
