import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import type { Project, ProjectScreenshot } from '../../types/project'
import BackControl from '../BackControl'
import CaseStudyArtifactGallery from './CaseStudyArtifactGallery'
import CaseStudyCallout from './CaseStudyCallout'
import CaseStudyChapterNav, { type CaseStudyChapterId } from './CaseStudyChapterNav'
import CaseStudyClosingPanel from './CaseStudyClosingPanel'
import CaseStudyHero from './CaseStudyHero'
import CaseStudySection from './CaseStudySection'
import ProjectActionPanel, { getProjectActionState } from './ProjectActionPanel'

interface ProjectCaseStudyViewProps {
  project: Project
  activeScreenshot: ProjectScreenshot
  reducedMotion: boolean
  headingRef: RefObject<HTMLHeadingElement | null>
  scrollRootRef: RefObject<HTMLElement | null>
  onBackToDetails: () => void
  onBackToCatalog: () => void
}

function Paragraphs({ items }: { items: string[] }) {
  return <>{items.map((item, index) => <p key={index}>{item}</p>)}</>
}

function ManifestRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="case-manifest-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default function ProjectCaseStudyView({
  project,
  activeScreenshot,
  reducedMotion,
  headingRef,
  scrollRootRef,
  onBackToDetails,
  onBackToCatalog,
}: ProjectCaseStudyViewProps) {
  const articleRef = useRef<HTMLElement | null>(null)
  const visibilityRef = useRef(new Map<CaseStudyChapterId, number>())
  const [activeChapter, setActiveChapter] = useState<CaseStudyChapterId>('identity')

  useEffect(() => {
    setActiveChapter('identity')
    visibilityRef.current.clear()
  }, [project.id])

  useEffect(() => {
    const article = articleRef.current
    const root = scrollRootRef.current
    if (!article || !root || typeof IntersectionObserver === 'undefined') return
    const sections = article.querySelectorAll<HTMLElement>('[data-case-chapter]')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const id = (entry.target as HTMLElement).dataset.caseChapter as CaseStudyChapterId
        if (entry.isIntersecting) visibilityRef.current.set(id, entry.intersectionRatio)
        else visibilityRef.current.delete(id)
      })
      const active = [...visibilityRef.current.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
      if (active) setActiveChapter(current => current === active ? current : active)
    }, {
      root,
      rootMargin: '-8% 0px -62% 0px',
      threshold: [0, 0.12, 0.35, 0.65],
    })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [project.id, scrollRootRef])

  const navigateToChapter = useCallback((chapter: CaseStudyChapterId) => {
    setActiveChapter(chapter)
    document.getElementById(`case-study-${chapter}`)?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [reducedMotion])

  return (
    <article
      ref={articleRef}
      className={`case-study case-study--${project.accent}${reducedMotion ? ' case-study--reduced' : ''}`}
      aria-labelledby="case-study-title"
    >
      <div className="case-study-topbar">
        <BackControl label="BACK TO PROJECT DETAILS" onBack={onBackToDetails} showEscHint />
        <button type="button" className="case-topbar-catalog" onClick={onBackToCatalog}>BACK TO CATALOG</button>
        <span>CASE STUDY / PACKAGE MANUAL</span>
      </div>

      <CaseStudyHero
        project={project}
        screenshot={activeScreenshot}
        reducedMotion={reducedMotion}
        headingRef={headingRef}
      />

      <div className="case-study-body">
        <CaseStudyChapterNav
          activeChapter={activeChapter}
          reducedMotion={reducedMotion}
          onSelect={navigateToChapter}
        />

        <div className="case-study-article">
          <CaseStudySection id="overview" number="01" label="READ THE PACKAGE" title="OVERVIEW">
            <div className="case-reading-split">
              <div className="case-reading-column"><Paragraphs items={project.overview} /></div>
              <CaseStudyCallout
                label="CURRENT PROJECT STAGE"
                value={project.status.replace(/-/g, ' ')}
                body={project.summary}
              />
            </div>
          </CaseStudySection>

          <CaseStudySection id="problem" number="02" label="STARTING CONDITION" title="PROBLEM / CONTEXT" variant="impact">
            <div className="case-problem-statement"><Paragraphs items={project.problem} /></div>
          </CaseStudySection>

          <CaseStudySection id="contribution" number="03" label="MY INPUT" title="MY CONTRIBUTION">
            <div className="case-reading-column"><Paragraphs items={project.contribution} /></div>
            <dl className="case-contribution-strip">
              <ManifestRow label="ROLE" value={project.role.join(' / ')} />
              <ManifestRow label="PLATFORM" value={project.platform.join(' / ')} />
              <ManifestRow label="STACK" value={project.stack.join(' / ')} />
            </dl>
          </CaseStudySection>

          <CaseStudySection id="process" number="04" label="BUILD RECORD" title="BUILD PROCESS">
            <div className="case-process-log">
              {project.process.map((entry, index) => (
                <div key={index} className="case-process-entry">
                  <span>BUILD RECORD {String(index + 1).padStart(2, '0')}</span>
                  <strong>{project.versionLabel}</strong>
                  <p>{entry}</p>
                </div>
              ))}
            </div>
          </CaseStudySection>

          <CaseStudySection id="artifacts" number="05" label="MANUAL PLATES" title="ARTIFACTS" variant="wide">
            <CaseStudyArtifactGallery project={project} />
          </CaseStudySection>

          <CaseStudySection id="result" number="06" label="WHAT EXISTS NOW" title="CURRENT RESULT" variant="impact">
            <div className="case-reading-split">
              <div className="case-reading-column"><Paragraphs items={project.outcome} /></div>
              <CaseStudyCallout label="CURRENT BUILD" value={project.versionLabel} body={`Status: ${project.status.replace(/-/g, ' ')}`} />
            </div>
          </CaseStudySection>

          <CaseStudySection id="reflection" number="07" label="NEXT BUILD" title="REFLECTION">
            <div className="case-reading-column"><Paragraphs items={project.reflection} /></div>
          </CaseStudySection>

          <CaseStudySection id="manifest" number="08" label="BUILD INFORMATION" title="PACKAGE MANIFEST">
            <div className="case-manifest">
              <dl>
                <ManifestRow label="STATUS" value={project.status.replace(/-/g, ' ')} />
                <ManifestRow label="QUEST TYPE" value={project.questType.replace(/-/g, ' ')} />
                <ManifestRow label="CATEGORY" value={project.category} />
                <ManifestRow label="YEAR" value={project.year} />
                <ManifestRow label="VERSION" value={project.versionLabel} />
                <ManifestRow label="ROLE" value={project.role.join(' / ')} />
                <ManifestRow label="PLATFORM" value={project.platform.join(' / ')} />
                <ManifestRow label="STACK" value={project.stack.join(' / ')} />
                <ManifestRow label="OUTPUT STATE" value={project.actions.map(action => getProjectActionState(action).label).join(' / ')} />
              </dl>
              <ProjectActionPanel actions={project.actions} />
            </div>
          </CaseStudySection>
        </div>
      </div>

      <CaseStudyClosingPanel
        project={project}
        onBackToDetails={onBackToDetails}
        onBackToCatalog={onBackToCatalog}
      />

      <div className="case-study-live" role="status" aria-live="polite">
        {project.title} case study / active chapter {activeChapter}
      </div>
    </article>
  )
}
