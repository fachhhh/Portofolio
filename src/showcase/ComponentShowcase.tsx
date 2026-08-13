import { lazy, Suspense, useState } from 'react'
import { color, font } from '../lib/tokens'

import MenuItem from '../components/MenuItem'
import ImpactButton from '../components/ImpactButton'
import SectionTitle from '../components/SectionTitle'
import MetadataTag from '../components/MetadataTag'
import StatusStamp from '../components/StatusStamp'
import ImageFrame from '../components/ImageFrame'
import Tooltip from '../components/Tooltip'
import BackControl from '../components/BackControl'
import ProjectListItem from '../components/ProjectListItem'
import SkillNode from '../components/SkillNode'
import { ConnectorLayer } from '../components/SkillConnector'
import SkillDetailPanel from '../components/SkillDetailPanel'
import JourneyDataAudit from '../components/dev/JourneyDataAudit'

const JourneyScaleLab = import.meta.env.DEV
  ? lazy(() => import('../components/dev/JourneyScaleLab'))
  : null

/* ─── Utility sub-components ──────────────────────────────────────────────── */

function ShowSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      style={{
        marginBottom: '80px',
        scrollMarginTop: '24px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '32px',
          paddingBottom: '12px',
          borderBottom: `2px solid ${color.ink700}`,
        }}
      >
        <h2
          className="type-heading-md"
          style={{
            color: color.yellow400,
            margin: 0,
            textTransform: 'uppercase',
            fontFamily: 'var(--font-display)',
          }}
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}

function StateLabel({ label }: { label: string }) {
  return (
    <div
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.625rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: color.paper300,
        marginBottom: '10px',
        opacity: 0.7,
      }}
    >
      :{label}
    </div>
  )
}

function Row({ children, gap = 24, wrap = true }: { children: React.ReactNode; gap?: number; wrap?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: wrap ? 'wrap' : 'nowrap',
        gap: `${gap}px`,
        alignItems: 'flex-start',
      }}
    >
      {children}
    </div>
  )
}

function Cell({ children, width }: { children: React.ReactNode; width?: number }) {
  return (
    <div style={{ minWidth: width ? `${width}px` : undefined }}>
      {children}
    </div>
  )
}

function Divider() {
  return (
    <div
      aria-hidden="true"
      style={{ height: '1px', background: color.ink800, margin: '32px 0' }}
    />
  )
}

/* ─── Color swatch ────────────────────────────────────────────────────────── */
function Swatch({ hex, name, size = 48 }: { hex: string; name: string; size?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          background: hex,
          border: `1px solid ${color.ink700}`,
        }}
      />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.paper300, textAlign: 'center', letterSpacing: '0.02em' }}>
        {hex}
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5rem', color: color.ink700, textAlign: 'center', letterSpacing: '0.02em' }}>
        {name}
      </span>
    </div>
  )
}

function SwatchGroup({ label, swatches }: { label: string; swatches: Array<{ hex: string; name: string }> }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '10px' }}>
        {label}
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {swatches.map((s) => (
          <Swatch key={s.name} {...s} />
        ))}
      </div>
    </div>
  )
}

/* ─── Shadow demo ─────────────────────────────────────────────────────────── */
function ShadowCard({ tokenName, value, label }: { tokenName: string; value: string; label: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
      <div
        style={{
          width: '80px',
          height: '48px',
          background: color.paper50,
          boxShadow: value,
          border: `2px solid ${color.ink950}`,
        }}
      />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.paper300, letterSpacing: '0.02em' }}>
        {tokenName}
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5rem', color: color.ink700, letterSpacing: '0.02em' }}>
        {label}
      </span>
    </div>
  )
}

