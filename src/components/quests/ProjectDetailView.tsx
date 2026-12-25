import type { RefObject } from 'react'
import type { Project, ProjectScreenshot } from '../../types/project'
import BackControl from '../BackControl'
import ProjectActionPanel, { getProjectActionState } from './ProjectActionPanel'
import ProjectArtifactViewer from './ProjectArtifactViewer'
import ProjectDetailHeader from './ProjectDetailHeader'
import ProjectDetailSection from './ProjectDetailSection'
import ProjectDetailTabs, { type ProjectDetailTab } from './ProjectDetailTabs'
import ProjectPackageVisual from './ProjectPackageVisual'

interface ProjectDetailViewProps {
  project: Project
  activeTab: ProjectDetailTab
  activeScreenshot: ProjectScreenshot
  reducedMotion: boolean
  headingRef: RefObject<HTMLHeadingElement | null>
  caseStudyButtonRef: RefObject<HTMLButtonElement | null>
  onTabChange: (tab: ProjectDetailTab) => void
  onScreenshotChange: (screenshot: ProjectScreenshot) => void
  onBackToCatalog: () => void
  onOpenCaseStudy: () => void
}

function SpecificationRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="quests-spec-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default function ProjectDetailView({
  project,
  activeTab,
  activeScreenshot,
  reducedMotion,
  headingRef,
  caseStudyButtonRef,
  onTabChange,
  onScreenshotChange,
  onBackToCatalog,
  onOpenCaseStudy,
}: ProjectDetailViewProps) {
  const panelContent = activeTab === 'overview' ? (
    <div className="quests-detail-reading-grid">
      <ProjectDetailSection index="01" title="PROJECT OVERVIEW" items={project.overview} />
      <ProjectDetailSection
        index="02"
        title="CURRENT STATE"
        items={[
          `Build stage: ${project.status.replace(/-/g, ' ').toUpperCase()} (${project.versionLabel}, ${project.year}).`,
          `Delivered across ${project.platform.join(' & ')} using ${project.stack.slice(0, 4).join(', ')}.`,
        ]}
      />
      <ProjectDetailSection index="03" title="PROJECT PURPOSE" items={[project.summary]} />
    </div>
  ) : activeTab === 'build-notes' ? (
    <div className="quests-build-notes">
      <ProjectDetailSection index="01" title="PROBLEM CONTEXT" note="Core challenge & real-world constraints" items={project.problem} />
      <ProjectDetailSection index="02" title="MY CONTRIBUTION" note="Ownership, systems & design role" items={project.contribution} />
      <ProjectDetailSection index="03" title="BUILD PROCESS" note="Architecture, iteration & trade-offs" items={project.process} />
      <ProjectDetailSection index="04" title="CURRENT RESULT" note="Verified deliverables & live state" items={project.outcome} />
      <ProjectDetailSection index="05" title="REFLECTION" note="Key engineering & design takeaways" items={project.reflection} />
    </div>
  ) : activeTab === 'artifacts' ? (
    <ProjectArtifactViewer
      project={project}
      activeScreenshotId={activeScreenshot.id}
      onSelect={onScreenshotChange}
    />
  ) : (
    <div className="quests-specifications">
      <div className="quests-spec-heading">
        <span>PROJECT SPECIFICATION SHEET</span>
        <strong>PACKAGE MANIFEST / {project.index}</strong>
      </div>
      <dl className="quests-spec-sheet">
        <SpecificationRow label="STATUS" value={project.status.replace(/-/g, ' ')} />
        <SpecificationRow label="QUEST TYPE" value={project.questType.replace(/-/g, ' ')} />
        <SpecificationRow label="CATEGORY" value={project.category} />
        <SpecificationRow label="YEAR" value={project.year} />
        <SpecificationRow label="VERSION" value={project.versionLabel} />
        <SpecificationRow label="ROLE" value={project.role.join(' / ')} />
        <SpecificationRow label="PLATFORM" value={project.platform.join(' / ')} />
        <SpecificationRow label="STACK" value={project.stack.join(' / ')} />
        <SpecificationRow label="AVAILABLE ACTIONS" value={project.actions.map(action => getProjectActionState(action).label).join(' / ')} />
      </dl>
    </div>
  )

  return (
    <article className={`quests-detail-view quests-detail-view--${project.accent}${reducedMotion ? ' quests-detail-view--reduced' : ''}`}>
      <div className="quests-detail-topbar">
        <BackControl label="BACK TO CATALOG" onBack={onBackToCatalog} showEscHint />
        <span>QUEST PACKAGE / PROJECT DETAILS</span>
      </div>

      <div className="quests-detail-identity">
        <ProjectDetailHeader project={project} headingRef={headingRef} />
        <ProjectPackageVisual
          project={project}
          screenshot={activeScreenshot}
          reducedMotion={reducedMotion}
          variant="detail"
        />
        <ProjectActionPanel
          actions={project.actions}
          caseStudyButtonRef={caseStudyButtonRef}
          onOpenCaseStudy={onOpenCaseStudy}
        />
      </div>

      <ProjectDetailTabs activeTab={activeTab} onChange={onTabChange} />

      <section
        key={`${project.id}-${activeTab}`}
        id={`quests-panel-${activeTab}`}
        className="quests-detail-panel"
        role="tabpanel"
        aria-labelledby={`quests-tab-${activeTab}`}
        tabIndex={0}
      >
        {panelContent}
      </section>

      <div className="quests-detail-live" role="status" aria-live="polite">
        {project.title} / {activeTab.replace(/-/g, ' ')}
      </div>
    </article>
  )
}
