import type { Project, ProjectScreenshot } from '../../types/project'

interface ProjectPlaceholderArtworkProps {
  project: Project
  screenshot?: ProjectScreenshot
  compact?: boolean
}

export default function ProjectPlaceholderArtwork({ project, screenshot, compact = false }: ProjectPlaceholderArtworkProps) {
  const variant = Number(project.index) % 3

  return (
    <div
      className={`quests-artwork quests-artwork--${project.accent} quests-artwork--variant-${variant}${compact ? ' quests-artwork--compact' : ''}`}
      role="img"
      aria-label={screenshot?.alt ?? project.coverAlt}
    >
      <span className="quests-artwork-grid" aria-hidden="true" />
      <span className="quests-artwork-block quests-artwork-block--one" aria-hidden="true" />
      <span className="quests-artwork-block quests-artwork-block--two" aria-hidden="true" />
      <span className="quests-artwork-block quests-artwork-block--three" aria-hidden="true" />
      <span className="quests-artwork-cross" aria-hidden="true">+</span>
      <span className="quests-artwork-index" aria-hidden="true">{project.index}</span>
      <span className="quests-artwork-category">{project.category}</span>
      <span className="quests-artwork-label">{screenshot?.label ?? project.versionLabel}</span>
    </div>
  )
}
