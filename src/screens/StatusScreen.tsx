import { useState, useEffect, useCallback, useRef } from 'react'
import { color, font, transition } from '../lib/tokens'
import { useReducedMotion } from '../lib/reducedMotion'
import BackControl from '../components/BackControl'
import PortraitVisual from '../components/PortraitVisual'
import MetadataTag from '../components/MetadataTag'
import RoleDetailDialog from '../components/RoleDetailDialog'
import SoundToggle from '../components/SoundToggle'
import { playSound } from '../lib/sound'

/* ─── Content ──────────────────────────────────────────────────────────────── */

const ROLE_LABELS = [
  { id: 'data-explorer',      label: 'DATA EXPLORER',      personality: 'pulse'       },
  { id: 'interface-designer', label: 'INTERFACE DESIGNER', personality: 'frame-shift' },
  { id: 'software-builder',   label: 'SOFTWARE BUILDER',   personality: 'block'       },
] as const

const INTERESTS = [
  { label: 'Fintech & BI',          accent: 'yellow' as const },
  { label: 'Data Visualization',    accent: 'blue'   as const },
  { label: 'Machine Learning',      accent: 'green'  as const },
  { label: 'Computer Vision',       accent: 'green'  as const },
  { label: 'UI / Design Systems',   accent: 'blue'   as const },
  { label: 'Software Architecture', accent: 'red'    as const },
  { label: 'EdTech & AI Impact',    accent: 'pink'   as const },
  { label: 'Game Systems',          accent: 'red'    as const },
]

const CURRENT_STATUS_LINES = [
  'Shipping WorthFlow (offline-first Family Financial OS) into Family Beta.',
  'Benchmarking classical Computer Vision vs Deep Learning & building NBA Biz Lab.',
  'Crafting expressive UI systems, cloud SaaS, and experimental Godot gameplay.',
  'Preparing for internships & engineering roles in Indonesia and Japan (FAST OFFER).',
]

const LANGUAGES = [
  { label: 'INDONESIAN', level: 'NATIVE' },
  { label: 'ENGLISH',    level: 'PROFESSIONAL' },
  { label: 'JAPANESE',   level: 'ELEMENTARY / FAST OFFER' },
] as const

const CONTACT_LINKS = [
  { id: 'email',    label: 'Email',     href: 'mailto:fachhhhs.01@gmail.com',              display: 'fachhhhs.01@gmail.com' },
  { id: 'linkedin', label: 'LinkedIn',  href: 'https://www.linkedin.com/in/hadyanfachri/', display: 'hadyanfachri', external: true },
  { id: 'instagram',label: 'Instagram', href: 'https://www.instagram.com/hfachrii/',        display: 'hfachrii',     external: true },
  { id: 'github',   label: 'GitHub',    href: 'https://github.com/fachhhh',                 display: 'fachhhh',      external: true },
  { id: 'cv',       label: 'Resume / CV', href: '/fachri%27s%20cv.pdf',                     display: 'DOWNLOAD PDF ↓', download: "fachri's cv.pdf" },
] as const

/* ─── RoleTrigger ──────────────────────────────────────────────────────────── */

type RolePersonality = 'pulse' | 'frame-shift' | 'block'

interface RoleTriggerProps {
  label: string
  personality: RolePersonality
  isOpen: boolean
  onOpen: () => void
  triggerRef: React.Ref<HTMLButtonElement>
  size?: 'default' | 'hero'
  animStyle?: string
}

