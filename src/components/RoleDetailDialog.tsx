import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { color, font } from '../lib/tokens'
import { useReducedMotion } from '../lib/reducedMotion'
import MetadataTag from './MetadataTag'

/* ─── Role content ─────────────────────────────────────────────────────────── */

type TagColor = 'neutral' | 'red' | 'yellow' | 'green' | 'blue' | 'pink'

interface RoleContent {
  title: string
  paragraphs: [string, string]
  focus: string[]
  focusAccents: TagColor[]
  shadowColor: string
  related: { label: string; url: string }[]
}

const ROLE_CONTENT: Record<string, RoleContent> = {
  'data-explorer': {
    title: 'DATA EXPLORER',
    paragraphs: [
      'I approach problems by finding structure in noise. Whether it\'s user behavior logs, financial transactions, or sensor data, I start with the assumption that there\'s a pattern worth pursuing — then build the tools to surface it.',
      'This usually means exploratory analysis first, then modeling, then questioning whether the model is actually measuring what matters. I care about the difference between finding a pattern and understanding one.',
    ],
    focus: ['Exploratory Analysis', 'Feature Engineering', 'Data Pipelines', 'Python & SQL', 'Statistical Modeling'],
    focusAccents: ['yellow', 'green', 'blue', 'yellow', 'green'],
    shadowColor: 'var(--color-yellow-400)',
    related: [
      { label: 'Exploratory Data Analysis', url: 'https://en.wikipedia.org/wiki/Exploratory_data_analysis' },
      { label: 'Feature Engineering', url: 'https://en.wikipedia.org/wiki/Feature_engineering' },
      { label: 'Data Wrangling', url: 'https://en.wikipedia.org/wiki/Data_wrangling' },
      { label: 'Machine Learning', url: 'https://en.wikipedia.org/wiki/Machine_learning' },
    ],
  },
  'interface-designer': {
    title: 'INTERFACE DESIGNER',
    paragraphs: [
      'I think about interfaces as arguments — every choice about layout, hierarchy, and interaction is a claim about how people think. My job is to make those claims visible and then test whether they hold.',
      'I\'m drawn to the edge cases: what happens when the data is incomplete, when the user is distracted, when the system is slow. Good interface design survives those moments without becoming a burden.',
    ],
    focus: ['Information Architecture', 'Interaction Design', 'Design Systems', 'Accessibility', 'Prototyping'],
    focusAccents: ['blue', 'yellow', 'green', 'blue', 'yellow'],
    shadowColor: 'var(--color-blue-300)',
    related: [
      { label: 'Human–Computer Interaction', url: 'https://en.wikipedia.org/wiki/Human%E2%80%93computer_interaction' },
      { label: 'Information Architecture', url: 'https://en.wikipedia.org/wiki/Information_architecture' },
      { label: 'Interaction Design', url: 'https://en.wikipedia.org/wiki/Interaction_design' },
      { label: 'Web Accessibility', url: 'https://en.wikipedia.org/wiki/Web_accessibility' },
    ],
  },
  'software-builder': {
    title: 'SOFTWARE BUILDER',
    paragraphs: [
      'I build things that have to work under real conditions: multiple users, incomplete inputs, changing requirements, and someone\'s production data on the line. I write code with that reality in mind, not an idealized version of it.',
      'The technical decisions I find most interesting aren\'t about which framework to use — they\'re about what the system needs to be true in order to be trustworthy. I start there and work backward.',
    ],
    focus: ['System Design', 'Backend Engineering', 'API Design', 'Performance', 'TypeScript & Python'],
    focusAccents: ['red', 'yellow', 'green', 'blue', 'red'],
    shadowColor: 'var(--color-ink-700)',
    related: [
      { label: 'Software Architecture', url: 'https://en.wikipedia.org/wiki/Software_architecture' },
      { label: 'API Design', url: 'https://en.wikipedia.org/wiki/API' },
      { label: 'Software Engineering', url: 'https://en.wikipedia.org/wiki/Software_engineering' },
      { label: 'System Design', url: 'https://en.wikipedia.org/wiki/Systems_design' },
    ],
  },
}

