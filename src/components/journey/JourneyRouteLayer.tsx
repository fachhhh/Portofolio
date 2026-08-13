import { useEffect, useState, type RefObject } from 'react'

type RoutePoint = { x: number; y: number }

type JourneyRouteLayerProps = {
  containerRef: RefObject<HTMLElement | null>
  nodeSelector: string
  measureKey: string
  variant: 'world' | 'region'
}

const samePoints = (left: RoutePoint[], right: RoutePoint[]) =>
  left.length === right.length && left.every((point, index) => (
    Math.abs(point.x - right[index].x) < 0.5 && Math.abs(point.y - right[index].y) < 0.5
  ))

export default function JourneyRouteLayer({
  containerRef,
  nodeSelector,
  measureKey,
  variant,
}: JourneyRouteLayerProps) {
  const [geometry, setGeometry] = useState({ width: 0, height: 0, points: [] as RoutePoint[] })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let frame = 0
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const containerRect = container.getBoundingClientRect()
        const points = Array.from(container.querySelectorAll<HTMLElement>(nodeSelector)).map(node => {
          const rect = node.getBoundingClientRect()
          return {
            x: rect.left - containerRect.left + rect.width / 2,
            y: rect.top - containerRect.top + rect.height / 2,
          }
        })
        const width = container.clientWidth
        const height = container.scrollHeight
        setGeometry(previous => (
          previous.width === width && previous.height === height && samePoints(previous.points, points)
            ? previous
            : { width, height, points }
        ))
      })
    }

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    Array.from(container.querySelectorAll<HTMLElement>(nodeSelector)).forEach(node => observer.observe(node))
    measure()

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [containerRef, measureKey, nodeSelector])

  if (geometry.points.length < 2) return null

  const points = geometry.points.map(point => `${point.x},${point.y}`).join(' ')
  return (
    <svg
      className={`journey-route-layer journey-route-layer--${variant}`}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline className="journey-route-layer__underlay" points={points} />
      <polyline className="journey-route-layer__line" points={points} />
    </svg>
  )
}
