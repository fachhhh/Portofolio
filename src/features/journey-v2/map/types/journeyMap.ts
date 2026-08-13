export type JourneyMapCategory = 'organization' | 'event' | 'milestone' | 'exploration'

export type JourneyMapEntryStatus = 'completed' | 'current' | 'locked'

export type JourneyMapMediaType = 'photo' | 'poster' | 'screenshot' | 'document'

export type JourneyMapMedia = {
  id: string
  type: JourneyMapMediaType
  src?: string
  alt: string
  caption: string
}

export type JourneyMapPosition = {
  x: number
  z: number
  elevation?: number
}

export type JourneyMapEntry = {
  id: string
  signalCode: string
  title: string
  shortTitle?: string
  category: JourneyMapCategory
  status: JourneyMapEntryStatus
  period: string
  role?: string
  organization?: string
  teaser: string
  description: string[]
  highlights: string[]
  tags: string[]
  districtId: string
  mapPosition: JourneyMapPosition
  media: JourneyMapMedia[]
  relatedQuestIds?: string[]
  contentStatus: 'placeholder' | 'draft' | 'final'
}

export type JourneyMapDistrictAccent = 'blue' | 'green' | 'yellow' | 'red'

export type JourneyMapDistrict = {
  id: string
  label: string
  shortLabel: string
  center: { x: number; z: number }
  size: { width: number; depth: number }
  elevation: number
  accent: JourneyMapDistrictAccent
  buildingDensity: 'low' | 'medium' | 'high'
}

export type JourneyMapBuilding = {
  id: string
  family: 'low' | 'medium' | 'landmark'
  districtId: string
  position: [number, number, number]
  scale: [number, number, number]
  rotationY: number
}

export type JourneyMapRoad = {
  id: string
  position: [number, number, number]
  size: [number, number]
  rotationY: number
  kind: 'primary' | 'secondary'
}

export type JourneyMapCameraPresetId = 'desktop' | 'tablet' | 'mobile' | 'zoomed'

export type JourneyMapCameraPreset = {
  id: JourneyMapCameraPresetId
  position: [number, number, number]
  target: [number, number, number]
  zoom: number
  minZoom: number
  maxZoom: number
  xBounds: [number, number]
  zBounds: [number, number]
  markerScale: number
}

export type JourneyMapRenderMode = 'webgl' | 'fallback'

export type JourneyMapScenePhase =
  | 'idle'
  | 'deploying'
  | 'covering'
  | 'revealing'
  | 'active'
  | 'flattening'
  | 'retracting'

export type JourneyMapAnchorRect = {
  left: number
  top: number
  width: number
  height: number
  centerX: number
  centerY: number
  viewportWidth: number
  viewportHeight: number
  fallback: boolean
}

export type JourneyMapCameraFocusRequest = {
  token: number
  entryId: string
  position: JourneyMapPosition
  mobile: boolean
}

export type JourneyMapModalOrigin = 'left' | 'right' | 'top' | 'bottom' | 'center'

export type JourneyMapCategoryFilter = JourneyMapCategory | 'all'

export type JourneyMapTriggerType =
  | 'map-marker'
  | 'marker-index'
  | 'floating-preview'
  | 'mobile-preview'
  | 'review'

export type JourneyMapInteractionState = {
  hoveredEntryId: string | null
  focusedEntryId: string | null
  selectedEntryId: string | null
  activeCategory: JourneyMapCategoryFilter
  activeMediaIndex: number
  modalOpen: boolean
  mobilePreviewEntryId: string | null
  renderMode: JourneyMapRenderMode
  webglFailed: boolean
  resetToken: number
  lastTriggerType: JourneyMapTriggerType | null
}