function RoleTrigger({ label, personality, isOpen, onOpen, triggerRef, size = 'default', animStyle }: RoleTriggerProps) {
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const reducedMotion = useReducedMotion()

  const isHero      = size === 'hero'
  const isPulse     = personality === 'pulse'
  const isFrameShift = personality === 'frame-shift'

  const baseStyle: React.CSSProperties = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: isHero ? '72px' : '44px',
    padding: isHero ? '20px 48px' : '8px 18px',
    fontFamily: font.ui,
    fontSize: isHero ? '1.125rem' : '0.8125rem',
    fontWeight: 700,
    letterSpacing: isHero ? '0.05em' : '0.08em',
    textTransform: 'uppercase',
    lineHeight: 1,
    borderRadius: '0',
    cursor: 'pointer',
    userSelect: 'none',
    overflow: 'hidden',
    transition: transition('background, color, border-color, box-shadow, transform, outline-color, outline-offset'),
    animation: animStyle,
  }

  const shadowSize = isHero ? '9px 9px 0' : '5px 5px 0'
  const shadowDark = isHero ? '9px 9px 0' : '5px 5px 0'

  /* ── PULSE (DATA EXPLORER) ─────────────────────────────────────────────── */
  if (isPulse) {
    const hoverAnim = !reducedMotion && hovered && !isOpen
      ? 'role-de-heartbeat 560ms var(--ease-snappy) 0ms 1 forwards'
      : undefined
    return (
      <button
        type="button"
        aria-pressed={isOpen}
        aria-haspopup="dialog"
        ref={triggerRef}
        onClick={onOpen}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setPressed(false) }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        style={{
          ...baseStyle,
          /* Extra right padding gives DATA EXPLORER distinctive width */
          paddingRight: isHero ? '64px' : '18px',
          background: isOpen ? color.red500 : 'transparent',
          color: isOpen ? color.paper50 : hovered ? color.yellow400 : color.paper300,
          border: `2px solid ${isOpen ? color.red500 : hovered ? color.yellow400 : color.paper50}`,
          transform: pressed
            ? 'rotate(-1.5deg) translate(2px, 2px)'
            : isOpen
            ? 'rotate(-1.5deg) translate(-2px, -2px)'
            : 'rotate(-1.5deg)',
          boxShadow: isOpen
            ? `${shadowSize} ${color.yellow400}`
            : hovered
            ? `${shadowSize} ${color.yellow400}`
            : `${shadowDark} ${color.ink800}`,
          animation: hoverAnim ?? animStyle,
        }}
      >
        {hovered && !isOpen && !reducedMotion && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              width: '100%',
              height: '1px',
              background: color.yellow400,
              animation: 'role-de-scan 420ms linear 80ms 1',
              pointerEvents: 'none',
            }}
          />
        )}
        {label}
      </button>
    )
  }

  /* ── FRAME SHIFT (INTERFACE DESIGNER) ─────────────────────────────────── */
  if (isFrameShift) {
    return (
      <button
        type="button"
        aria-pressed={isOpen}
        aria-haspopup="dialog"
        ref={triggerRef}
        onClick={onOpen}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setPressed(false) }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        style={{
          ...baseStyle,
          background: isOpen ? color.red500 : 'transparent',
          color: isOpen ? color.paper50 : hovered ? color.paper50 : color.paper300,
          border: `2px solid ${isOpen ? color.red500 : hovered ? color.paper50 : color.paper300}`,
          outline: `2px solid ${isOpen ? color.red500 : hovered ? color.paper50 : color.ink800}`,
          outlineOffset: hovered && !isOpen ? '4px' : '2px',
          transform: pressed
            ? 'translate(2px, 2px)'
            : isOpen
            ? 'translate(-2px, -2px)'
            : hovered
            ? 'translateY(-3px)'
            : 'none',
          boxShadow: isOpen
            ? `${shadowSize} ${color.blue300}`
            : hovered
            ? `${shadowSize} ${color.blue300}`
            : `${shadowDark} ${color.ink800}`,
          animation: !reducedMotion && hovered && !isOpen && !pressed
            ? 'role-id-frame-out 400ms var(--ease-snappy) 0ms 1'
            : animStyle,
        }}
      >
        {label}
      </button>
    )
  }

  /* ── BLOCK (SOFTWARE BUILDER) ──────────────────────────────────────────── */
  return (
    <button
      type="button"
      aria-pressed={isOpen}
      aria-haspopup="dialog"
      ref={triggerRef}
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false) }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      style={{
        ...baseStyle,
        background: isOpen ? color.red500 : color.ink800,
        color: isOpen ? color.paper50 : hovered ? color.paper50 : color.paper300,
        border: `2px solid ${isOpen ? color.red500 : hovered ? color.paper300 : color.ink700}`,
        transform: pressed
          ? 'translate(2px, 2px)'
          : isOpen
          ? 'translate(-2px, -2px)'
          : 'none',
        boxShadow: isOpen
          ? `${shadowSize} ${color.ink950}`
          : hovered
          ? `${isHero ? '9px 9px 0' : '7px 7px 0'} ${color.ink950}`
          : `${shadowDark} ${color.ink700}`,
        animation: !reducedMotion && hovered && !isOpen && !pressed
          ? 'role-sb-deepen 360ms var(--ease-snappy) 0ms 1'
          : animStyle,
      }}
    >
      {!isOpen && (
        <>
          <span aria-hidden="true" style={{ position: 'absolute', top: '4px', left: '4px', width: '4px', height: '4px', background: color.ink700 }} />
          <span aria-hidden="true" style={{ position: 'absolute', top: '4px', right: '4px', width: '4px', height: '4px', background: color.ink700 }} />
          <span aria-hidden="true" style={{ position: 'absolute', bottom: '4px', left: '4px', width: '4px', height: '4px', background: color.ink700 }} />
          <span aria-hidden="true" style={{ position: 'absolute', bottom: '4px', right: '4px', width: '4px', height: '4px', background: color.ink700 }} />
        </>
      )}
      {label}
    </button>
  )
}

