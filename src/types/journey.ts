export type JourneyVerificationStatus =
  | 'confirmed'
  | 'supported'
  | 'needs-confirmation'
  | 'placeholder'

export type JourneyContentStatus = 'complete' | 'partial' | 'placeholder'
export type JourneyEraStatus = 'completed' | 'current'
export type JourneyStationStatus = 'completed' | 'current'
export type JourneyImportance = 'major' | 'supporting'

export type JourneyCategory =
  | 'education'
  | 'organization'
  | 'internship'
  | 'employment'
  | 'project'
  | 'research'
  | 'business'
  | 'learning'
  | 'current'

export type JourneyAccent = 'green' | 'blue' | 'yellow' | 'red' | 'pink'
export type JourneyRouteLane = 'left' | 'center' | 'right'

export type JourneySourceType =
  | 'user-confirmed'
  | 'profile'
  | 'resume'
  | 'portfolio'
  | 'placeholder'

export type JourneySource = {
  id: string
  label: string
  sourceType: JourneySourceType
  priority: number
  fileName?: string
  description: string
  pageReferences?: number[]
  notes?: string[]
}

export type JourneySourcePriorityRule = {
  rank: number
  sourceType: JourneySourceType
  label: string
  rule: string
}

export type JourneyEra = {
  id: string
  index: string
  order: number
  title: string
  subtitle: string
  period: string
  summary: string[]
  status: JourneyEraStatus
  accent: JourneyAccent
  stationIds: string[]
  sourceIds: string[]
  verification: JourneyVerificationStatus
  contentStatus: JourneyContentStatus
}

export type JourneyStation = {
  id: string
  eraId: string
  index: string
  order: number
  title: string
  subtitle: string
  period: string
  location?: string
  category: JourneyCategory
  status: JourneyStationStatus
  importance: JourneyImportance
  role?: string
  summary: string[]
  happened: string[]
  contribution: string[]
  shift: string[]
  outputs: string[]
  subStopIds: string[]
  artifactIds: string[]
  relatedProjectIds: string[]
  routeLane: JourneyRouteLane
  accent: JourneyAccent
  sourceIds: string[]
  verification: JourneyVerificationStatus
  contentStatus: JourneyContentStatus
  isPublicReady: boolean
}

export type JourneySubStop = {
  id: string
  stationId: string
  order: number
  title: string
  period?: string
  role?: string
  summary: string[]
  artifactIds: string[]
  sourceIds: string[]
  verification: JourneyVerificationStatus
  contentStatus: JourneyContentStatus
  isPublicReady: boolean
}

export type JourneyArtifactType =
  | 'photo'
  | 'screenshot'
  | 'poster'
  | 'document'
  | 'note'
  | 'video-thumbnail'
  | 'portfolio-page'
  | 'placeholder'

export type JourneyAssetStatus = 'available' | 'awaiting-export' | 'missing' | 'placeholder'

export type JourneyArtifact = {
  id: string
  stationId?: string
  subStopId?: string
  order: number
  type: JourneyArtifactType
  src?: string
  alt: string
  label: string
  caption: string
  sourceIds: string[]
  sourcePages?: number[]
  assetStatus: JourneyAssetStatus
  verification: JourneyVerificationStatus
  isPublicReady: boolean
}

export type JourneyNextRoute = {
  id: string
  title: string
  subtitle: string
  summary: string[]
  interests: string[]
  sourceIds: string[]
  verification: JourneyVerificationStatus
}

export type JourneyArchive = {
  version: string
  eraIds: string[]
  currentEraId: string
  currentStationId: string
  nextRouteId: string
  lastReviewed: string
}

export type JourneyAuditIssueSeverity = 'required-before-public' | 'optional-detail' | 'asset-needed'
export type JourneyAuditIssueStatus = 'open' | 'resolved'

export type JourneyAuditIssue = {
  id: string
  subject: string
  question: string
  relatedSourceIds: string[]
  severity: JourneyAuditIssueSeverity
  status: JourneyAuditIssueStatus
}
