export type JourneyMotionType =
  | 'menu-to-journey'
  | 'journey-to-menu'
  | 'world-to-region'
  | 'region-to-world'
  | 'region-to-station'
  | 'station-to-region'
  | 'station-transfer'
  | 'station-to-district'
  | 'district-to-station'
  | 'district-to-region'

export type JourneyMotionReviewAction =
  | 'menu-to-journey'
  | 'journey-to-menu'
  | 'world-to-region'
  | 'region-to-world'
  | 'region-to-station'
  | 'station-to-region'
  | 'station-transfer-previous'
  | 'station-transfer-next'
  | 'station-to-district'
  | 'district-to-station'
  | 'district-to-region'

export type JourneyMotionPhase =
  | 'measure'
  | 'ticket-punch'
  | 'route-trace'
  | 'route-retrace'
  | 'ticket-form'
  | 'gate-impact'
  | 'fold'
  | 'route-highlight'
  | 'arrival-impact'
  | 'station-retract'
  | 'retract'
  | 'transfer'
  | 'anchor-lift'
  | 'pullback'
  | 'district-collapse'
  | 'route-return'
  | 'cover'
  | 'commit'
  | 'reveal'
  | 'dock'
  | 'settle'
  | 'region-reveal'
  | 'world-reveal'
  | 'station-reveal'
  | 'district-reveal'
  | 'station-restore'
  | 'region-restore'

export type JourneyAnchorRect = {
  left: number
  top: number
  width: number
  height: number
  right: number
  bottom: number
  centerX: number
  centerY: number
  viewportWidth: number
  viewportHeight: number
}

export type JourneyMotionIdleState = { type: 'idle' }

export type JourneyMotionActiveState = {
  type: JourneyMotionType
  phase: JourneyMotionPhase
  sourceRect: JourneyAnchorRect
  destinationRect: JourneyAnchorRect | null
  direction?: 'previous' | 'next' | 'forward' | 'back'
  eraId?: string
  stationId?: string
  toStationId?: string
  fromStationId?: string
  artifactId?: string | null
  label: string
  routeCode: string
  accent: 'green' | 'blue' | 'yellow' | 'red' | 'pink'
  reducedMotion: boolean
  committed: boolean
}

export type JourneyMotionState = JourneyMotionIdleState | JourneyMotionActiveState

export type JourneyAnchorTarget = string | HTMLElement | null | undefined

export type JourneyTransitionRequest = {
  type: JourneyMotionType
  sourceAnchor?: JourneyAnchorTarget | (() => JourneyAnchorTarget)
  destinationAnchor?: JourneyAnchorTarget | (() => JourneyAnchorTarget)
  direction?: JourneyMotionActiveState['direction']
  eraId?: string
  stationId?: string
  toStationId?: string
  fromStationId?: string
  artifactId?: string | null
  label: string
  routeCode: string
  accent?: JourneyMotionActiveState['accent']
  commit: () => void
  restoreScroll?: () => void
  resolveFocus?: () => HTMLElement | null
  onComplete?: () => void
}