/* ─── ContactLink ──────────────────────────────────────────────────────────── */

interface ContactLinkProps {
  label: string
  href: string
  display: string
  external?: boolean
  download?: string
}

function ContactLink({ label, href, display, external = false, download }: ContactLinkProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={external ? `${label}: ${display} (opens in new tab)` : `${label}: ${display}`}
      onMouseEnter={() => { setHovered(true); playSound('hover') }}
      onMouseLeave={() => setHovered(false)}
      onClick={() => playSound('select')}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        padding: '12px 16px',
        minHeight: '44px',
        border: `2px solid ${hovered ? color.yellow400 : color.ink700}`,
        textDecoration: 'none',
        transform: hovered ? 'translate(-2px, -2px)' : 'none',
        boxShadow: hovered ? `4px 4px 0 ${color.ink800}` : 'none',
        transition: transition('border-color, transform, box-shadow'),
      }}
    >
      <span
        style={{
          fontFamily: font.mono,
          fontSize: '0.5625rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: hovered ? color.yellow400 : color.paper300,
          opacity: hovered ? 1 : 0.8,
          transition: transition('color'),
        }}
      >
        {label}{external && ' ↗'}
      </span>
      <span
        style={{
          fontFamily: font.mono,
          fontSize: '0.6875rem',
          letterSpacing: '0.04em',
          color: hovered ? color.paper50 : color.paper300,
          transition: transition('color'),
          wordBreak: 'break-all',
        }}
      >
        {display}
      </span>
    </a>
  )
}

/* ─── StatusScreen ─────────────────────────────────────────────────────────── */

interface StatusScreenProps {
  onBack: () => void
  isEntering?: boolean
  isLeaving?: boolean
  portraitSrc?: string
}

