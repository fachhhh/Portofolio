import { useEffect, useState, type CSSProperties } from 'react'

interface Props {
  /** forward = menu→status, back = status→menu */
  direction: 'forward' | 'back'
  color: string
  label: string
  onCovered: () => void
  onComplete: () => void
  reducedMotion: boolean
}

type Phase = 'entering' | 'covered' | 'exiting'

const SIDES = ['top', 'right', 'bottom', 'left'] as const
type Side = typeof SIDES[number]

const CLIP: Record<Side, string> = {
  top:    'polygon(0% 0%, 100% 0%, 50% 50%)',
  right:  'polygon(100% 0%, 100% 100%, 50% 50%)',
  bottom: 'polygon(0% 100%, 100% 100%, 50% 50%)',
  left:   'polygon(0% 0%, 0% 100%, 50% 50%)',
}

/* Forward: top leads; back: left leads. Complements but stays related. */
const ENTER_DELAYS: Record<'forward' | 'back', Record<Side, number>> = {
  forward: { top: 0, bottom: 20, right: 35, left: 45 },
  back:    { left: 0, right: 20, bottom: 35, top: 45 },
}

const EXIT_DELAYS: Record<'forward' | 'back', Record<Side, number>> = {
  forward: { top: 0, right: 20, bottom: 35, left: 50 },
  back:    { top: 0, left: 20, right: 35, bottom: 50 },
}

/* Timing (forward: ~880ms total; back: ~780ms total) */
const DUR = {
  forward: { enter: 340, exit: 310, hold: 110 },
  back:    { enter: 300, exit: 280, hold: 90  },
}

export default function FourWayShardTransition({
  direction, color, label, onCovered, onComplete, reducedMotion,
}: Props) {
  const [phase, setPhase] = useState<Phase>('entering')

  useEffect(() => {
    const { enter, exit, hold } = DUR[direction]
    const maxEnterDelay = 45
    const maxExitDelay  = 50

    if (reducedMotion) {
      onCovered()
      const t = setTimeout(onComplete, 100)
      return () => clearTimeout(t)
    }

    const coverAt = enter + maxEnterDelay + 30
    const exitAt  = coverAt + hold
    const doneAt  = exitAt + exit + maxExitDelay + 20

    const t1 = setTimeout(() => { setPhase('covered'); onCovered() }, coverAt)
    const t2 = setTimeout(() => setPhase('exiting'), exitAt)
    const t3 = setTimeout(onComplete, doneAt)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const { enter: enterDur, exit: exitDur } = DUR[direction]
  const enterDelays = ENTER_DELAYS[direction]
  const exitDelays  = EXIT_DELAYS[direction]

  const enterAnim = (side: Side): string =>
    `fws-${side}-enter ${enterDur}ms var(--ease-overshoot) ${enterDelays[side]}ms both`

  const exitAnim = (side: Side): string =>
    `fws-${side}-exit ${exitDur}ms var(--ease-hard-exit) ${exitDelays[side]}ms both`

  const shardBase: CSSProperties = {
    position: 'absolute',
    inset: 0,
    background: color,
    filter: 'drop-shadow(2px 0 0 var(--color-ink-950)) drop-shadow(-2px 0 0 var(--color-ink-950)) drop-shadow(0 2px 0 var(--color-ink-950)) drop-shadow(0 -2px 0 var(--color-ink-950))',
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 20,
        overflow: 'hidden',
        pointerEvents: 'all',
      }}
    >
      {SIDES.map(side => (
        <div
          key={side}
          style={{
            ...shardBase,
            clipPath: CLIP[side],
            animation:
              reducedMotion   ? undefined :
              phase === 'entering' ? enterAnim(side) :
              phase === 'exiting'  ? exitAnim(side)  :
              undefined,
          }}
        />
      ))}

      {phase === 'covered' && label && !reducedMotion && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: 'clamp(0.5rem, 1vw, 0.6875rem)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(10,9,11,0.5)',
              fontWeight: 600,
              userSelect: 'none',
              animation: 'rpc-impact-snap 40ms ease 0ms both',
            }}
          >
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