/* Star-pattern data URI — darker, larger tile, lower opacity */
const STAR_BG_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cpath d='M32 6 L35.6 28 L58 32 L35.6 36 L32 58 L28.4 36 L6 32 L28.4 28 Z' fill='%23242025' opacity='0.18'/%3E%3C/svg%3E\")"

function getFocusable(el: HTMLElement): HTMLElement[] {
  return Array.from(
    el.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex="0"]'
    )
  )
}

/* ─── Component ────────────────────────────────────────────────────────────── */

interface RoleDetailDialogProps {
  roleId: string
  onClose: () => void
}

export default function RoleDetailDialog({ roleId, onClose }: RoleDetailDialogProps) {
  const reducedMotion = useReducedMotion()
  const [isClosing, setIsClosing] = useState(false)
  const dialogRef = useRef<HTMLDivElement | null>(null)

  const role = ROLE_CONTENT[roleId]
  if (!role) return null

  const handleClose = useCallback(() => {
    if (reducedMotion) { onClose(); return }
    if (isClosing) return
    setIsClosing(true)
    setTimeout(onClose, 400)
  }, [onClose, reducedMotion, isClosing])

  /* Body scroll lock */
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  /* Focus first element on open */
  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    const focusable = getFocusable(el)
    focusable[0]?.focus()
  }, [])

  /* Focus trap + Escape */
  useEffect(() => {
    const el = dialogRef.current
    if (!el) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); handleClose(); return }
      if (e.key !== 'Tab') return

      const els = getFocusable(el)
      const idx = els.indexOf(document.activeElement as HTMLElement)

      e.preventDefault()
      if (e.shiftKey) {
        const prev = idx <= 0 ? els.length - 1 : idx - 1
        els[prev]?.focus()
      } else {
        const next = idx >= els.length - 1 ? 0 : idx + 1
        els[next]?.focus()
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleClose])

  const handleBackdropClick = useCallback(() => handleClose(), [handleClose])

  /* Animation helpers */
  const entryAnim = (keyframe: string, dur: number, delay: number, ease = 'var(--ease-snappy)') =>
    reducedMotion || isClosing ? undefined : `${keyframe} ${dur}ms ${ease} ${delay}ms backwards`

  return createPortal(
    /* Backdrop */
    <div
      aria-hidden={undefined}
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(10, 9, 11, 0.88)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: 'clamp(12px, 4vw, 48px)',
        animation: isClosing
          ? 'dialog-backdrop-out 200ms ease 180ms both'
          : reducedMotion
          ? undefined
          : 'dialog-backdrop-in 120ms ease both',
      }}
    >
      {/* Panel */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="rdialog-title"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(560px, 100%)',
          maxHeight: 'min(86vh, 740px)',
          overflowY: 'auto',
          overflowX: 'hidden',
          background: color.ink900,
          backgroundImage: STAR_BG_URL,
          backgroundSize: '64px 64px',
          border: `4px solid ${color.paper50}`,
          boxShadow: `10px 10px 0 ${role.shadowColor}`,
          /* Notched top-right corner — irregular silhouette */
          clipPath: 'polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)',
          animation: isClosing
            ? 'dialog-panel-exit 380ms var(--ease-hard-exit) forwards'
            : reducedMotion
            ? undefined
            : 'dialog-panel-slam 400ms var(--ease-overshoot) 60ms backwards',
        }}
      >
        {/* ── Header plate ──────────────────────────────────────────────────── */}
        <div
          style={{
            background: color.ink800,
            padding: '20px 52px 18px 24px',
            borderBottom: `2px solid ${color.ink700}`,
            position: 'sticky',
            top: 0,
            zIndex: 1,
          }}
        >
          {/* Overline */}
          <div
            style={{
              fontFamily: font.mono,
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: color.yellow400,
              marginBottom: '8px',
              animation: entryAnim('dialog-content-up', 140, 60, 'var(--ease-snappy)'),
            }}
          >
            ROLE DOSSIER
          </div>

          {/* Title */}
          <h2
            id="rdialog-title"
            style={{
              margin: 0,
              fontFamily: font.display,
              fontSize: 'clamp(1.5rem, 4vw, 2.25rem)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              textTransform: 'uppercase',
              color: color.paper50,
              animation: entryAnim('dialog-panel-slam', 180, 70, 'var(--ease-overshoot)'),
            }}
          >
            {role.title}
          </h2>

          {/* Close button */}
          <CloseButton onClose={handleClose} />
        </div>

        {/* ── Body ──────────────────────────────────────────────────────────── */}
        <div style={{ padding: '24px' }}>

          {/* Paragraphs */}
          <div
            style={{
              background: color.ink950,
              padding: '16px 18px',
              marginBottom: '24px',
              border: `1px solid ${color.ink800}`,
              animation: entryAnim('dialog-content-up', 160, 90, 'var(--ease-snappy)'),
            }}
          >
            {role.paragraphs.map((p, i) => (
              <p
                key={i}
                style={{
                  margin: i === 0 ? 0 : '12px 0 0',
                  fontFamily: font.body,
                  fontSize: 'clamp(0.875rem, 1.1vw, 0.9375rem)',
                  lineHeight: 1.65,
                  color: color.paper300,
                }}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Possible Focus chips */}
          <div
            style={{
              marginBottom: '24px',
              animation: entryAnim('dialog-content-up', 140, 120, 'var(--ease-snappy)'),
            }}
          >
            <div
              style={{
                fontFamily: font.ui,
                fontSize: '0.8125rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: color.yellow400,
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span style={{ width: '14px', height: '2px', background: 'currentColor', display: 'inline-block', flexShrink: 0 }} />
              POSSIBLE FOCUS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {role.focus.map((item, i) => (
                <span
                  key={item}
                  style={{
                    animation: entryAnim('dialog-chip-enter', 140, 130 + i * 24),
                  }}
                >
                  <MetadataTag label={item} accent={role.focusAccents[i] ?? 'neutral'} />
                </span>
              ))}
            </div>
          </div>

          {/* Related topics */}
          <div
            style={{
              animation: entryAnim('dialog-content-up', 140, 170, 'var(--ease-snappy)'),
            }}
          >
            <div
              style={{
                fontFamily: font.ui,
                fontSize: '0.8125rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: color.paper100,
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span style={{ width: '14px', height: '2px', background: 'currentColor', display: 'inline-block', flexShrink: 0 }} />
              RELATED TOPICS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {role.related.map((link, i) => (
                <RelatedLink
                  key={link.label}
                  label={link.label}
                  url={link.url}
                  animStyle={entryAnim('dialog-chip-enter', 140, 190 + i * 22)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

/* ─── Sub-components ────────────────────────────────────────────────────────── */

function CloseButton({ onClose }: { onClose: () => void }) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      type="button"
      data-close-btn
      onClick={onClose}
      aria-label="Close dialog"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'absolute',
        top: '14px',
        right: '14px',
        width: '36px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: hovered ? color.red500 : color.ink950,
        border: `2px solid ${hovered ? color.yellow400 : color.paper300}`,
        color: hovered ? color.paper50 : color.paper50,
        fontFamily: font.mono,
        fontSize: '0.875rem',
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'border-color 120ms ease, color 120ms ease, background-color 120ms ease',
        /* 44x44 touch target via padding compensation */
        minWidth: '44px',
        minHeight: '44px',
        borderRadius: '0',
      }}
    >
      ✕
    </button>
  )
}

function RelatedLink({ label, url, animStyle }: { label: string; url: string; animStyle?: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${label} — opens Wikipedia in new tab`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '9px 0',
        borderBottom: `1px solid ${color.ink800}`,
        textDecoration: 'none',
        color: hovered ? color.yellow400 : color.paper300,
        transition: 'color 120ms ease',
        animation: animStyle,
      }}
    >
      <span
        style={{
          fontFamily: font.ui,
          fontSize: '0.8125rem',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: font.mono,
          fontSize: '0.75rem',
          color: hovered ? color.yellow400 : color.ink700,
          transition: 'color 120ms ease',
          flexShrink: 0,
          marginLeft: '8px',
        }}
      >
        ↗
      </span>
    </a>
  )
}
