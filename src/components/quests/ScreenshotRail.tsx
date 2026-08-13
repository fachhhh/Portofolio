import { useRef, type KeyboardEvent } from 'react'
import type { Project, ProjectScreenshot } from '../../types/project'
import ProjectPlaceholderArtwork from './ProjectPlaceholderArtwork'

interface ScreenshotRailProps {
  project: Project
  activeScreenshotId: string
  onSelect: (screenshot: ProjectScreenshot) => void
  variant?: 'catalog' | 'detail'
}

export default function ScreenshotRail({ project, activeScreenshotId, onSelect, variant = 'catalog' }: ScreenshotRailProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % project.screenshots.length
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + project.screenshots.length) % project.screenshots.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = project.screenshots.length - 1
    if (nextIndex === null) return
    event.preventDefault()
    onSelect(project.screenshots[nextIndex])
    buttonRefs.current[nextIndex]?.focus()
  }

  return (
    <section className={`quests-screenshot-region quests-screenshot-region--${variant}`} aria-label={variant === 'detail' ? 'Artifact thumbnail rail' : 'Screenshot and artifact rail'}>
      <div className="quests-region-heading">{variant === 'detail' ? 'ARTIFACT INDEX' : 'SCREENSHOT / ARTIFACT RAIL'}</div>
      <div className="quests-screenshot-rail">
        {project.screenshots.map((screenshot, index) => {
          const selected = screenshot.id === activeScreenshotId
          return (
            <button
              key={screenshot.id}
              ref={element => { buttonRefs.current[index] = element }}
              type="button"
              className={`quests-screenshot${selected ? ' quests-screenshot--active' : ''}`}
              aria-pressed={selected}
              onClick={() => onSelect(screenshot)}
              onKeyDown={event => handleKeyDown(event, index)}
            >
              <span className="quests-screenshot-visual">
                {screenshot.src ? (
                  <img src={screenshot.src} alt={screenshot.alt} />
                ) : (
                  <ProjectPlaceholderArtwork project={project} screenshot={screenshot} compact />
                )}
              </span>
              <span className="quests-screenshot-label">{screenshot.label}</span>
              <span className="quests-screenshot-caption">{screenshot.caption}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
