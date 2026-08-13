import React, { useState, useEffect } from 'react'
import { color, font, transition } from '../lib/tokens'
import { useReducedMotion } from '../lib/reducedMotion'
import ImpactButton from '../components/ImpactButton'
import MetadataTag from '../components/MetadataTag'

/* ─── Sub-components ───────────────────────────────────────────────────────── */

interface SoundToggleProps {
  on: boolean
  onToggle: () => void
}

function SoundToggle({ on, onToggle }: SoundToggleProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`Sound ${on ? 'on' : 'off'} — click to toggle`}
      onClick={onToggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        minHeight: '44px',
        minWidth: '44px',
        padding: '8px 14px',
        background: 'transparent',
        border: `1px solid ${hovered ? color.paper50 : color.ink700}`,
        borderRadius: '0px',
        cursor: 'pointer',
        transition: transition('border-color, color'),
        fontFamily: font.mono,
        fontSize: '0.6875rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        lineHeight: 1,
        color: hovered ? color.paper50 : color.paper300,
        userSelect: 'none',
      }}
    >
      {/* Speaker icon */}
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polygon points="1,4 4,4 7,1 7,11 4,8 1,8" fill="currentColor" stroke="none" />
        {on ? (
          <>
            <path d="M8.5 3.5 C9.5 4.5 9.5 7.5 8.5 8.5" strokeLinecap="round" />
            <path d="M10 2 C11.5 3.8 11.5 8.2 10 10" strokeLinecap="round" />
          </>
        ) : (
          <>
            <line x1="9" y1="4" x2="11" y2="8" strokeLinecap="round" />
            <line x1="11" y1="4" x2="9" y2="8" strokeLinecap="round" />
          </>
        )}
      </svg>
      <span>SOUND: {on ? 'ON' : 'OFF'}</span>
    </button>
  )
}

/* ─── TitleScreen ──────────────────────────────────────────────────────────── */

interface TitleScreenProps {
  onEnter?: () => void
  isRecoiling?: boolean
  pressStartRef?: React.RefObject<HTMLButtonElement | null>
}