/* ─── Mini Skill Map for showcase ────────────────────────────────────────── */
function MiniSkillMap() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [animating, setAnimating] = useState(false)

  function selectSkill(skill: string) {
    setSelectedSkill(skill === selectedSkill ? null : skill)
    setAnimating(true)
    setTimeout(() => setAnimating(false), 600)
  }

  /* Node positions (cx, cy) within a 480×300 canvas */
  const nodes = [
    { skill: 'CREATIVE BUILDER', branch: 'Core' as const,     nodeState: 'core' as const,      x: 240, y: 150 },
    { skill: 'DESIGN',           branch: 'Design' as const,   nodeState: 'active' as const,    x: 100, y: 70  },
    { skill: 'FRONTEND',         branch: 'Frontend' as const, nodeState: 'active' as const,    x: 380, y: 70  },
    { skill: 'BACKEND',          branch: 'Backend' as const,  nodeState: 'active' as const,    x: 380, y: 230 },
    { skill: 'WORKFLOW',         branch: 'Workflow' as const, nodeState: 'active' as const,    x: 100, y: 230 },
    { skill: 'UX',               branch: 'Design' as const,   nodeState: 'active' as const,    x: 30,  y: 30  },
    { skill: 'SYSTEMS',          branch: 'Design' as const,   nodeState: 'exploring' as const, x: 130, y: 10  },
    { skill: 'REACT',            branch: 'Frontend' as const, nodeState: 'active' as const,    x: 450, y: 30  },
    { skill: 'MOTION',           branch: 'Frontend' as const, nodeState: 'exploring' as const, x: 455, y: 120 },
    { skill: 'FASTAPI',          branch: 'Backend' as const,  nodeState: 'active' as const,    x: 455, y: 230 },
    { skill: 'POSTGRES',         branch: 'Backend' as const,  nodeState: 'active' as const,    x: 380, y: 290 },
    { skill: 'GIT',              branch: 'Workflow' as const, nodeState: 'active' as const,    x: 100, y: 290 },
    { skill: 'FIGMA',            branch: 'Workflow' as const, nodeState: 'core' as const,      x: 25,  y: 230 },
  ]

  const connections = [
    { x1: 240, y1: 150, x2: 100, y2: 70,  active: true },
    { x1: 240, y1: 150, x2: 380, y2: 70,  active: true },
    { x1: 240, y1: 150, x2: 380, y2: 230, active: true },
    { x1: 240, y1: 150, x2: 100, y2: 230, active: true },
    { x1: 100, y1: 70,  x2: 30,  y2: 30,  active: selectedSkill === 'UX' || selectedSkill === 'DESIGN' },
    { x1: 100, y1: 70,  x2: 130, y2: 10,  active: selectedSkill === 'SYSTEMS' || selectedSkill === 'DESIGN' },
    { x1: 380, y1: 70,  x2: 450, y2: 30,  active: selectedSkill === 'REACT' || selectedSkill === 'FRONTEND' },
    { x1: 380, y1: 70,  x2: 455, y2: 120, active: selectedSkill === 'MOTION' || selectedSkill === 'FRONTEND' },
    { x1: 380, y1: 230, x2: 455, y2: 230, active: selectedSkill === 'FASTAPI' || selectedSkill === 'BACKEND' },
    { x1: 380, y1: 230, x2: 380, y2: 290, active: selectedSkill === 'POSTGRES' || selectedSkill === 'BACKEND' },
    { x1: 100, y1: 230, x2: 100, y2: 290, active: selectedSkill === 'GIT' || selectedSkill === 'WORKFLOW' },
    { x1: 100, y1: 230, x2: 25,  y2: 230, active: selectedSkill === 'FIGMA' || selectedSkill === 'WORKFLOW' },
  ].map((c) => ({ ...c, animating: c.active && animating }))

  const nodeHalf = 36

  const selectedNodeData = selectedSkill
    ? nodes.find((n) => n.skill === selectedSkill)
    : null

  return (
    <div>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {/* Canvas */}
        <div
          style={{
            position: 'relative',
            width: '500px',
            height: '320px',
            background: color.ink950,
            border: `2px solid ${color.ink700}`,
            overflow: 'hidden',
            flexShrink: 0,
          }}
          className="texture-grain"
          role="group"
          aria-label="Skill map"
        >
          {/* Connector layer */}
          <ConnectorLayer connections={connections} width={500} height={320} />

          {/* Nodes */}
          {nodes.map((n) => (
            <div
              key={n.skill}
              style={{
                position: 'absolute',
                left: `${n.x - nodeHalf}px`,
                top: `${n.y - nodeHalf}px`,
              }}
            >
              <SkillNode
                skill={n.skill}
                branch={n.branch}
                nodeState={n.nodeState}
                isSelected={selectedSkill === n.skill}
                size={n.branch === 'Core' ? 'lg' : 'sm'}
                onClick={() => selectSkill(n.skill)}
                tooltipContent={n.skill}
              />
            </div>
          ))}

          {/* Legend */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '8px',
              left: '8px',
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
            }}
          >
            {(['Design', 'Frontend', 'Backend', 'Workflow'] as const).map((branch) => {
              const branchColors: Record<string, string> = {
                Design: color.red500,
                Frontend: color.blue500,
                Backend: color.green400,
                Workflow: color.yellow400,
              }
              return (
                <span key={branch} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', background: branchColors[branch], display: 'inline-block', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.paper300, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    {branch}
                  </span>
                </span>
              )
            })}
          </div>
        </div>

        {/* Detail panel */}
        {selectedNodeData ? (
          <SkillDetailPanel
            skill={selectedNodeData.skill}
            category={selectedNodeData.branch}
            status={selectedNodeData.nodeState === 'core' ? 'Core' : selectedNodeData.nodeState === 'active' ? 'Strong' : 'Exploring'}
            description="Placeholder description — replace with real content before screens are built."
            evidence="Used across multiple shipped projects."
            relatedProjects={['QUEST 01', 'QUEST 02']}
            subskills={['sub-tool-a', 'sub-tool-b', 'sub-tool-c']}
            onClose={() => setSelectedSkill(null)}
          />
        ) : (
          <div
            style={{
              border: `2px dashed ${color.ink700}`,
              padding: '24px',
              maxWidth: '300px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.ink700, textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: 'center' }}>
              Select a node to see its detail panel
            </span>
          </div>
        )}
      </div>

      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.ink700, marginTop: '12px', letterSpacing: '0.04em' }}>
        ↑ Fully interactive — click any node. Keyboard accessible.
      </p>
    </div>
  )
}

