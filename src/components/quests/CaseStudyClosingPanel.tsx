import type { Project } from '../../types/project'
import BackControl from '../BackControl'

interface CaseStudyClosingPanelProps {
  project: Project
  onBackToDetails: () => void
  onBackToCatalog: () => void
}

export default function CaseStudyClosingPanel({ project, onBackToDetails, onBackToCatalog }: CaseStudyClosingPanelProps) {
  return (
    <footer className="case-closing-panel">
      <div>
        <span>END OF CURRENT BUILD RECORD</span>
        <h2>{project.title}</h2>
        <p>{project.status.replace(/-/g, ' ')} / {project.versionLabel}</p>
      </div>
      <div className="case-closing-actions">
        <BackControl label="BACK TO PROJECT DETAILS" onBack={onBackToDetails} showEscHint />
        <button type="button" className="case-secondary-back" onClick={onBackToCatalog}>BACK TO CATALOG</button>
      </div>
    </footer>
  )
}