export default function TitleScreen({ onEnter, isRecoiling = false, pressStartRef }: TitleScreenProps) {
  const reducedMotion = useReducedMotion()
  const [soundOn, setSoundOn] = useState(false)
  const [blinkActive, setBlinkActive] = useState(false)

  /* Activate PRESS START blink after intro sequence settles (~1.65 s).
     Skip entirely when user prefers reduced motion. */
  useEffect(() => {
    if (reducedMotion) {
      setBlinkActive(false)
      return
    }
    const t = setTimeout(() => setBlinkActive(true), 1650)
    return () => clearTimeout(t)
  }, [reducedMotion])

  return (
    <div
      /* ts-root: positions the grain pseudo-element + receives reduced-motion flag */
      className={`ts-root texture-grain${reducedMotion ? ' ts-reduced' : ''}${isRecoiling ? ' ts-recoiling' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        background: color.ink950,
        overflow: 'hidden',
      }}
    >

      {/* ── Impact shape — red skewed rectangle, enters from right ──────────── */}
      <div
        aria-hidden="true"
        className="ts-shape-anim"
        style={{
          position: 'absolute',
          top: '-8%',
          right: '-5%',
          width: '44%',
          height: '68%',
          background: color.red500,
          zIndex: 2,
          /* skewX is the base transform; ts-shape-anim defines it so it
             persists after the animation completes */
        }}
      />

      {/* Offset ghost outline — sits behind main text, gives depth to shape */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-6%',
          right: '-3%',
          width: '44%',
          height: '68%',
          border: `4px solid ${color.red600}`,
          transform: 'skewX(-3deg) translate(10px, 10px)',
          zIndex: 1,
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      />

      {/* ── Main content ─────────────────────────────────────────────────────── */}
      <div className="ts-content">

        {/* ── Top bar ─ version label ────────────────────────────────────────── */}
        <div
          className="ts-btm-anim"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px',
          }}
        >
          <span
            style={{
              fontFamily: font.mono,
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: color.ink700,
            }}
          >
            PORTFOLIO
          </span>
          <span
            style={{
              fontFamily: font.mono,
              fontSize: '0.625rem',
              letterSpacing: '0.06em',
              color: color.ink700,
            }}
          >
            v1.0 · 2026
          </span>
        </div>

        {/* ── Name + identity block ──────────────────────────────────────────── */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '4vh',
          }}
        >
          {/* Name — animates as a single block (one layer) */}
          <div className="ts-name-anim">
            <h1
              style={{
                margin: 0,
                lineHeight: 1,
                userSelect: 'none',
              }}
            >
              {/* HADYAN — outlined, slightly smaller */}
              <span
                style={{
                  display: 'block',
                  fontFamily: font.display,
                  fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  lineHeight: 0.88,
                  /* Outlined text — 90s editorial treatment */
                  color: 'transparent',
                  WebkitTextStroke: '2px var(--color-paper-50)',
                  textTransform: 'uppercase',
                }}
              >
                HADYAN
              </span>

              {/* FACHRI — filled, largest element on screen */}
              <span
                style={{
                  display: 'block',
                  fontFamily: font.display,
                  fontSize: 'clamp(4rem, 11vw, 7.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 0.82,
                  color: color.paper50,
                  /* Hard yellow offset shadow — the editorial impact moment */
                  textShadow: '10px 10px 0 var(--color-yellow-400)',
                  textTransform: 'uppercase',
                  marginTop: '2px',
                }}
              >
                FACHRI
              </span>
            </h1>
          </div>

          {/* ── Role line — stagger step 1 ──────────────────────────────────── */}
          <div
            className="ts-role-anim"
            style={{ marginTop: '28px' }}
          >
            {/* Horizontal rule — hard red, 64px */}
            <div
              aria-hidden="true"
              style={{
                width: '64px',
                height: '3px',
                background: color.red500,
                marginBottom: '14px',
              }}
            />

            <div
              style={{
                fontFamily: font.ui,
                fontSize: 'clamp(0.875rem, 1.5vw, 1.375rem)',
                fontWeight: 700,
                letterSpacing: '0.02em',
                lineHeight: 1,
                textTransform: 'uppercase',
                color: color.yellow400,
              }}
            >
              DATA, SYSTEMS + INTERFACES
            </div>
          </div>

          {/* ── Descriptor — stagger step 2 ─────────────────────────────────── */}
          <p
            className="ts-desc-anim"
            style={{
              fontFamily: font.body,
              fontSize: 'clamp(1rem, 1.4vw, 1.25rem)',
              lineHeight: 1.55,
              color: color.paper300,
              margin: '14px 0 0',
              maxWidth: '52ch',
            }}
          >
            I hunt for patterns, build the systems behind them, and design how people experience the result.
          </p>
        </div>

        {/* ── Bottom controls ───────────────────────────────────────────────── */}
        <div
          className="ts-btm-anim ts-bottom-row"
          style={{ marginTop: '32px' }}
        >
          {/* Left cluster: sound + currently building */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <SoundToggle on={soundOn} onToggle={() => setSoundOn((s) => !s)} />

            {/* Currently building */}
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}
            >
              <MetadataTag label="BUILDING" accent="neutral" />
              <span
                style={{
                  fontFamily: font.mono,
                  fontSize: '0.6875rem',
                  letterSpacing: '0.04em',
                  color: color.ink700,
                }}
              >
                ─── [this portfolio] ───
              </span>
            </div>
          </div>

          {/* PRESS START — right side, blinks after intro */}
          <div
            className={blinkActive ? 'ts-press-blink' : undefined}
            style={{ flexShrink: 0 }}
            data-focus-target="press-start"
          >
            <ImpactButton
              label="PRESS START"
              variant="primary"
              size="lg"
              onClick={onEnter}
            />
          </div>
        </div>

        {/* ── Credits / footer line ─────────────────────────────────────────── */}
        <div
          className="ts-btm-anim"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: `1px solid ${color.ink800}`,
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: font.mono,
              fontSize: '0.5625rem',
              letterSpacing: '0.06em',
              color: color.ink700,
              textTransform: 'uppercase',
            }}
          >
            © 2026 HADYAN FACHRI
          </span>
          <span
            style={{
              fontFamily: font.mono,
              fontSize: '0.5625rem',
              letterSpacing: '0.06em',
              color: color.ink700,
              textTransform: 'uppercase',
            }}
          >
            LAST SAVE: 2026-08-04
          </span>
        </div>

      </div>{/* /ts-content */}
    </div>
  )
}
