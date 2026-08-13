import { color, font, shadow, transition } from '../lib/tokens'
import MetadataTag from './MetadataTag'
import BackControl from './BackControl'

export type SkillStatus = 'CORE' | 'APPLIED' | 'WORKING' | 'EXPLORING' | 'Core' | 'Strong' | 'Working knowledge' | 'Exploring' | 'In progress'

interface SkillDetailPanelProps {
  skill: string
  category: string
  status: SkillStatus
  evidence: string
  relatedProjects: string[]
  description: string
  subskills: string[]
  relatedSkills?: string[]
  skillType?: string
  layout?: 'compact' | 'wide'
  onClose?: () => void
}

const statusConfig: Record<SkillStatus, { color: string; accent: string }> = {
  'CORE':              { color: color.yellow400, accent: color.yellow400 },
  'APPLIED':           { color: color.green400,  accent: color.green400 },
  'WORKING':           { color: color.paper50,   accent: color.paper300 },
  'EXPLORING':         { color: color.blue300,   accent: color.blue500 },
  'Core':              { color: color.yellow400, accent: color.yellow400 },
  'Strong':            { color: color.green400,  accent: color.green400 },
  'Working knowledge': { color: color.paper50,   accent: color.paper300 },
  'Exploring':         { color: color.blue300,   accent: color.blue500 },
  'In progress':       { color: color.red300,    accent: color.red500 },
}

export default function SkillDetailPanel({
  skill,
  category,
  status,
  evidence,
  relatedProjects,
  description,
  subskills,
  relatedSkills = [],
  skillType,
  layout = 'compact',
  onClose,
}: SkillDetailPanelProps) {
  const { color: statusColor, accent } = statusConfig[status]

  return (
    <aside
      role="complementary"
      aria-label={`Details for ${skill}`}
      aria-live="polite"
      className={`skill-detail-panel skill-detail-panel--${layout}`}
      style={{
        background: color.ink900,
        border: `2px solid ${color.paper300}`,
        boxShadow: shadow.lgPaper,
        borderRadius: '0px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        maxWidth: layout === 'wide' ? 'none' : '360px',
        width: '100%',
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ flex: 1 }}>
          {/* Category overline */}
          <span
            style={{
              display: 'block',
              fontFamily: font.mono,
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: accent,
              marginBottom: '6px',
            }}
          >
            {category}
          </span>

          {/* Skill name */}
          <h3
            className="type-heading-md"
            style={{ color: color.paper50, margin: 0, textTransform: 'uppercase' }}
          >
            {skill}
          </h3>
        </div>

        {onClose && (
          <BackControl label="" onBack={onClose} showEscHint={false} />
        )}
      </div>

      {/* Status indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          aria-hidden="true"
          style={{
            width: '8px',
            height: '8px',
            background: statusColor,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: font.ui,
            fontSize: '0.8125rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: statusColor,
          }}
        >
          {status}
        </span>
        {skillType && (
          <span style={{ marginLeft: 'auto', fontFamily: font.mono, fontSize: '0.625rem', textTransform: 'uppercase', color: color.paper300 }}>
            TYPE / {skillType}
          </span>
        )}
      </div>

      {/* Horizontal separator */}
      <div aria-hidden="true" style={{ height: '1px', background: color.ink700 }} />

      {/* Description */}
      <div>
        <span
          style={{
            display: 'block',
            fontFamily: font.mono,
            fontSize: '0.625rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: color.paper300,
            marginBottom: '6px',
          }}
        >
          — About
        </span>
        <p
          className="type-body-sm"
          style={{ color: color.paper50, margin: 0, maxWidth: '52ch' }}
        >
          {description}
        </p>
      </div>

      {/* Evidence */}
      <div>
        <span
          style={{
            display: 'block',
            fontFamily: font.mono,
            fontSize: '0.625rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: color.paper300,
            marginBottom: '6px',
          }}
        >
          — Evidence
        </span>
        <p
          className="type-body-sm"
          style={{ color: color.paper300, margin: 0, fontStyle: 'italic', maxWidth: '52ch' }}
        >
          {evidence}
        </p>
      </div>

      {/* Subskills */}
      {subskills.length > 0 && (
        <div>
          <span
            style={{
              display: 'block',
              fontFamily: font.mono,
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: color.paper300,
              marginBottom: '8px',
            }}
          >
            — Tools & Subskills
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {subskills.map((s) => (
              <code
                key={s}
                style={{
                  fontFamily: font.mono,
                  fontSize: '0.6875rem',
                  letterSpacing: '0.04em',
                  color: color.paper50,
                  background: color.ink800,
                  border: `1px solid ${color.ink700}`,
                  padding: '3px 8px',
                  borderRadius: '0px',
                }}
              >
                {s}
              </code>
            ))}
          </div>
        </div>
      )}

      {relatedSkills.length > 0 && (
        <div>
          <span style={{ display: 'block', fontFamily: font.mono, fontSize: '0.625rem', textTransform: 'uppercase', color: color.paper300, marginBottom: '8px' }}>
            — Related
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {relatedSkills.map((related) => <MetadataTag key={related} label={related} accent="blue" />)}
          </div>
        </div>
      )}

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <div>
          <span
            style={{
              display: 'block',
              fontFamily: font.mono,
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: color.paper300,
              marginBottom: '8px',
            }}
          >
            — Seen In
          </span>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
            }}
          >
            {relatedProjects.map((p) => (
              <MetadataTag key={p} label={p} accent="yellow" />
            ))}
          </div>
        </div>
      )}

      {/* Status transition key */}
      <div
        aria-hidden="true"
        style={{
          height: '2px',
          background: accent,
          transition: transition('background-color'),
          marginTop: '4px',
        }}
      />
    </aside>
  )
}