export default function StatusScreen({ onBack, isEntering = false, isLeaving = false, portraitSrc }: StatusScreenProps) {
  const reducedMotion = useReducedMotion()
  const [dialogOpen, setDialogOpen]     = useState(false)
  const [dialogRoleId, setDialogRoleId] = useState<string | null>(null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])

  /* Escape → back (only when no dialog is open) */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !dialogOpen) onBack()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onBack, dialogOpen])

  const handleRoleOpen = useCallback((id: string) => {
    playSound('confirm')
    setDialogRoleId(id)
    setDialogOpen(true)
  }, [])

  const handleDialogClose = useCallback(() => {
    playSound('back')
    const idx = ROLE_LABELS.findIndex(r => r.id === dialogRoleId)
    setDialogOpen(false)
    setTimeout(() => {
      if (idx >= 0) triggerRefs.current[idx]?.focus()
    }, 16)
  }, [dialogRoleId])

  /* Entrance animation helper */
  const anim = useCallback((keyframe: string, dur: number, delay: number, ease = 'var(--ease-overshoot)'): string | undefined => {
    if (!isEntering || reducedMotion) return undefined
    return `${keyframe} ${dur}ms ${ease} ${delay}ms backwards`
  }, [isEntering, reducedMotion])

  return (
    <div
      className="texture-grain"
      style={{
        position: 'fixed',
        inset: 0,
        background: color.ink950,
        overflowY: 'auto',
        opacity: isLeaving ? 0 : 1,
        transition: isLeaving ? 'opacity 180ms ease' : undefined,
      }}
    >
      <article
        className="status-article"
        style={{
          maxWidth: '1344px',
          margin: '0 auto',
          padding: '0 48px 80px',
          position: 'relative',
          zIndex: 1,
        }}
      >

        {/* Ghost background word — editorial decoration */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '60px',
            right: '-16px',
            fontFamily: font.display,
            fontSize: 'clamp(5rem, 13vw, 10rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 0.82,
            color: 'transparent',
            WebkitTextStroke: `1px ${color.ink800}`,
            textTransform: 'uppercase',
            userSelect: 'none',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          STATUS
        </div>

        {/* ── Header bar ────────────────────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '28px 0 24px',
            borderBottom: `1px solid ${color.ink800}`,
            marginBottom: '48px',
            flexWrap: 'wrap',
            gap: '12px',
            position: 'relative',
            zIndex: 1,
            animation: anim('status-stagger-up', 200, 120, 'var(--ease-snappy)'),
          }}
        >
          <BackControl label="BACK" onBack={onBack} showEscHint />
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <SoundToggle compact />
            <span
              style={{
                fontFamily: font.mono,
                fontSize: '0.625rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: color.paper300,
                opacity: 0.75,
              }}
            >
              01 — STATUS
            </span>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════════ */}
        {/* ZONE 1 — IDENTITY HERO                                             */}
        {/* ════════════════════════════════════════════════════════════════════ */}

        <div className="status-hero" style={{ position: 'relative', zIndex: 1 }}>

          {/* ── LEFT: Name + identity + bio + education ─────────────────────── */}
          <div className="status-identity">

            {/* Name block */}
            <div style={{ animation: anim('status-slam', 240, 240), marginBottom: '20px' }}>
              <h1 style={{ margin: 0, lineHeight: 1, userSelect: 'none' }}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: font.display,
                    fontSize: 'clamp(2.75rem, 6vw, 4.5rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    lineHeight: 0.88,
                    color: 'transparent',
                    WebkitTextStroke: '2px var(--color-paper-50)',
                    textTransform: 'uppercase',
                  }}
                >
                  HADYAN
                </span>
                <span
                  style={{
                    display: 'block',
                    fontFamily: font.display,
                    fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    lineHeight: 0.82,
                    color: color.paper50,
                    textShadow: '8px 8px 0 var(--color-yellow-400)',
                    textTransform: 'uppercase',
                    marginTop: '2px',
                  }}
                >
                  FACHRI
                </span>
              </h1>
            </div>

            {/* Role line + education row */}
            <div
              style={{
                marginBottom: '24px',
                animation: anim('status-stagger-up', 200, 320, 'var(--ease-snappy)'),
              }}
            >
              <div
                aria-hidden="true"
                style={{ width: '48px', height: '3px', background: color.red500, marginBottom: '12px' }}
              />
              <p
                style={{
                  margin: '0 0 10px',
                  fontFamily: font.ui,
                  fontSize: 'clamp(0.875rem, 1.4vw, 1.125rem)',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textTransform: 'uppercase',
                  color: color.yellow400,
                  lineHeight: 1.1,
                }}
              >
                DATA, SYSTEMS + INTERFACES
              </p>

              {/* Education integrated into identity — Option C */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  paddingTop: '10px',
                  borderTop: `1px solid ${color.ink800}`,
                }}
              >
                <span
                  style={{
                    fontFamily: font.mono,
                    fontSize: '0.5625rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: color.yellow400,
                  }}
                >
                  EDU
                </span>
                <span
                  style={{
                    fontFamily: font.ui,
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: color.paper200,
                  }}
                >
                  Computer Science
                </span>
                <span style={{ fontFamily: font.mono, fontSize: '0.5625rem', color: color.ink700 }}>·</span>
                <span
                  style={{
                    fontFamily: font.body,
                    fontSize: '0.8125rem',
                    color: color.paper300,
                    fontStyle: 'italic',
                  }}
                >
                  Universitas Indonesia
                </span>
              </div>
            </div>

            {/* Bio */}
            <div
              style={{
                maxWidth: '56ch',
                animation: anim('status-stagger-up', 200, 380, 'var(--ease-snappy)'),
              }}
            >
              <p
                style={{
                  margin: '0 0 12px',
                  fontFamily: font.body,
                  fontSize: 'clamp(0.9375rem, 1.2vw, 1.0625rem)',
                  lineHeight: 1.65,
                  color: color.paper300,
                }}
              >
                I like finding patterns in data, building the systems behind them,
                and questioning whether the interface actually makes sense for the people using it.
              </p>
              <p
                style={{
                  margin: 0,
                  fontFamily: font.body,
                  fontSize: 'clamp(0.9375rem, 1.2vw, 1.0625rem)',
                  lineHeight: 1.65,
                  color: color.paper300,
                }}
              >
                Right now, I'm exploring fintech, machine learning, computer vision,
                and the messy space where technical decisions meet human behavior.
              </p>
            </div>

          </div>

          {/* ── RIGHT: Portrait only (education moved to identity) ──────────── */}
          <div className="status-portrait-zone" aria-label="Profile visual">

            {/* Faint dossier annotation */}
            <div
              aria-hidden="true"
              style={{
                fontFamily: font.mono,
                fontSize: '0.5625rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: color.paper300,
                opacity: 0.68,
                marginBottom: '10px',
                textAlign: 'right',
              }}
            >
              ◼ SUBJECT VISUAL ◼
            </div>

            {/* Portrait */}
            <div
              style={{
                width: '100%',
                aspectRatio: '3 / 4',
                maxWidth: '380px',
                animation: anim('status-slam', 260, 260),
              }}
            >
              <PortraitVisual src={portraitSrc} size="page" isActive />
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════════ */}
        {/* ZONE 2 — ROLE SELECTOR                                             */}
        {/* ════════════════════════════════════════════════════════════════════ */}

        <div
          style={{
            marginTop: '64px',
            paddingTop: '40px',
            borderTop: `2px solid ${color.ink800}`,
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Section header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '16px',
              marginBottom: '28px',
              animation: anim('status-stagger-up', 200, 480, 'var(--ease-snappy)'),
            }}
          >
            <span
              style={{
                fontFamily: font.mono,
                fontSize: '0.5625rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: color.red500,
              }}
            >
              ROLE FILES
            </span>
            <span
              aria-hidden="true"
              style={{
                flex: 1,
                height: '1px',
                background: color.ink800,
                display: 'block',
              }}
            />
            <span
              style={{
                fontFamily: font.mono,
                fontSize: '0.625rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: color.paper300,
                opacity: 0.78,
              }}
            >
              CURRENTLY WORKING AS
            </span>
          </div>

          {/* Horizontal role band — Option C: one row with vertical offsets */}
          <div
            role="group"
            aria-label="Role dossiers — click to open"
            className="role-band"
          >
            {/* DATA EXPLORER — highest position, most forward */}
            <div
              className="role-de"
              style={{ animation: anim('status-stagger-up', 200, 520, 'var(--ease-snappy)') }}
            >
              <RoleTrigger
                label={ROLE_LABELS[0].label}
                personality={ROLE_LABELS[0].personality as RolePersonality}
                isOpen={dialogOpen && dialogRoleId === ROLE_LABELS[0].id}
                onOpen={() => handleRoleOpen(ROLE_LABELS[0].id)}
                triggerRef={(el) => { triggerRefs.current[0] = el }}
                size="hero"
              />
            </div>

            {/* INTERFACE DESIGNER — most central, naturally widest text */}
            <div
              className="role-id"
              style={{ animation: anim('status-stagger-up', 200, 560, 'var(--ease-snappy)') }}
            >
              <RoleTrigger
                label={ROLE_LABELS[1].label}
                personality={ROLE_LABELS[1].personality as RolePersonality}
                isOpen={dialogOpen && dialogRoleId === ROLE_LABELS[1].id}
                onOpen={() => handleRoleOpen(ROLE_LABELS[1].id)}
                triggerRef={(el) => { triggerRefs.current[1] = el }}
                size="hero"
              />
            </div>

            {/* SOFTWARE BUILDER — slightly lower */}
            <div
              className="role-sb"
              style={{ animation: anim('status-stagger-up', 200, 600, 'var(--ease-snappy)') }}
            >
              <RoleTrigger
                label={ROLE_LABELS[2].label}
                personality={ROLE_LABELS[2].personality as RolePersonality}
                isOpen={dialogOpen && dialogRoleId === ROLE_LABELS[2].id}
                onOpen={() => handleRoleOpen(ROLE_LABELS[2].id)}
                triggerRef={(el) => { triggerRefs.current[2] = el }}
                size="hero"
              />
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════════ */}
        {/* ZONE 3 — CURRENT SNAPSHOT                                          */}
        {/* ════════════════════════════════════════════════════════════════════ */}

        <div
          style={{
            marginTop: '72px',
            paddingTop: '48px',
            borderTop: `2px solid ${color.ink800}`,
            position: 'relative',
            zIndex: 1,
          }}
        >

          {/* CURRENT QUEST — prominent editorial statement */}
          <div
            style={{
              display: 'flex',
              gap: '0',
              marginBottom: '64px',
              animation: anim('status-stagger-up', 200, 620, 'var(--ease-snappy)'),
            }}
          >
            {/* Yellow accent bar */}
            <div
              aria-hidden="true"
              style={{
                width: '6px',
                background: color.yellow400,
                flexShrink: 0,
                marginRight: '28px',
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: font.mono,
                  fontSize: '0.5625rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: color.yellow400,
                  marginBottom: '16px',
                }}
              >
                CURRENT QUEST
              </div>
              <p
                style={{
                  margin: '0 0 6px',
                  fontFamily: font.display,
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  color: color.paper50,
                  textTransform: 'uppercase',
                  maxWidth: '20ch',
                }}
              >
                FIGURING OUT WHERE DATA, SYSTEMS, AND DESIGN COLLIDE—
              </p>
              <p
                style={{
                  margin: 0,
                  fontFamily: font.body,
                  fontSize: 'clamp(1rem, 1.4vw, 1.25rem)',
                  lineHeight: 1.5,
                  color: color.yellow400,
                  fontStyle: 'italic',
                }}
              >
                then building something useful there.
              </p>
            </div>
          </div>

          {/* CURRENT STATUS + INTERESTS — 2-column editorial grid */}
          <div
            className="snapshot-grid"
            style={{
              marginBottom: '56px',
              animation: anim('status-stagger-up', 200, 640, 'var(--ease-snappy)'),
            }}
          >

            {/* Current Status */}
            <section aria-labelledby="status-current-heading">
              <h2
                id="status-current-heading"
                style={{
                  margin: '0 0 20px',
                  fontFamily: font.mono,
                  fontSize: '0.5625rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: color.red500,
                  fontWeight: 500,
                }}
              >
                CURRENT STATUS
              </h2>
              <ul
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                {CURRENT_STATUS_LINES.map((line, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        fontFamily: font.mono,
                        fontSize: '0.625rem',
                        color: color.red500,
                        flexShrink: 0,
                        marginTop: '3px',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      style={{
                        fontFamily: font.body,
                        fontSize: '0.9375rem',
                        lineHeight: 1.5,
                        color: color.paper300,
                      }}
                    >
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Interests */}
            <section aria-labelledby="status-interests-heading">
              <h2
                id="status-interests-heading"
                style={{
                  margin: '0 0 20px',
                  fontFamily: font.mono,
                  fontSize: '0.5625rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: color.red500,
                  fontWeight: 500,
                }}
              >
                INTERESTS
              </h2>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                {INTERESTS.map((item) => (
                  <MetadataTag
                    key={item.label}
                    label={item.label}
                    accent={item.accent}
                  />
                ))}
              </div>

              {/* Languages strip */}
              <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: `1px solid ${color.ink800}` }}>
                <div
                  style={{
                    fontFamily: font.mono,
                    fontSize: '0.5625rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: color.yellow400,
                    marginBottom: '12px',
                  }}
                >
                  LANGUAGES
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.label}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '6px 10px',
                        border: `1px solid ${color.ink700}`,
                        background: color.ink900,
                      }}
                    >
                      <span style={{ fontFamily: font.ui, fontSize: '0.75rem', fontWeight: 700, color: color.paper50, letterSpacing: '0.04em' }}>
                        {lang.label}
                      </span>
                      <span style={{ fontFamily: font.mono, fontSize: '0.5625rem', color: color.yellow400 }}>
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* AVAILABILITY — strong stamp / declaration treatment */}
          <div
            style={{
              marginBottom: '48px',
              animation: anim('status-stagger-up', 200, 660, 'var(--ease-snappy)'),
            }}
          >
            <div
              style={{
                border: `4px solid ${color.yellow400}`,
                boxShadow: `6px 6px 0 ${color.yellow400}`,
                padding: '20px 28px 20px 24px',
                position: 'relative',
              }}
            >
              {/* Floating label above border */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '20px',
                  transform: 'translateY(-50%)',
                  background: color.ink950,
                  padding: '0 8px',
                  fontFamily: font.mono,
                  fontSize: '0.5625rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: color.red500,
                }}
              >
                ▸ OPEN TO WORK
              </div>
              <section aria-labelledby="status-avail-heading">
                <h2 id="status-avail-heading" style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 0, height: 0, overflow: 'hidden' }}>
                  AVAILABILITY
                </h2>
                <p
                  style={{
                    margin: 0,
                    fontFamily: font.ui,
                    fontSize: 'clamp(1rem, 1.4vw, 1.125rem)',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    lineHeight: 1.5,
                    color: color.paper50,
                    textTransform: 'uppercase',
                  }}
                >
                  Fourth-year Computer Science student open to internship
                  opportunities in data, software engineering, fintech,
                  and product design.
                </p>
              </section>
            </div>
          </div>

          {/* CONTACT */}
          <div
            style={{
              paddingTop: '32px',
              borderTop: `1px solid ${color.ink800}`,
              animation: anim('status-stagger-up', 200, 680, 'var(--ease-snappy)'),
            }}
          >
            <div
              style={{
                fontFamily: font.mono,
                fontSize: '0.625rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: color.yellow400,
                marginBottom: '20px',
              }}
            >
              CONTACT
            </div>
            <nav aria-label="Contact links">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {CONTACT_LINKS.map((link) => (
                  <ContactLink
                    key={link.id}
                    label={link.label}
                    href={link.href}
                    display={link.display}
                    external={'external' in link ? (link as { external?: boolean }).external : false}
                    download={'download' in link ? (link as { download?: string }).download : undefined}
                  />
                ))}
              </div>
            </nav>
          </div>

        </div>{/* /ZONE 3 */}

      </article>

      {/* Role detail dialog — rendered via createPortal to document.body */}
      {dialogOpen && dialogRoleId && (
        <RoleDetailDialog
          roleId={dialogRoleId}
          onClose={handleDialogClose}
        />
      )}

      {/* ── Responsive layout ─────────────────────────────────────────────── */}
      <style>{`
        .status-article { padding: 0 48px 80px; }

        .status-hero {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 48px 56px;
          align-items: start;
        }
        .status-identity { display: flex; flex-direction: column; }
        .status-portrait-zone { display: flex; flex-direction: column; }

        /* ── Role band: horizontal layout with vertical offsets (Option C) ── */
        .role-band {
          display: flex;
          flex-wrap: wrap;
          gap: 20px 24px;
          align-items: flex-start;
          padding-bottom: 8px;
        }
        /* DE sits highest (no top offset), ID drops to center, SB lowest */
        .role-de { margin-top: 0; }
        .role-id { margin-top: 14px; }
        .role-sb { margin-top: 24px; }

        .snapshot-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px 56px;
        }

        @media (max-width: 1024px) {
          .status-article { padding: 0 32px 64px; }
          .status-hero { grid-template-columns: 1fr 320px; gap: 36px 40px; }
          /* Tighten offsets on tablet */
          .role-id { margin-top: 10px; }
          .role-sb { margin-top: 18px; }
          .snapshot-grid { gap: 32px 40px; }
        }

        @media (max-width: 768px) {
          .status-article { padding: 0 20px 56px; }
          .status-hero { grid-template-columns: 1fr; }
          .status-portrait-zone { max-width: 280px; margin-top: 8px; }
          /* Mobile: vertical stack, clear offsets */
          .role-band { flex-direction: column; gap: 12px; }
          .role-de, .role-id, .role-sb { margin-top: 0 !important; }
          .snapshot-grid { grid-template-columns: 1fr; gap: 32px; }
        }

        @media (max-width: 480px) {
          .status-article { padding: 0 16px 48px; }
          .status-portrait-zone { max-width: 240px; }
        }
      `}</style>
    </div>
  )
}
