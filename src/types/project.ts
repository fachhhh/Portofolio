export type ProjectStatus =
  | 'active'
  | 'in-progress'
  | 'completed'
  | 'prototype'
  | 'concept'
  | 'research'
  | 'experimental'
  | 'archived'

export type QuestType =
  | 'main-quest'
  | 'side-quest'
  | 'research-log'
  | 'experiment'
  | 'archived-mission'

export type ProjectCategory = 'product' | 'data' | 'design' | 'software' | 'experiment'

export type ProjectAction = {
  label: string
  href?: string
  kind: 'case-study' | 'demo' | 'repository' | 'build-log' | 'coming-soon'
}

export type ProjectScreenshot = {
  id: string
  label: string
  caption: string
  src?: string
  alt: string
}

export type Project = {
  id: string
  index: string
  title: string
  subtitle: string
  summary: string
  questType: QuestType
  category: ProjectCategory
  status: ProjectStatus
  year: string
  versionLabel: string
  role: string[]
  platform: string[]
  stack: string[]
  coverSrc?: string
  coverAlt: string
  screenshots: ProjectScreenshot[]
  overview: string[]
  problem: string[]
  contribution: string[]
  process: string[]
  outcome: string[]
  reflection: string[]
  actions: ProjectAction[]
  accent: 'blue' | 'pink' | 'yellow' | 'red' | 'green'
}
