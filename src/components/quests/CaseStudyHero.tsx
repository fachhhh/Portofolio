import type { RefObject } from 'react'
import type { Project, ProjectScreenshot } from '../../types/project'
import CaseStudyMetadataRail from './CaseStudyMetadataRail'
import ProjectPackageVisual from './ProjectPackageVisual'

interface CaseStudyHeroProps {
  project: Project
  screenshot: ProjectScreenshot
  reducedMotion: boolean
  headingRef: RefObject<HTMLHeadingElement | null>
}

export default function CaseStudyHero({ project, screenshot, reducedMotion, headingRef }: CaseStudyHeroProps) {
  return (
    <section
      id="case-study-identity"
      className="case-hero"
      data-case-chapter="identity"
      aria-labelledby="case-study-title"
    >
      <div className="case-hero-copy">
        <div className="case-hero-registration" aria-hidden="true">+ MANUAL 00 / {project.index}</div>
        <p className="case-hero-kicker">PROJECT CASE STUDY / PACKAGE MANUAL</p>
        <h1 ref={headingRef} id="case-study-title" tabIndex={-1}>{project.title}</h1>
        <p className="case-hero-subtitle">{project.subtitle}</p>
        <p className="case-hero-summary">{project.summary}</p>
        <div className="case-hero-availability">
          <span>CASE STUDY TEMPLATE</span>
          <strong>CONTENT PACKAGE PARTIALLY INSTALLED</strong>
        </div>
      </div>

      <ProjectPackageVisual
        project={project}
        screenshot={screenshot}
        reducedMotion={reducedMotion}
        variant="case-study"
      />

      <CaseStudyMetadataRail project={project} />
      <div className="case-hero-index" aria-hidden="true">{project.index}</div>
    </section>
  )
}
