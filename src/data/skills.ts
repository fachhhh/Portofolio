export type SkillDomain = 'data' | 'software' | 'creative'
export type SkillStatus = 'CORE' | 'APPLIED' | 'WORKING' | 'EXPLORING'
export type SkillType = 'language' | 'tool' | 'framework' | 'discipline' | 'workflow' | 'platform' | 'library'

export interface SkillRecord {
  id: string
  name: string
  shortLabel: string
  domain: SkillDomain
  status: SkillStatus
  type: SkillType
  description: string
  related: string[]
  seenIn: string[]
  position: { x: number; y: number }
}

const skill = (record: SkillRecord): SkillRecord => record

export const skills: SkillRecord[] = [
  skill({ id: 'python', name: 'Python', shortLabel: 'PY', domain: 'data', status: 'WORKING', type: 'language', description: 'Used for exploratory data work and as a bridge into backend and machine-learning workflows.', related: ['pandas', 'computer-vision', 'sql', 'django', 'fastapi'], seenIn: [], position: { x: 180, y: 54 } }),
  skill({ id: 'pandas', name: 'Pandas', shortLabel: 'PD', domain: 'data', status: 'EXPLORING', type: 'library', description: 'A tabular data tool kept at an exploratory status until stronger project evidence is documented.', related: ['python', 'numpy'], seenIn: [], position: { x: 75, y: 154 } }),
  skill({ id: 'numpy', name: 'NumPy', shortLabel: 'NP', domain: 'data', status: 'EXPLORING', type: 'library', description: 'Numerical-array foundations being explored alongside the Python data toolchain.', related: ['pandas', 'matplotlib'], seenIn: [], position: { x: 180, y: 220 } }),
  skill({ id: 'matplotlib', name: 'Matplotlib', shortLabel: 'MPL', domain: 'data', status: 'EXPLORING', type: 'library', description: 'A plotting library currently represented as part of ongoing data visualization practice.', related: ['numpy', 'scikit-learn'], seenIn: [], position: { x: 78, y: 302 } }),
  skill({ id: 'scikit-learn', name: 'scikit-learn', shortLabel: 'SK', domain: 'data', status: 'EXPLORING', type: 'library', description: 'A machine-learning toolkit under active exploration, without inflated production claims.', related: ['matplotlib'], seenIn: [], position: { x: 180, y: 390 } }),
  skill({ id: 'computer-vision', name: 'Computer Vision', shortLabel: 'CV', domain: 'data', status: 'EXPLORING', type: 'discipline', description: 'An active area of study at the intersection of visual information and machine learning.', related: ['python'], seenIn: [], position: { x: 285, y: 150 } }),
  skill({ id: 'sql', name: 'SQL', shortLabel: 'SQL', domain: 'data', status: 'WORKING', type: 'language', description: 'Used to reason about structured data and application data flows.', related: ['python', 'power-bi', 'tableau'], seenIn: [], position: { x: 285, y: 252 } }),
  skill({ id: 'power-bi', name: 'Power BI', shortLabel: 'PBI', domain: 'data', status: 'EXPLORING', type: 'tool', description: 'A business-intelligence tool retained conservatively while portfolio evidence is prepared.', related: ['sql', 'tableau'], seenIn: [], position: { x: 250, y: 360 } }),
  skill({ id: 'tableau', name: 'Tableau', shortLabel: 'TAB', domain: 'data', status: 'EXPLORING', type: 'tool', description: 'A visual analytics tool currently represented as exploratory rather than expert practice.', related: ['sql', 'power-bi'], seenIn: [], position: { x: 320, y: 440 } }),

  skill({ id: 'javascript', name: 'JavaScript', shortLabel: 'JS', domain: 'software', status: 'APPLIED', type: 'language', description: 'Used directly through the React ecosystem and browser interaction work in this portfolio.', related: ['typescript'], seenIn: ['Portfolio Website'], position: { x: 75, y: 55 } }),
  skill({ id: 'typescript', name: 'TypeScript', shortLabel: 'TS', domain: 'software', status: 'CORE', type: 'language', description: 'The primary typed language used to structure this portfolio application and its interaction systems.', related: ['javascript', 'react'], seenIn: ['Portfolio Website'], position: { x: 175, y: 110 } }),
  skill({ id: 'react', name: 'React', shortLabel: 'RE', domain: 'software', status: 'CORE', type: 'framework', description: 'The central interface framework used throughout the portfolio screens and reusable component systems.', related: ['typescript', 'nextjs'], seenIn: ['Portfolio Website'], position: { x: 280, y: 55 } }),
  skill({ id: 'nextjs', name: 'Next.js', shortLabel: 'NX', domain: 'software', status: 'EXPLORING', type: 'framework', description: 'A React application framework kept exploratory because this repository uses Vite rather than Next.js.', related: ['react'], seenIn: [], position: { x: 300, y: 165 } }),
  skill({ id: 'django', name: 'Django', shortLabel: 'DJ', domain: 'software', status: 'EXPLORING', type: 'framework', description: 'A Python web framework represented conservatively pending documented project evidence.', related: ['python', 'docker', 'supabase-postgresql'], seenIn: [], position: { x: 55, y: 195 } }),
  skill({ id: 'fastapi', name: 'FastAPI', shortLabel: 'FA', domain: 'software', status: 'EXPLORING', type: 'framework', description: 'A Python API framework currently treated as an exploration area.', related: ['python', 'docker', 'supabase-postgresql'], seenIn: [], position: { x: 135, y: 270 } }),
  skill({ id: 'java', name: 'Java', shortLabel: 'JV', domain: 'software', status: 'EXPLORING', type: 'language', description: 'A general-purpose language kept exploratory until stronger implementation evidence is documented.', related: ['spring-boot'], seenIn: [], position: { x: 225, y: 225 } }),
  skill({ id: 'spring-boot', name: 'Spring Boot', shortLabel: 'SB', domain: 'software', status: 'EXPLORING', type: 'framework', description: 'A Java backend framework kept exploratory until project implementation evidence is available.', related: ['java', 'docker', 'supabase-postgresql'], seenIn: [], position: { x: 305, y: 290 } }),
  skill({ id: 'docker', name: 'Docker', shortLabel: 'DK', domain: 'software', status: 'EXPLORING', type: 'workflow', description: 'A container workflow under exploration across backend application stacks.', related: ['django', 'fastapi', 'spring-boot'], seenIn: [], position: { x: 180, y: 355 } }),
  skill({ id: 'supabase-postgresql', name: 'Supabase / PostgreSQL', shortLabel: 'DB', domain: 'software', status: 'EXPLORING', type: 'platform', description: 'A hosted database and PostgreSQL pairing retained at exploratory status without final project proof.', related: ['django', 'fastapi', 'spring-boot'], seenIn: [], position: { x: 290, y: 405 } }),
  skill({ id: 'git-github', name: 'Git / GitHub', shortLabel: 'GIT', domain: 'software', status: 'WORKING', type: 'workflow', description: 'The source-control workflow used to organize and review software changes.', related: ['typescript', 'docker'], seenIn: ['Portfolio Website'], position: { x: 78, y: 405 } }),
  skill({ id: 'flutter-dart', name: 'Flutter / Dart', shortLabel: 'FL', domain: 'software', status: 'EXPLORING', type: 'framework', description: 'A mobile application stack kept exploratory pending documented portfolio work.', related: [], seenIn: [], position: { x: 115, y: 485 } }),
  skill({ id: 'go', name: 'Go', shortLabel: 'GO', domain: 'software', status: 'EXPLORING', type: 'language', description: 'A specialist systems language currently being explored independently.', related: [], seenIn: [], position: { x: 215, y: 490 } }),
  skill({ id: 'rust', name: 'Rust', shortLabel: 'RS', domain: 'software', status: 'EXPLORING', type: 'language', description: 'A specialist systems language currently being explored independently.', related: [], seenIn: [], position: { x: 310, y: 500 } }),

  skill({ id: 'ui-ux-design', name: 'UI/UX Design', shortLabel: 'UX', domain: 'creative', status: 'CORE', type: 'discipline', description: 'A central practice for shaping interface structure, audience needs, and usable interaction flows.', related: ['figma', 'lovable'], seenIn: ['Portfolio Website'], position: { x: 180, y: 50 } }),
  skill({ id: 'figma', name: 'Figma', shortLabel: 'FIG', domain: 'creative', status: 'EXPLORING', type: 'tool', description: 'An interface design and prototyping tool kept exploratory until direct project evidence is documented.', related: ['ui-ux-design', 'design-systems', 'figma-make'], seenIn: [], position: { x: 92, y: 145 } }),
  skill({ id: 'design-systems', name: 'Design Systems', shortLabel: 'DS', domain: 'creative', status: 'APPLIED', type: 'discipline', description: 'Applied through shared tokens, reusable components, and consistent interaction rules in this portfolio.', related: ['figma', 'interaction-design'], seenIn: ['Portfolio Website'], position: { x: 180, y: 225 } }),
  skill({ id: 'interaction-design', name: 'Interaction Design', shortLabel: 'IX', domain: 'creative', status: 'APPLIED', type: 'discipline', description: 'Applied through keyboard flows, state transitions, focus restoration, and reduced-motion alternatives.', related: ['design-systems'], seenIn: ['Portfolio Website'], position: { x: 92, y: 315 } }),
  skill({ id: 'lovable', name: 'Lovable', shortLabel: 'LOV', domain: 'creative', status: 'EXPLORING', type: 'tool', description: 'An AI-assisted creation tool kept exploratory without stronger repository evidence.', related: ['ui-ux-design'], seenIn: [], position: { x: 285, y: 140 } }),
  skill({ id: 'figma-make', name: 'Figma Make', shortLabel: 'FM', domain: 'creative', status: 'APPLIED', type: 'tool', description: 'Used as an AI-assisted prototyping environment for implementing and reviewing this portfolio.', related: ['figma'], seenIn: ['Portfolio Website'], position: { x: 280, y: 245 } }),
  skill({ id: 'visual-design', name: 'Visual Design', shortLabel: 'VD', domain: 'creative', status: 'CORE', type: 'discipline', description: 'A repeated practice across interface composition and organizational visual direction.', related: ['affinity', 'canva'], seenIn: ['Portfolio Website'], position: { x: 225, y: 340 } }),
  skill({ id: 'affinity', name: 'Affinity', shortLabel: 'AFF', domain: 'creative', status: 'EXPLORING', type: 'tool', description: 'A visual-design tool kept exploratory because detailed usage evidence is not yet public.', related: ['visual-design', 'canva'], seenIn: [], position: { x: 145, y: 440 } }),
  skill({ id: 'canva', name: 'Canva', shortLabel: 'CNV', domain: 'creative', status: 'EXPLORING', type: 'tool', description: 'A visual creation tool placed under the Visual Design relationship without overstating proficiency.', related: ['visual-design', 'affinity'], seenIn: [], position: { x: 285, y: 455 } }),
]

export const skillById = new Map(skills.map((item) => [item.id, item]))
export const skillsByDomain = (domain: SkillDomain) => skills.filter((item) => item.domain === domain)
