import type { Project } from '../../types/project'

interface CaseStudyMetadataRailProps {
  project: Project
}

function MetadataItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="case-metadata-item">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default function CaseStudyMetadataRail({ project }: CaseStudyMetadataRailProps) {
  return (
    <aside className="case-metadata-rail" aria-label="Case study metadata">
      <div className="case-metadata-heading">BUILD INFORMATION / {project.index}</div>
      <dl>
        <MetadataItem label="MISSION STATUS" value={project.status.replace(/-/g, ' ')} />
        <MetadataItem label="CURRENT RELEASE" value={project.versionLabel} />
        <MetadataItem label="PROJECT CLASS" value={project.questType.replace(/-/g, ' ')} />
        <MetadataItem label="CATEGORY" value={project.category} />
        <MetadataItem label="YEAR" value={project.year} />
      </dl>
    </aside>
  )
}