/* ─── Main Showcase ────────────────────────────────────────────────────────── */
export default function ComponentShowcase() {
  return (
    <div
      style={{
        background: color.ink950,
        minHeight: '100vh',
        padding: '48px',
        color: color.paper50,
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: '64px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '24px',
            marginBottom: '12px',
          }}
        >
          <h1
            className="type-display-lg"
            style={{ color: color.paper50, margin: 0, textTransform: 'uppercase' }}
          >
            Component Showcase
          </h1>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: color.red500,
              border: `2px solid ${color.red500}`,
              padding: '2px 8px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Foundation Only
          </span>
        </div>

        <p
          className="type-body-md"
          style={{ color: color.paper300, margin: '0 0 24px', maxWidth: '60ch' }}
        >
          All 12 reusable components and the full design token system. No screens built yet.
          Every interactive component demonstrates default, hover, focused, selected, pressed,
          and disabled states.
        </p>

        {/* Navigation anchor links */}
        <nav aria-label="Showcase sections">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              ['colors',     'Colors'],
              ['typography', 'Typography'],
              ['tokens',     'Tokens'],
              ['menuitem',   'MenuItem'],
              ['button',     'ImpactButton'],
              ['title',      'SectionTitle'],
              ['tags',       'Tags & Stamps'],
              ['imageframe', 'ImageFrame'],
              ['tooltip',    'Tooltip'],
              ['back',       'BackControl'],
              ['project',    'ProjectListItem'],
              ['skillmap',   'Skill System'],
              ...(import.meta.env.DEV ? [['journey-audit', 'Journey Data Audit']] : []),
              ...(import.meta.env.DEV ? [['journey-scale-lab', 'Journey Scale Lab']] : []),
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.625rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: color.paper300,
                  border: `1px solid ${color.ink700}`,
                  padding: '4px 8px',
                  textDecoration: 'none',
                  borderRadius: '0px',
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* ── 1. COLORS ─────────────────────────────────────────────────────── */}
      <ShowSection id="colors" title="01 — Color Primitives">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <SwatchGroup label="Ink" swatches={[
            { hex: '#0A090B', name: 'ink/950' },
            { hex: '#151216', name: 'ink/900' },
            { hex: '#242025', name: 'ink/800' },
            { hex: '#373038', name: 'ink/700' },
          ]} />
          <SwatchGroup label="Paper" swatches={[
            { hex: '#FFF8E8', name: 'paper/50' },
            { hex: '#F6EBCF', name: 'paper/100' },
            { hex: '#E7D9B8', name: 'paper/200' },
            { hex: '#CBBE9E', name: 'paper/300' },
          ]} />
          <SwatchGroup label="Signal Red" swatches={[
            { hex: '#FF6B5E', name: 'red/300' },
            { hex: '#EF2B1F', name: 'red/500' },
            { hex: '#C91B15', name: 'red/600' },
          ]} />
          <SwatchGroup label="Signal Yellow" swatches={[
            { hex: '#FFE68A', name: 'yellow/200' },
            { hex: '#FFC928', name: 'yellow/400' },
            { hex: '#EFAF00', name: 'yellow/500' },
          ]} />
          <SwatchGroup label="Electric Blue" swatches={[
            { hex: '#63A8FF', name: 'blue/300' },
            { hex: '#1677FF', name: 'blue/500' },
            { hex: '#0759C7', name: 'blue/600' },
          ]} />
          <SwatchGroup label="Acid Green" swatches={[
            { hex: '#A7E22E', name: 'green/400' },
            { hex: '#7FB414', name: 'green/500' },
          ]} />
          <SwatchGroup label="Hot Pink — use sparingly" swatches={[
            { hex: '#F43DB6', name: 'pink/500' },
            { hex: '#C51C8B', name: 'pink/600' },
          ]} />
        </div>
      </ShowSection>

      {/* ── 2. TYPOGRAPHY ─────────────────────────────────────────────────── */}
      <ShowSection id="typography" title="02 — Typography">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {[
            { cls: 'type-display-mega', label: 'display/mega — Archivo Black 900 · 120px · lh 0.82 · ls -4%', sample: 'DISPLAY' },
            { cls: 'type-display-xl',   label: 'display/xl   — Archivo Black 900 · 88px  · lh 0.86 · ls -3%', sample: 'HEADING XL' },
            { cls: 'type-display-lg',   label: 'display/lg   — Archivo Black 900 · 64px  · lh 0.9  · ls -2%', sample: 'HEADING LG' },
            { cls: 'type-display-md',   label: 'display/md   — Archivo Black 800 · 48px  · lh 0.95 · ls -1%', sample: 'HEADING MD' },
            { cls: 'type-heading-xl',   label: 'heading/xl   — Archivo Black 800 · 40px  · lh 1.0  · ls -1%', sample: 'SECTION TITLE' },
            { cls: 'type-heading-lg',   label: 'heading/lg   — Archivo Black 750 · 32px  · lh 1.05',          sample: 'SUBSECTION' },
            { cls: 'type-heading-md',   label: 'heading/md   — Space Grotesk 700 · 24px  · lh 1.15',         sample: 'Panel heading' },
            { cls: 'type-heading-sm',   label: 'heading/sm   — Space Grotesk 700 · 20px  · lh 1.2',          sample: 'Card label' },
          ].map(({ cls, label, sample }) => (
            <div key={cls} style={{ borderBottom: `1px solid ${color.ink800}`, paddingBottom: '16px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.ink700, letterSpacing: '0.04em', marginBottom: '8px' }}>
                {label}
              </div>
              <div className={cls} style={{ color: color.paper50, textTransform: 'uppercase' }}>
                {sample}
              </div>
            </div>
          ))}

          <Divider />

          {[
            { cls: 'type-body-lg', label: 'body/lg — IBM Plex Sans 400 · 20px · lh 1.55', sample: 'Body text large. Used for important paragraphs and introductions.' },
            { cls: 'type-body-md', label: 'body/md — IBM Plex Sans 400 · 16px · lh 1.60', sample: 'Body text medium. The default reading size. Max-width 65–72ch maintained by the layout.' },
            { cls: 'type-body-sm', label: 'body/sm — IBM Plex Sans 400 · 14px · lh 1.50', sample: 'Body text small. Used for captions, secondary descriptions, metadata prose.' },
          ].map(({ cls, label, sample }) => (
            <div key={cls} style={{ borderBottom: `1px solid ${color.ink800}`, paddingBottom: '16px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.ink700, letterSpacing: '0.04em', marginBottom: '6px' }}>{label}</div>
              <p className={cls} style={{ color: color.paper50, margin: 0, maxWidth: '65ch' }}>{sample}</p>
            </div>
          ))}

          <Divider />

          {[
            { cls: 'type-ui-lg',   label: 'ui/lg  — Space Grotesk 700 · 22px · ls +2%', sample: 'STATUS /' },
            { cls: 'type-ui-md',   label: 'ui/md  — Space Grotesk 700 · 16px · ls +4%', sample: 'QUESTS /' },
            { cls: 'type-ui-sm',   label: 'ui/sm  — Space Grotesk 700 · 13px · ls +8%', sample: 'SKILL MAP /' },
            { cls: 'type-caption', label: 'caption — Space Grotesk 500 · 12px · ls +4%', sample: 'Caption text — labels and supplementary info' },
            { cls: 'type-mono',    label: 'mono  — IBM Plex Mono 500  · 12px · ls +3%', sample: 'v1.0 · 2025-08-04 · coordinates: 48.8566° N, 2.3522° E' },
          ].map(({ cls, label, sample }) => (
            <div key={cls} style={{ borderBottom: `1px solid ${color.ink800}`, paddingBottom: '12px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.ink700, letterSpacing: '0.04em', marginBottom: '6px' }}>{label}</div>
              <div className={cls} style={{ color: color.paper50, textTransform: cls === 'type-caption' || cls === 'type-mono' ? undefined : 'uppercase' }}>
                {sample}
              </div>
            </div>
          ))}
        </div>
      </ShowSection>

      {/* ── 3. TOKENS — BORDERS, SHADOWS, TEXTURES ────────────────────────── */}
      <ShowSection id="tokens" title="03 — Borders, Shadows & Textures">
        {/* Borders */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Border Widths
          </div>
          <Row>
            {[
              { label: 'thin — 1px',    border: '1px solid var(--color-paper-50)' },
              { label: 'default — 2px', border: '2px solid var(--color-paper-50)' },
              { label: 'strong — 4px',  border: '4px solid var(--color-paper-50)' },
              { label: 'impact — 6px',  border: '6px solid var(--color-paper-50)' },
            ].map(({ label, border }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
                <div style={{ width: '80px', height: '40px', background: color.ink800, border }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.paper300 }}>{label}</span>
              </div>
            ))}
          </Row>
        </div>

        <Divider />

        {/* Shadows */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Hard-Offset Shadows (zero blur)
          </div>
          <Row>
            <ShadowCard tokenName="shadow/xs"       value={`2px 2px 0 ${color.ink950}`}    label="2×2 ink" />
            <ShadowCard tokenName="shadow/sm"       value={`4px 4px 0 ${color.ink950}`}    label="4×4 ink" />
            <ShadowCard tokenName="shadow/md"       value={`8px 8px 0 ${color.ink950}`}    label="8×8 ink" />
            <ShadowCard tokenName="shadow/lg"       value={`14px 14px 0 ${color.ink950}`}  label="14×14 ink" />
            <ShadowCard tokenName="shadow/sm-red"   value={`4px 4px 0 ${color.red500}`}    label="4×4 red" />
            <ShadowCard tokenName="shadow/sm-yellow" value={`4px 4px 0 ${color.yellow400}`} label="4×4 yellow" />
            <ShadowCard tokenName="shadow/sm-blue"  value={`4px 4px 0 ${color.blue500}`}   label="4×4 blue" />
            <ShadowCard tokenName="shadow/neg"      value={`-6px 6px 0 ${color.ink950}`}   label="-6×6 ink" />
          </Row>
        </div>

        <Divider />

        {/* Radius */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Border Radius (0–4px; pill only for metadata labels)
          </div>
          <Row>
            {[
              { label: 'radius/none — 0px',  r: '0px' },
              { label: 'radius/sm — 2px',    r: '2px' },
              { label: 'radius/md — 4px',    r: '4px' },
              { label: 'radius/pill — 999px (tags only)', r: '999px' },
            ].map(({ label, r }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ width: '80px', height: '40px', background: color.paper50, border: `2px solid ${color.ink950}`, borderRadius: r }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5rem', color: color.paper300, maxWidth: '100px' }}>{label}</span>
              </div>
            ))}
          </Row>
        </div>

        <Divider />

        {/* Textures */}
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Texture Overlays
          </div>
          <Row>
            {[
              { cls: 'texture-grain',    bg: color.ink900,  label: 'grain — dark surface\n3–8% overlay' },
              { cls: 'texture-paper',    bg: color.paper50, label: 'paper — light surface\n8–12% multiply' },
              { cls: 'texture-halftone', bg: color.ink900,  label: 'halftone — shapes only\nnever behind body text' },
            ].map(({ cls, bg, label }) => (
              <div key={cls} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div
                  className={cls}
                  style={{ width: '120px', height: '80px', background: bg, border: `2px solid ${color.ink700}` }}
                />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5rem', color: color.paper300, whiteSpace: 'pre-line', maxWidth: '120px' }}>
                  .{cls}{'\n'}{label}
                </span>
              </div>
            ))}
          </Row>
        </div>
      </ShowSection>

      {/* ── 4. MENU ITEM ──────────────────────────────────────────────────── */}
      <ShowSection id="menuitem" title="04 — MenuItem">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '24px', maxWidth: '60ch' }}>
          The primary navigation unit. Implements all six states. Label grows and turns yellow on selected.
          Left accent bar and ▶ marker indicate selection. Right-click subtitle is always visible. Keyboard focusable.
        </p>

        {/* All 6 states on dark background */}
        <div
          style={{
            background: color.ink900,
            border: `2px solid ${color.ink700}`,
            padding: '8px 0',
            maxWidth: '380px',
          }}
        >
          {(
            [
              { state: 'default',  label: 'STATUS',    subtitle: 'About Me',          index: '01' },
              { state: 'hover',    label: 'QUESTS',    subtitle: 'Selected Projects',  index: '02' },
              { state: 'focused',  label: 'JOURNEY',   subtitle: 'Experience',         index: '03' },
              { state: 'selected', label: 'SKILL MAP', subtitle: 'Tools & Capabilities', index: '04', status: 'NEW' },
              { state: 'pressed',  label: 'ARCHIVE',   subtitle: 'Experiments & Notes', index: '05' },
              { state: 'disabled', label: 'SAVE POINT', subtitle: 'Contact',           index: '06' },
            ] as const
          ).map((item) => (
            <div key={item.state}>
              <div style={{ paddingLeft: '16px', paddingTop: '4px' }}>
                <StateLabel label={item.state} />
              </div>
              <MenuItem
                label={item.label}
                subtitle={item.subtitle}
                index={item.index}
                status={'status' in item ? item.status : undefined}
                forceState={item.state}
              />
            </div>
          ))}
        </div>

        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5625rem', color: color.ink700, marginTop: '12px', letterSpacing: '0.04em' }}>
          ↑ The last item is also interactive — try hover/focus/click on the non-forced versions below.
        </p>

        <Divider />

        {/* Interactive version */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
          Interactive (no forceState)
        </div>
        <div
          style={{
            background: color.ink900,
            border: `2px solid ${color.ink700}`,
            padding: '8px 0',
            maxWidth: '380px',
          }}
        >
          {(['STATUS', 'QUESTS', 'JOURNEY', 'SKILL MAP', 'ARCHIVE', 'SAVE POINT'] as const).map((label, i) => (
            <MenuItem
              key={label}
              label={label}
              subtitle={['About Me', 'Selected Projects', 'Experience', 'Tools & Capabilities', 'Experiments & Notes', 'Contact'][i]}
              index={String(i + 1).padStart(2, '0')}
            />
          ))}
        </div>
      </ShowSection>

      {/* ── 5. IMPACT BUTTON ──────────────────────────────────────────────── */}
      <ShowSection id="button" title="05 — ImpactButton">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '24px', maxWidth: '60ch' }}>
          Brutalist button with hard border, zero-blur offset shadow, and shadow-collapse on press.
          Four variants × six states.
        </p>

        {(['primary', 'secondary', 'destructive', 'icon-only'] as const).map((variant) => (
          <div key={variant} style={{ marginBottom: '32px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
              variant:{variant}
            </div>
            <Row>
              {(
                [
                  { state: 'default',  label: 'DEFAULT'  },
                  { state: 'hover',    label: 'HOVER'    },
                  { state: 'pressed',  label: 'PRESSED'  },
                  { state: 'focused',  label: 'FOCUSED'  },
                  { state: 'disabled', label: 'DISABLED' },
                  { state: 'loading',  label: 'LOADING'  },
                ] as const
              ).map(({ state, label }) => (
                <Cell key={state}>
                  <StateLabel label={state} />
                  <ImpactButton
                    label={variant === 'icon-only' ? undefined : label}
                    variant={variant}
                    icon={variant === 'icon-only'
                      ? <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="8" x2="13" y2="8"/><polyline points="9,4 13,8 9,12"/></svg>
                      : undefined
                    }
                    forceState={state}
                  />
                </Cell>
              ))}
            </Row>
          </div>
        ))}

        <Divider />
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
          Interactive (no forceState)
        </div>
        <Row>
          <ImpactButton label="PRIMARY" variant="primary" />
          <ImpactButton label="SECONDARY" variant="secondary" />
          <ImpactButton label="DESTRUCTIVE" variant="destructive" />
          <ImpactButton
            variant="icon-only"
            icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="8" x2="13" y2="8"/><polyline points="9,4 13,8 9,12"/></svg>}
          />
        </Row>
      </ShowSection>

      {/* ── 6. SECTION TITLE ──────────────────────────────────────────────── */}
      <ShowSection id="title" title="06 — SectionTitle">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '32px', maxWidth: '60ch' }}>
          Five variants: impact (default), editorial, compact, vertical, outlined.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {(
            [
              { variant: 'impact',    overline: 'Selected Work',    title: 'QUESTS',    chapterNumber: '02 —',  subtitle: 'A selection of shipped products and open experiments.' },
              { variant: 'editorial', overline: 'Skills & Tools',   title: 'SKILL MAP', chapterNumber: '04 —',  subtitle: undefined },
              { variant: 'compact',   overline: 'Recent Work',      title: 'PROJECTS',  chapterNumber: undefined, subtitle: undefined },
              { variant: 'outlined',  overline: 'Who I am',         title: 'STATUS',    chapterNumber: undefined, subtitle: 'Currently building. Always experimenting.' },
            ] as const
          ).map(({ variant, overline, title, chapterNumber, subtitle }) => (
            <div key={variant}>
              <StateLabel label={`variant:${variant}`} />
              <SectionTitle
                variant={variant}
                overline={overline}
                title={title}
                chapterNumber={chapterNumber}
                subtitle={subtitle}
              />
            </div>
          ))}

          {/* Vertical needs its own row to avoid clipping */}
          <div style={{ height: '160px', position: 'relative' }}>
            <StateLabel label="variant:vertical" />
            <SectionTitle variant="vertical" title="JOURNEY" chapterNumber="03" />
          </div>
        </div>
      </ShowSection>

      {/* ── 7. METADATA TAG + STATUS STAMP ───────────────────────────────── */}
      <ShowSection id="tags" title="07 — MetadataTag & StatusStamp">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '24px', maxWidth: '60ch' }}>
          MetadataTag: uppercase, compact, 12px. 0px radius default, 999px for pill variant.
          StatusStamp: heavy border, optional rotation, stamp texture.
        </p>

        {/* MetadataTag variants */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            MetadataTag variants & accents
          </div>
          <Row>
            <MetadataTag label="2025"        />
            <MetadataTag label="Lead Designer" />
            <MetadataTag label="React"       accent="blue"    />
            <MetadataTag label="Shipped"     accent="green"   />
            <MetadataTag label="Archived"    accent="neutral" variant="dark" />
            <MetadataTag label="Experimental" accent="pink"   />
            <MetadataTag label="Pill Style"  variant="pill"   accent="yellow" />
            <MetadataTag label="Solo"        variant="pill"   />
            <MetadataTag label="4 Months"    accent="red"     />
          </Row>
        </div>

        <Divider />

        {/* StatusStamp states */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            StatusStamp — all statuses × sizes
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {(['ACTIVE', 'COMPLETED', 'IN PROGRESS', 'ARCHIVED', 'EXPERIMENTAL'] as const).map((status) => (
              <Row key={status}>
                <Cell width={120}><StateLabel label={status.toLowerCase()} /></Cell>
                <StatusStamp status={status} size="sm" />
                <StatusStamp status={status} size="md" />
                <StatusStamp status={status} size="lg" />
                <StatusStamp status={status} size="md" rotation={-3} />
              </Row>
            ))}
          </div>
        </div>
      </ShowSection>

      {/* ── 8. IMAGE FRAME ────────────────────────────────────────────────── */}
      <ShowSection id="imageframe" title="08 — ImageFrame">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '24px', maxWidth: '60ch' }}>
          Six variants. All show placeholder when no src is provided.
          Grain texture overlay applied. No soft blur shadows.
        </p>
        <Row gap={32} wrap>
          {(
            [
              { variant: 'hard-border',   ratio: '4/3'  },
              { variant: 'offset-shadow', ratio: '4/3'  },
              { variant: 'torn-paper',    ratio: '3/2'  },
              { variant: 'photocopy',     ratio: '1/1'  },
              { variant: 'duotone',       ratio: '4/3'  },
              { variant: 'diagonal-crop', ratio: '4/3'  },
            ] as const
          ).map(({ variant, ratio }) => (
            <div key={variant} style={{ width: '200px' }}>
              <StateLabel label={`variant:${variant}`} />
              <ImageFrame
                variant={variant}
                ratio={ratio}
                alt={`${variant} example`}
                placeholderLabel={variant}
                caption={`${variant} — ${ratio}`}
              />
            </div>
          ))}
        </Row>
      </ShowSection>

      {/* ── 9. TOOLTIP ────────────────────────────────────────────────────── */}
      <ShowSection id="tooltip" title="09 — Tooltip">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '24px', maxWidth: '60ch' }}>
          Appears after ≤300ms delay. Max 280px. High contrast. Keyboard accessible via focus.
          No glassmorphism or blur. Hard border.
        </p>
        <Row gap={32}>
          {(['top', 'bottom', 'left', 'right'] as const).map((pos) => (
            <Cell key={pos}>
              <StateLabel label={`position:${pos}`} />
              <div style={{ padding: '40px 20px', display: 'flex', justifyContent: 'center' }}>
                <Tooltip content={`Tooltip content — ${pos} position. Max 280px wide.`} position={pos} delay={0}>
                  <button
                    type="button"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      color: color.paper300,
                      border: `1px solid ${color.paper300}`,
                      padding: '6px 12px',
                      background: 'transparent',
                      cursor: 'pointer',
                      borderRadius: '0px',
                    }}
                  >
                    HOVER / FOCUS
                  </button>
                </Tooltip>
              </div>
            </Cell>
          ))}
        </Row>
      </ShowSection>

      {/* ── 10. BACK CONTROL ──────────────────────────────────────────────── */}
      <ShowSection id="back" title="10 — BackControl">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '24px', maxWidth: '60ch' }}>
          Always visible on deep pages. High-contrast focus ring. ESC hint visible.
          44×44px touch target. Keyboard accessible.
        </p>
        <Row>
          <Cell>
            <StateLabel label="default + interactive" />
            <BackControl label="BACK" showEscHint />
          </Cell>
          <Cell>
            <StateLabel label="custom label" />
            <BackControl label="QUESTS" showEscHint={false} />
          </Cell>
          <Cell>
            <StateLabel label="no esc hint" />
            <BackControl label="RETURN" showEscHint={false} />
          </Cell>
        </Row>
      </ShowSection>

      {/* ── 11. PROJECT LIST ITEM ─────────────────────────────────────────── */}
      <ShowSection id="project" title="11 — ProjectListItem">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '24px', maxWidth: '60ch' }}>
          Two variants: compact-row (default) and featured. Three interactive states.
          Yellow accent on selection. Hard shadow. Status stamp. Thumbnail with ImageFrame.
        </p>

        {/* compact-row variants */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            variant:compact-row — all states
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {(
              [
                { state: 'default',  status: 'COMPLETED'   },
                { state: 'hover',    status: 'ACTIVE'       },
                { state: 'selected', status: 'IN PROGRESS'  },
              ] as const
            ).map(({ state, status }) => (
              <div key={state}>
                <StateLabel label={state} />
                <ProjectListItem
                  index={`0${['default','hover','selected'].indexOf(state)+1}`}
                  name="Interface System Rebuild"
                  category="Main Quest"
                  year="2024"
                  role="Lead Designer + Dev"
                  status={status}
                  description="Rebuilt the component library from scratch after discovering inconsistencies in the original implementation."
                  variant="compact-row"
                  forceState={state}
                />
              </div>
            ))}
          </div>
        </div>

        <Divider />

        {/* featured variant */}
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            variant:featured — default + selected
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '720px' }}>
            <div>
              <StateLabel label="default" />
              <ProjectListItem
                index="01"
                name="Design System for a Fintech Dashboard"
                category="Main Quest"
                year="2024"
                role="Lead Designer"
                status="COMPLETED"
                description="Built a full token-based design system, implemented with React and documented in Storybook."
                variant="featured"
                forceState="default"
              />
            </div>
            <div>
              <StateLabel label="selected" />
              <ProjectListItem
                index="02"
                name="JRPG Portfolio Generator"
                category="Experiment"
                year="2025"
                role="Solo"
                status="IN PROGRESS"
                description="This site. An experiment in expressive portfolio design using game UI conventions."
                variant="featured"
                forceState="selected"
              />
            </div>
          </div>
        </div>
      </ShowSection>

      {/* ── 12. SKILL SYSTEM ──────────────────────────────────────────────── */}
      <ShowSection id="skillmap" title="12 — SkillNode, SkillConnector & SkillDetailPanel">
        <p className="type-body-sm" style={{ color: color.paper300, marginBottom: '32px', maxWidth: '60ch' }}>
          SkillNode uses SVG hexagon with precise fill + stroke per state.
          ConnectorLayer renders SVG lines between nodes.
          SkillDetailPanel shows full skill metadata. No fake percentage scores.
        </p>

        {/* Node states side-by-side */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
            SkillNode — all node states
          </div>
          <Row gap={16}>
            {(
              [
                { nodeState: 'core',      skill: 'CORE',      branch: 'Core',     label: 'core' },
                { nodeState: 'active',    skill: 'ACTIVE',    branch: 'Frontend', label: 'active' },
                { nodeState: 'exploring', skill: 'EXPLORE',   branch: 'Design',   label: 'exploring' },
                { nodeState: 'locked',    skill: 'LOCKED',    branch: 'Backend',  label: 'locked' },
                { nodeState: 'active',    skill: 'SELECTED',  branch: 'Workflow', label: 'selected', isSelected: true },
                { nodeState: 'active',    skill: 'HOVER',     branch: 'Frontend', label: 'hover',    forceHover: true },
              ] as const
            ).map((n) => (
              <div key={n.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <StateLabel label={n.label} />
                <SkillNode
                  skill={n.skill}
                  branch={n.branch as any}
                  nodeState={n.nodeState}
                  isSelected={'isSelected' in n ? n.isSelected : false}
                  forceHover={'forceHover' in n ? n.forceHover : false}
                  size="md"
                />
              </div>
            ))}
          </Row>
        </div>

        <Divider />

        {/* Standalone SkillDetailPanel */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
            SkillDetailPanel — standalone
          </div>
          <Row gap={24} wrap>
            {(
              [
                { status: 'Core',              skill: 'REACT',   category: 'Frontend' },
                { status: 'Exploring',         skill: 'MOTION',  category: 'Frontend' },
                { status: 'Working knowledge', skill: 'FASTAPI', category: 'Backend'  },
              ] as const
            ).map(({ status, skill, category }) => (
              <SkillDetailPanel
                key={skill}
                skill={skill}
                category={category}
                status={status}
                description="Placeholder — real content replaces this before screens are built."
                evidence="Used in multiple shipped projects across 2023–2025."
                relatedProjects={['QUEST 01', 'QUEST 02']}
                subskills={['hook-a', 'lib-b', 'tool-c']}
              />
            ))}
          </Row>
        </div>

        <Divider />

        {/* Interactive mini skill map */}
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: color.paper300, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Interactive Skill Map — SkillNode + ConnectorLayer + SkillDetailPanel
          </div>
          <MiniSkillMap />
        </div>
      </ShowSection>

      {import.meta.env.DEV && (
        <ShowSection id="journey-audit" title="13 \u2014 Journey Data Audit">
          <JourneyDataAudit />
        </ShowSection>
      )}

      {import.meta.env.DEV && JourneyScaleLab && (
        <ShowSection id="journey-scale-lab" title="14 \u2014 Journey Scale Lab">
          <Suspense fallback={<p role="status">LOADING SYNTHETIC SCALE FIXTURE...</p>}>
            <JourneyScaleLab />
          </Suspense>
        </ShowSection>
      )}

      {/* Footer */}
      <footer
        style={{
          borderTop: `2px solid ${color.ink700}`,
          paddingTop: '32px',
          marginTop: '32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          <div className="type-ui-sm" style={{ color: color.paper300, textTransform: 'uppercase', marginBottom: '4px' }}>
            Phase 1 — Foundation Complete
          </div>
          <div className="type-mono" style={{ color: color.ink700 }}>
            No screens built. No portfolio copy. No new colors, fonts, radius values, or shadow types.
          </div>
        </div>
        <div className="type-mono" style={{ color: color.ink700 }}>
          v1.0 · Foundation · 2026
        </div>
      </footer>
    </div>
  )
}
