import type { JourneyMapCategoryFilter, JourneyMapEntry } from '../types/journeyMap'

const filters: JourneyMapCategoryFilter[] = ['all', 'organization', 'event', 'milestone', 'exploration']

type JourneyMapFiltersProps = {
  entries: readonly JourneyMapEntry[]
  activeCategory: JourneyMapCategoryFilter
  disabled: boolean
  onChange: (category: JourneyMapCategoryFilter) => void
}

export default function JourneyMapFilters({ entries, activeCategory, disabled, onChange }: JourneyMapFiltersProps) {
  return (
    <div className="journey-v2-map__filters" role="group" aria-label="Filter map records by category">
      <span className="journey-v2-map__filters-label">FILTER</span>
      <div className="journey-v2-map__filters-track">
        {filters.map((filter) => {
          const count = filter === 'all' ? entries.length : entries.filter((entry) => entry.category === filter).length
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={activeCategory === filter}
              disabled={disabled}
              onClick={() => onChange(filter)}
            >
              {filter.toUpperCase()} <span>{String(count).padStart(2, '0')}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
