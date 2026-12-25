import type { Project, ProjectScreenshot } from '../../types/project'
import ProjectPlaceholderArtwork from './ProjectPlaceholderArtwork'

interface ProjectPackageVisualProps {
  project: Project
  screenshot: ProjectScreenshot
  reducedMotion: boolean
  variant?: 'catalog' | 'detail' | 'case-study'
  transitionAnchor?: 'catalog'
}

export default function ProjectPackageVisual({ project, screenshot, reducedMotion, variant = 'catalog', transitionAnchor }: ProjectPackageVisualProps) {
  const regionLabel = variant === 'catalog' ? 'Selected package' : variant === 'detail' ? 'Package identity' : 'Case study package identity'
  const heading = variant === 'catalog' ? 'SELECTED PACKAGE' : variant === 'detail' ? 'PACKAGE IDENTITY' : 'PACKAGE MANUAL COVER'

  return (
    <section
      className={`quests-package-region quests-package-region--${variant}`}
      aria-label={regionLabel}
      data-quests-transition-anchor={transitionAnchor}
    >
      <div className="quests-region-heading">{heading}</div>
      <div
        key={`${project.id}-${screenshot.id}`}
        className={`quests-package quests-package--${variant}${reducedMotion ? ' quests-package--reduced' : ''}`}
      >
        <div className="quests-package-spine" aria-hidden="true">{project.index} / {project.versionLabel}</div>
        <div className="quests-package-cover">
          {(screenshot.src ?? project.coverSrc) ? (
            <img src={screenshot.src ?? project.coverSrc} alt={screenshot.src ? screenshot.alt : project.coverAlt} />
          ) : (
            <ProjectPlaceholderArtwork project={project} screenshot={screenshot} />
          )}
        </div>
        <div className="quests-package-footer">
          <span>{project.questType.replace(/-/g, ' ')}</span>
          <span>{project.status.replace(/-/g, ' ')}</span>
        </div>
        <div className="quests-package-barcode" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span />
        </div>
      </div>
    </section>
  )
}
