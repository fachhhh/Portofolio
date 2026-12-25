import React, { useState, useEffect } from 'react'
import { color, font } from '../lib/tokens'
import { useReducedMotion } from '../lib/reducedMotion'
import ImpactButton from '../components/ImpactButton'
import MetadataTag from '../components/MetadataTag'
import SoundToggle from '../components/SoundToggle'

interface TitleScreenProps {
  onEnter?: () => void
  isRecoiling?: boolean
  pressStartRef?: React.RefObject<HTMLButtonElement | null>
}

export default function TitleScreen({ onEnter, isRecoiling = false }: TitleScreenProps) {
  const reducedMotion = useReducedMotion()
  const [blinkActive, setBlinkActive] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      setBlinkActive(false)
      return
    }
    const t = setTimeout(() => setBlinkActive(true), 1650)
    return () => clearTimeout(t)
  }, [reducedMotion])

  /* Allow pressing Enter from anywhere on Title Screen to jump straight in */
  useEffect(() => {
    if (!onEnter || isRecoiling) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter') return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) return
      event.preventDefault()
      onEnter()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isRecoiling, onEnter])

  return (
    <div
      className={`ts-root texture-grain${reducedMotion ? ' ts-reduced' : ''}${isRecoiling ? ' ts-recoiling' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        background: color.ink950,
        overflow: 'hidden',
      }}
    >
      {/* ── Persona-style diagonal yellow speed ribbon behind red impact block ── */}
      <div
        aria-hidden="true"
        className="ts-speed-ribbon"
        style={{
          position: 'absolute',
          top: '56%',
          right: '-10%',
          width: '62%',
          height: '22px',
          background: color.yellow400,
          transform: 'rotate(-8deg)',
          zIndex: 1,
          opacity: 0.9,
          pointerEvents: 'none',
          boxShadow: `0 12px 0 ${color.ink900}, 0 16px 0 ${color.paper50}`,
        }}
      />

      {/* ── Impact shape — red skewed rectangle, enters from right ──────────── */}
      <div
        aria-hidden="true"
        className="ts-shape-anim texture-halftone"
        style={{
          position: 'absolute',
          top: '-8%',
          right: '-5%',
          width: '44%',
          height: '68%',
          background: color.red500,
          zIndex: 2,
          borderLeft: `6px solid ${color.paper50}`,
          borderBottom: `6px solid ${color.paper50}`,
          boxShadow: `-12px 12px 0 ${color.ink900}`,
        }}
      >
        {/* Iconic 4-point Persona starburst stamp inside the crimson block */}
        <svg
          width="74"
          height="74"
          viewBox="0 0 64 64"
          fill="none"
          className="ts-starburst"
          style={{
            position: 'absolute',
            bottom: '28px',
            left: '28px',
            animation: reducedMotion ? undefined : 'persona-star-drift 4.2s ease-in-out infinite',
            opacity: 0.92,
          }}
        >
          <path
            d="M32 2 L38 26 L62 32 L38 38 L32 62 L26 38 L2 32 L26 26 Z"
            fill={color.yellow400}
            stroke={color.ink950}
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Offset ghost outline — sits behind main text, gives depth to shape */}
      <div
        aria-hidden="true"
        className="ts-shape-ghost"
        style={{
          position: 'absolute',
          top: '-6%',
          right: '-3%',
          width: '44%',
          height: '68%',
          border: `4px solid ${color.red600}`,
          transform: 'skewX(-3deg) translate(10px, 10px)',
          zIndex: 1,
          opacity: 0.4,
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
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: color.paper300,
            }}
          >
            PORTFOLIO // INTERACTIVE ARCHIVE
          </span>
          <span
            style={{
              fontFamily: font.mono,
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              color: color.ink950,
              background: color.yellow400,
              padding: '3px 8px',
              fontWeight: 700,
              transform: 'skewX(-8deg)',
            }}
          >
            v1.2 · 2026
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
          <div className="ts-name-anim">
            <h1
              style={{
                margin: 0,
                lineHeight: 1,
                userSelect: 'none',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontFamily: font.display,
                  fontSize: 'clamp(3rem, 7vw, 5.5rem)',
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
                  fontSize: 'clamp(4rem, 11vw, 7.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 0.82,
                  color: color.paper50,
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
          <div className="ts-role-anim" style={{ marginTop: '28px' }}>
            <div
              aria-hidden="true"
              style={{
                width: '72px',
                height: '4px',
                background: color.red500,
                transform: 'skewX(-12deg)',
                marginBottom: '14px',
              }}
            />

            <div
              style={{
                fontFamily: font.ui,
                fontSize: 'clamp(0.875rem, 1.5vw, 1.375rem)',
                fontWeight: 700,
                letterSpacing: '0.04em',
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
            <SoundToggle />

            <div
              style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}
            >
              <MetadataTag label="ACTIVE QUESTS" accent="yellow" />
              <span
                style={{
                  fontFamily: font.mono,
                  fontSize: '0.6875rem',
                  letterSpacing: '0.04em',
                  color: color.paper300,
                }}
              >
                WORTHFLOW · NBA BIZ LAB · SINGULARITY
              </span>
            </div>
          </div>

          {/* PRESS START — right side, blinks after intro */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
            <div
              className={blinkActive ? 'ts-press-blink' : undefined}
              data-focus-target="press-start"
            >
              <ImpactButton
                label="▶ PRESS START"
                variant="primary"
                size="lg"
                onClick={onEnter}
              />
            </div>
            <span
              aria-hidden="true"
              style={{
                fontFamily: font.mono,
                fontSize: '0.5625rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: color.paper300,
                opacity: 0.65,
              }}
            >
              OR PRESS ENTER
            </span>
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
              color: color.paper300,
              opacity: 0.65,
              textTransform: 'uppercase',
            }}
          >
            © 2026 HADYAN FACHRI · CS UNIVERSITAS INDONESIA
          </span>
          <span
            style={{
              fontFamily: font.mono,
              fontSize: '0.5625rem',
              letterSpacing: '0.06em',
              color: color.paper300,
              opacity: 0.65,
              textTransform: 'uppercase',
            }}
          >
            LAST SAVE: 2026-12-25
          </span>
        </div>

      </div>
    </div>
  )
}
