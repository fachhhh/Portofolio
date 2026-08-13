import type { Project } from '../../types/project'
import ProjectPlaceholderArtwork from './ProjectPlaceholderArtwork'

interface CaseStudyArtifactGalleryProps {
  project: Project
}

export default function CaseStudyArtifactGallery({ project }: CaseStudyArtifactGalleryProps) {
  return (
    <div className="case-artifact-gallery" aria-label={`${project.title} artifact plates`}>
      {project.screenshots.map((screenshot, index) => (
        <figure key={screenshot.id} className={`case-artifact-plate case-artifact-plate--${index % 2 === 0 ? 'left' : 'right'}`}>
          <div className="case-artifact-image">
            {screenshot.src ? (
              <img src={screenshot.src} alt={screenshot.alt} />
            ) : (
              <ProjectPlaceholderArtwork project={project} screenshot={screenshot} />
            )}
          </div>
          <figcaption>
            <span>PLATE {String(index + 1).padStart(2, '0')} / {String(project.screenshots.length).padStart(2, '0')}</span>
            <h3>{screenshot.label}</h3>
            <p>{screenshot.caption}</p>
          </figcaption>
          <i aria-hidden="true">+ ARTIFACT {String(index + 1).padStart(2, '0')}</i>
        </figure>
      ))}
    </div>
  )
}
