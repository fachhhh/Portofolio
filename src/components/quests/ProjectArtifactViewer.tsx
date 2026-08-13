import type { KeyboardEvent } from 'react'
import type { Project, ProjectScreenshot } from '../../types/project'
import ProjectPlaceholderArtwork from './ProjectPlaceholderArtwork'
import ScreenshotRail from './ScreenshotRail'

interface ProjectArtifactViewerProps {
  project: Project
  activeScreenshotId: string
  onSelect: (screenshot: ProjectScreenshot) => void
}

export default function ProjectArtifactViewer({ project, activeScreenshotId, onSelect }: ProjectArtifactViewerProps) {
  const activeIndex = Math.max(0, project.screenshots.findIndex(item => item.id === activeScreenshotId))
  const activeArtifact = project.screenshots[activeIndex] ?? project.screenshots[0]

  const move = (delta: number) => {
    const nextIndex = (activeIndex + delta + project.screenshots.length) % project.screenshots.length
    onSelect(project.screenshots[nextIndex])
  }

  const selectEdge = (edge: 'first' | 'last') => {
    onSelect(edge === 'first' ? project.screenshots[0] : project.screenshots[project.screenshots.length - 1])
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.currentTarget !== event.target) return
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
    if (event.key === 'Home') { event.preventDefault(); selectEdge('first') }
    if (event.key === 'End') { event.preventDefault(); selectEdge('last') }
  }

  return (
    <div className="quests-artifact-viewer">
      <div
        className="quests-artifact-stage"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`Selected artifact ${activeIndex + 1} of ${project.screenshots.length}: ${activeArtifact.label}`}
      >
        <div className="quests-artifact-visual">
          {activeArtifact.src ? (
            <img src={activeArtifact.src} alt={activeArtifact.alt} />
          ) : (
            <ProjectPlaceholderArtwork project={project} screenshot={activeArtifact} />
          )}
        </div>
        <div className="quests-artifact-caption">
          <span>{String(activeIndex + 1).padStart(2, '0')} / {String(project.screenshots.length).padStart(2, '0')}</span>
          <h3>{activeArtifact.label}</h3>
          <p>{activeArtifact.caption}</p>
        </div>
        <span className="quests-artifact-registration" aria-hidden="true">+ PACKAGE ARTIFACT</span>
      </div>

      <div className="quests-artifact-controls" aria-label="Artifact navigation">
        <button type="button" onClick={() => move(-1)} aria-label="Previous artifact">PREV</button>
        <span aria-live="polite">ARTIFACT {String(activeIndex + 1).padStart(2, '0')}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next artifact">NEXT</button>
      </div>

      <ScreenshotRail
        project={project}
        activeScreenshotId={activeArtifact.id}
        onSelect={onSelect}
        variant="detail"
      />
    </div>
  )
}
