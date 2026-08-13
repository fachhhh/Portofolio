import hadyanPortrait from '../assets/hadyan-portrait.png'
import type { ArchiveCategory, ArchiveRecord } from '../types/archive'

export const archiveCategories = ['all', 'design', 'data', 'code', 'document', 'misc'] as const
export type ArchiveFilter = (typeof archiveCategories)[number]

const plate = (id: string, label: string, caption: string) => ({
  id,
  kind: 'plate' as const,
  label,
  caption,
  alt: `${label} editorial archive plate`,
})

export const archiveRecords = [
  {
    id: 'portfolio-interface-system', accession: 'A-001', title: 'PORTFOLIO INTERFACE SYSTEM', period: '2026', category: 'code', format: 'IMPLEMENTATION RECORD',
    shortDescription: 'A repository-backed record of the portfolio application, its reusable screen architecture, and production interaction systems.',
    tools: ['TypeScript', 'React', 'Vite'], status: 'available',
    media: [plate('portfolio-system-structure', 'APPLICATION STRUCTURE', 'Reusable screens, components, focus rules, and transition ownership.'), plate('portfolio-system-input', 'INPUT CONTRACT', 'Keyboard, pointer, focus restoration, and reduced-motion behavior.')],
  },
  {
    id: 'journey-v2-city-system', accession: 'A-002', title: 'JOURNEY V2 CITY SYSTEM', period: '2026', category: 'code', format: 'INTERACTION STUDY',
    shortDescription: 'A technical archive record for the production fictional city map and its marker, fallback, modal, and motion architecture.',
    tools: ['TypeScript', 'React Three Fiber', 'Three.js'], status: 'available',
    media: [plate('journey-city-map', 'FICTIONAL CITY MAP', 'Five districts, deterministic roads, instanced buildings, and bounded camera controls.'), plate('journey-city-parity', 'INTERACTION PARITY', 'WebGL and static fallback share records, filters, previews, and detail behavior.')],
  },
  {
    id: 'skill-map-matrix-study', accession: 'A-003', title: 'SKILL MAP MATRIX STUDY', period: '2026', category: 'design', format: 'INTERACTION STUDY',
    shortDescription: 'A flat tactical ability-matrix study built from the portfolio skill registry and relationship graph.',
    tools: ['TypeScript', 'React', 'CSS', 'SVG'], status: 'available',
    media: [plate('skill-map-domains', 'THREE-DOMAIN MATRIX', 'Data, Software, and Creative skill groups with explicit relationship connectors.'), plate('skill-map-input', 'SELECTION STATES', 'Separate hover, focus, selected, related, and subdued presentation states.')],
  },
  {
    id: 'shared-portrait-master', accession: 'A-004', title: 'SHARED PORTRAIT MASTER', period: '2026', category: 'misc', format: 'PNG / PORTRAIT',
    shortDescription: 'The shared portrait asset used by the Main Menu and STATUS destination.',
    status: 'available', media: [{ id: 'portrait-master', kind: 'image', label: 'HADYAN FACHRI', caption: 'Shared production portrait asset.', alt: 'Hadyan Fachri portrait', src: hadyanPortrait }],
  },
  {
    id: 'journey-chronology-registry', accession: 'A-005', title: 'JOURNEY CHRONOLOGY REGISTRY', period: '2020 — PRESENT', category: 'document', format: 'TYPED SOURCE REGISTER',
    shortDescription: 'The structured chronology source used by the portfolio Journey experience, including confirmation and public-readiness boundaries.',
    tools: ['TypeScript'], status: 'generated-record', media: [plate('journey-registry-schema', 'CHRONOLOGY SCHEMA', 'Eras, stations, sub-stops, artifact candidates, and one current record.'), plate('journey-registry-rules', 'SOURCE RULES', 'Confirmed chronology remains separate from unresolved context and private source material.')],
  },
  {
    id: 'skill-taxonomy-register', accession: 'A-006', title: 'SKILL TAXONOMY REGISTER', period: '2026', category: 'document', format: 'TYPED CONTENT REGISTER',
    shortDescription: 'The canonical 32-record skill registry with conservative statuses, relationships, and supported project evidence.',
    tools: ['TypeScript'], status: 'generated-record', media: [plate('skill-taxonomy-status', 'STATUS VOCABULARY', 'Core, Applied, Working, and Exploring without percentage-based proficiency.'), plate('skill-taxonomy-evidence', 'EVIDENCE BOUNDARY', 'Project references appear only where the repository supports them.')],
  },
  {
    id: 'data-practice-index', accession: 'A-007', title: 'DATA PRACTICE INDEX', period: '2026', category: 'data', format: 'CAPABILITY INDEX',
    shortDescription: 'A conservative index of the current data-tool relationships represented in the Skill Map, not a claim of completed analysis outcomes.',
    tools: ['Python', 'SQL', 'Power BI', 'Tableau'], status: 'generated-record', media: [plate('data-index-tools', 'DATA TOOLCHAIN', 'Python and SQL bridge exploratory analysis, visualization, and application data flows.'), plate('data-index-boundary', 'EVIDENCE STATUS', 'Undocumented tools remain explicitly Working or Exploring.')],
  },
  {
    id: 'journey-validation-manifest', accession: 'A-008', title: 'JOURNEY VALIDATION MANIFEST', period: '2026', category: 'data', format: 'VALIDATION RECORD',
    shortDescription: 'A deterministic validation record for chronology order, current-state constraints, and the single NEXT ROUTE safeguard.',
    tools: ['TypeScript'], status: 'generated-record', media: [plate('journey-validation-rules', 'DETERMINISTIC CHECKS', 'Chronology, current era, current station, and terminal safeguards.'), plate('journey-validation-privacy', 'PUBLIC-SAFE OUTPUT', 'Private and unresolved audit context stays outside production Journey records.')],
  },
  {
    id: 'betis-portfolio-candidate', accession: 'A-009', title: 'BETIS VISUAL PORTFOLIO CANDIDATE', period: '2024 — 2026', category: 'design', format: 'PORTFOLIO PAGE 5',
    shortDescription: 'A registered visual-archive candidate connected to confirmed BETIS roles. Final export and artifact-level context remain pending.',
    status: 'awaiting-export', media: [plate('betis-page-five', 'BETIS / PAGE 5', 'Source registry candidate. No source image is shipped in the repository yet.')],
  },
  {
    id: 'compfest-portfolio-candidate', accession: 'A-010', title: 'COMPFEST PORTFOLIO CANDIDATE', period: 'FEB 2024 — JAN 2025', category: 'design', format: 'PORTFOLIO PAGE 6',
    shortDescription: 'A registered candidate for COMPFEST decoration work. The final visual export and public caption are still pending.',
    status: 'awaiting-export', media: [plate('compfest-page-six', 'COMPFEST / PAGE 6', 'Source registry candidate awaiting final export and caption review.')],
  },
  {
    id: 'bem-portfolio-candidate', accession: 'A-011', title: 'BEM MEDIA PORTFOLIO CANDIDATE', period: 'JUN 2024 — MAR 2025', category: 'design', format: 'PORTFOLIO PAGE 7',
    shortDescription: 'A registered BEM visual-work candidate tied to confirmed chronology. Final artifact-level context remains incomplete.',
    status: 'awaiting-export', media: [plate('bem-page-seven', 'BEM / PAGE 7', 'Source registry candidate awaiting a final export and artifact context.')],
  },
  {
    id: 'unassigned-portfolio-candidates', accession: 'A-012', title: 'UNASSIGNED PORTFOLIO CANDIDATES', period: 'CONTEXT PENDING', category: 'misc', format: 'SOURCE HOLDING RECORD',
    shortDescription: 'A transparent holding record for SBF Media page 4 and PKOF page 8 while organization, period, and role context remain unconfirmed.',
    status: 'pending-context', media: [plate('sbf-page-four', 'SBF MEDIA / PAGE 4', 'Candidate remains unassigned until its context is confirmed.'), plate('pkof-page-eight', 'PKOF / PAGE 8', 'Candidate remains unassigned until its full context is confirmed.')],
  },
] as const satisfies readonly ArchiveRecord[]

export function recordsForCategory(category: ArchiveFilter): readonly ArchiveRecord[] {
  if (category === 'all') return archiveRecords
  return archiveRecords.filter((record) => record.category === category)
}

export const archiveCategoryCounts = archiveCategories.reduce<Record<ArchiveFilter, number>>((counts, category) => {
  counts[category] = recordsForCategory(category).length
  return counts
}, { all: 0, design: 0, data: 0, code: 0, document: 0, misc: 0 })

export function archiveCategoryLabel(category: ArchiveCategory | ArchiveFilter) {
  return category.toUpperCase()
}
