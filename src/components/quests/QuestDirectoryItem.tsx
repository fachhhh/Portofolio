import { forwardRef, useState, type KeyboardEvent } from 'react'
import type { Project } from '../../types/project'

interface QuestDirectoryItemProps {
  project: Project
  selected: boolean
  disabled?: boolean
  onSelect: () => void
  onPreview: () => void
  onNavigate: (event: KeyboardEvent<HTMLButtonElement>) => void
}

type DirectoryItemState = 'disabled' | 'selected' | 'focused' | 'hovered' | 'default'

const QuestDirectoryItem = forwardRef<HTMLButtonElement, QuestDirectoryItemProps>(function QuestDirectoryItem(
  { project, selected, disabled = false, onSelect, onPreview, onNavigate },
  ref,
) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const state: DirectoryItemState = disabled
    ? 'disabled'
    : selected
      ? 'selected'
      : focused
        ? 'focused'
        : hovered
          ? 'hovered'
          : 'default'

  return (
    <button
      ref={ref}
      type="button"
      className={`quests-directory-item quests-directory-item--${state}`}
      disabled={disabled}
      aria-current={selected ? 'true' : undefined}
      data-project-id={project.id}
      data-state={state}
      onMouseEnter={() => {
        if (disabled) return
        setHovered(true)
        onPreview()
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => {
        if (disabled) return
        setFocused(true)
        onPreview()
      }}
      onBlur={() => setFocused(false)}
      onPointerCancel={() => setHovered(false)}
      onClick={onSelect}
      onKeyDown={onNavigate}
    >
      <span className="quests-directory-index">{project.index}</span>
      <span className="quests-directory-copy">
        <span className="quests-directory-title">{project.title}</span>
        <span className="quests-directory-meta">
          {project.questType.replace(/-/g, ' ')} / {project.category}
        </span>
      </span>
      <span className="quests-directory-build">
        <span>{project.status.replace(/-/g, ' ')}</span>
        <span>{project.versionLabel}</span>
      </span>
      <span className="quests-directory-marker" aria-hidden="true" />
    </button>
  )
})

export default QuestDirectoryItem
