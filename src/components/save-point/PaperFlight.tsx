import { useEffect, useState } from 'react'
import './PaperFlight.css'

type PaperFlightPhase = 'lock' | 'fold' | 'anticipate' | 'fly'

interface PaperFlightProps {
  reducedMotion: boolean
  onComplete: () => void
}

export default function PaperFlight({ reducedMotion, onComplete }: PaperFlightProps) {
  const [phase, setPhase] = useState<PaperFlightPhase>('lock')

  useEffect(() => {
    const timers: number[] = []
    const schedule = (delay: number, next: PaperFlightPhase | null, callback?: () => void) => {
      timers.push(window.setTimeout(() => {
        if (next) setPhase(next)
        callback?.()
      }, delay))
    }

    if (reducedMotion) {
      schedule(70, 'fold')
      schedule(150, null, onComplete)
    } else {
      schedule(100, 'fold')
      schedule(500, 'anticipate')
      schedule(600, 'fly')
      schedule(1320, null, onComplete)
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [onComplete, reducedMotion])

  return (
    <div className={`paper-flight paper-flight--${phase}${reducedMotion ? ' paper-flight--reduced' : ''}`} aria-hidden="true">
      <div className="paper-flight__craft">
        <svg viewBox="0 0 240 160" role="presentation">
          <rect className="paper-flight__sheet" x="20" y="20" width="200" height="120" />
          <polygon className="paper-flight__left" points="20,20 120,80 20,140" />
          <polygon className="paper-flight__right" points="220,20 120,80 220,140" />
          <polygon className="paper-flight__wing" points="20,20 220,80 118,94" />
          <polygon className="paper-flight__body" points="118,94 220,80 104,108" />
        </svg>
      </div>
    </div>
  )
}
