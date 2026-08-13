import { useState } from 'react'
import { color, font, shadow, transition } from '../lib/tokens'
import MetadataTag from './MetadataTag'
import StatusStamp, { type StampStatus } from './StatusStamp'
import ImageFrame from './ImageFrame'

export type ProjectCategory = 'Main Quest' | 'Side Quest' | 'Experiment' | 'Archived Mission'
export type ProjectItemVariant = 'compact-row' | 'featured' | 'poster'
export type ProjectItemState = 'default' | 'hover' | 'selected'

interface ProjectListItemProps {
  index: string
  name: string
  category: ProjectCategory
  year: string
  role: string
  status: StampStatus
  thumbnailSrc?: string
  description: string
  variant?: ProjectItemVariant
  forceState?: ProjectItemState
  onClick?: () => void
}

const categoryAccent: Record<ProjectCategory, string> = {
  'Main Quest':       color.yellow400,
  'Side Quest':       color.blue300,
  'Experiment':       color.pink500,
  'Archived Mission': color.paper300,
}

export default function ProjectListItem({
  index,
  name,
  category,
  year,
  role,
  status,
  thumbnailSrc,
  description,
  variant = 'compact-row',
  forceState,
  onClick,
}: ProjectListItemProps) {
  const [internalState, setInternalState] = useState<ProjectItemState>('default')
  const s = forceState ?? internalState

  const isHover    = s === 'hover'
  const isSelected = s === 'selected'
  const isActive   = isHover || isSelected

  const accentColor = categoryAccent[category]

  const boxShadow = isSelected ? shadow.mdYellow
    : isHover                  ? shadow.smYellow
    : 'none'

  const transform = isActive ? 'translateX(4px)' : 'none'

  if (variant === 'featured') {
    return (
      <article
        onClick={onClick}
        onMouseEnter={() => !forceState && setInternalState('hover')}
        onMouseLeave={() => !forceState && setInternalState('default')}
        onFocus={()    => !forceState && setInternalState('hover')}
        onBlur={()     => !forceState && setInternalState('default')}
        tabIndex={0}
        role="button"
        aria-label={`View project: ${name}`}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0',
          border: `2px solid ${isSelected ? color.yellow400 : color.paper300}`,
          boxShadow,
          transform,
          transition: transition('transform, box-shadow, border-color'),
          cursor: 'pointer',
          background: isSelected ? color.ink900 : color.ink950,
          position: 'relative',
        }}
      >
        {/* Left — thumbnail */}
        <div style={{ overflow: 'hidden', minHeight: '240px' }}>
          <ImageFrame
            src={thumbnailSrc}
            alt={name}
            ratio="3/2"
            variant="hard-border"
            placeholderLabel={name}
          />
        </div>

        {/* Right — text content */}
        <div
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderLeft: `2px solid ${isSelected ? color.yellow400 : color.ink700}`,
          }}
        >
          <div>
            {/* Top row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <span style={{ fontFamily: font.mono, fontSize: '0.75rem', color: accentColor }}>
                {index}
              </span>
              <span
                style={{
                  fontFamily: font.mono,
                  fontSize: '0.625rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: accentColor,
                  borderLeft: `2px solid ${accentColor}`,
                  paddingLeft: '8px',
                }}
              >
                {category}
              </span>
            </div>

            <h3
              className="type-heading-xl"
              style={{
                color: isSelected ? color.yellow400 : color.paper50,
                margin: '0 0 12px',
                textTransform: 'uppercase',
                transition: transition('color'),
              }}
            >
              {name}
            </h3>

            <p
              className="type-body-sm"
              style={{ color: color.paper300, margin: '0 0 20px', maxWidth: '52ch' }}
            >
              {description}
            </p>
          </div>

          {/* Bottom metadata */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <MetadataTag label={year} />
            <MetadataTag label={role} />
            <StatusStamp status={status} size="sm" />
          </div>
        </div>

        {/* Selected yellow accent bar — left edge */}
        {isSelected && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '6px',
              background: color.yellow400,
            }}
          />
        )}
      </article>
    )
  }

  /* compact-row (default) */
  return (
    <article
      onClick={onClick}
      onMouseEnter={() => !forceState && setInternalState('hover')}
      onMouseLeave={() => !forceState && setInternalState('default')}
      onFocus={()    => !forceState && setInternalState('hover')}
      onBlur={()     => !forceState && setInternalState('default')}
      tabIndex={0}
      role="button"
      aria-label={`View project: ${name}`}
      style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: '0',
        borderBottom: `2px solid ${color.ink700}`,
        boxShadow,
        transform,
        transition: transition('transform, box-shadow, border-color'),
        cursor: 'pointer',
        background: isSelected ? color.ink900 : 'transparent',
        position: 'relative',
        minHeight: '44px',
      }}
    >
      {/* Left accent bar */}
      <div
        aria-hidden="true"
        style={{
          width: '4px',
          flexShrink: 0,
          background: isActive ? accentColor : color.ink800,
          transition: transition('background-color'),
        }}
      />

      {/* Thumbnail — compact */}
      <div
        style={{
          width: '80px',
          minWidth: '80px',
          overflow: 'hidden',
          background: color.ink800,
          flexShrink: 0,
        }}
      >
        <ImageFrame
          src={thumbnailSrc}
          alt=""
          ratio="4/3"
          variant="hard-border"
          placeholderLabel=""
        />
      </div>

      {/* Text content */}
      <div
        style={{
          flex: 1,
          padding: '12px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '6px',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: font.mono, fontSize: '0.625rem', color: color.paper300 }}>
            {index}
          </span>
          <h3
            className="type-heading-md"
            style={{
              color: isSelected ? color.yellow400 : color.paper50,
              margin: 0,
              textTransform: 'uppercase',
              transition: transition('color'),
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {name}
          </h3>
        </div>

        <p
          className="type-body-sm"
          style={{
            color: color.paper300,
            margin: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {description}
        </p>
      </div>

      {/* Metadata column */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: '6px',
          padding: '12px 16px',
          flexShrink: 0,
        }}
      >
        <StatusStamp status={status} size="sm" />
        <div style={{ display: 'flex', gap: '6px' }}>
          <MetadataTag label={year} />
          <MetadataTag label={role} variant="dark" />
        </div>
      </div>

      {/* Arrow marker */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          color: isActive ? color.yellow400 : color.ink700,
          fontFamily: font.mono,
          fontSize: '1rem',
          transition: transition('color'),
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        →
      </div>
    </article>
  )
}
