import { useMemo } from 'react'
import type { JourneyMotionActiveState } from '../../../types/journeyMotion'

type JourneyRouteTraceProps = { state: JourneyMotionActiveState }

export default function JourneyRouteTrace({ state }: JourneyRouteTraceProps) {
  const route = useMemo(() => {
    const { sourceRect } = state
    const mobile = sourceRect.viewportWidth <= 620
    const endX = mobile ? sourceRect.viewportWidth * 0.5 : sourceRect.viewportWidth * 0.68
    const endY = mobile ? sourceRect.viewportHeight * 0.74 : sourceRect.viewportHeight * 0.58
    const pivotX = mobile ? sourceRect.centerX : (sourceRect.centerX + endX) * 0.5
    const pivotY = mobile ? (sourceRect.centerY + endY) * 0.48 : sourceRect.centerY
    return {
      points: `${sourceRect.centerX},${sourceRect.centerY} ${pivotX},${pivotY} ${pivotX},${endY} ${endX},${endY}`,
      endX,
      endY,
    }
  }, [state])

  return (
    <svg className="journey-motion-route" viewBox={`0 0 ${state.sourceRect.viewportWidth} ${state.sourceRect.viewportHeight}`} preserveAspectRatio="none">
      <polyline className="journey-motion-route__underlay" points={route.points} />
      <polyline className="journey-motion-route__line" points={route.points} pathLength="1" />
      <rect className="journey-motion-route__terminal" x={route.endX - 14} y={route.endY - 14} width="28" height="28" />
    </svg>
  )
}
