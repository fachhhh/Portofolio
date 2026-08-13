import { color, font } from '../lib/tokens'

export type SectionTitleVariant = 'impact' | 'editorial' | 'compact' | 'vertical' | 'outlined'

interface SectionTitleProps {
  overline?: string
  title: string
  chapterNumber?: string
  subtitle?: string
  variant?: SectionTitleVariant
}

export default function SectionTitle({
  overline,
  title,
  chapterNumber,
  subtitle,
  variant = 'impact',
}: SectionTitleProps) {
  if (variant === 'impact') {
    return (
      <div style={{ position: 'relative', display: 'inline-block' }}>
        {/* Chapter number — top-left in mono */}
        {chapterNumber && (
          <span
            style={{
              display: 'block',
              fontFamily: font.mono,
              fontSize: '0.75rem',
              letterSpacing: '0.06em',
              color: color.paper300,
              marginBottom: '8px',
              textTransform: 'uppercase',
            }}
          >
            {chapterNumber}
          </span>
        )}

        {/* Overline */}
        {overline && (
          <span
            style={{
              display: 'block',
              fontFamily: font.mono,
              fontSize: '0.75rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: color.red500,
              marginBottom: '8px',
            }}
          >
            {overline}
          </span>
        )}

        {/* Title with starburst accent */}
        <div style={{ position: 'relative' }}>
          {/* Decorative accent rectangle behind text */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '6px',
              left: '-8px',
              width: '16px',
              height: '80%',
              background: color.red500,
              zIndex: 0,
            }}
          />
          <h2
            className="type-display-lg"
            style={{
              position: 'relative',
              zIndex: 1,
              color: color.paper50,
              margin: 0,
              paddingLeft: '16px',
              textTransform: 'uppercase',
            }}
          >
            {title}
          </h2>
        </div>

        {subtitle && (
          <p
            className="type-body-md"
            style={{
              color: color.paper300,
              marginTop: '12px',
              marginBottom: 0,
              maxWidth: '56ch',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    )
  }

  if (variant === 'editorial') {
    return (
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '20px',
            marginBottom: '12px',
          }}
        >
          {chapterNumber && (
            <span
              style={{
                fontFamily: font.mono,
                fontSize: '0.75rem',
                color: color.yellow400,
                letterSpacing: '0.04em',
              }}
            >
              {chapterNumber}
            </span>
          )}
          {overline && (
            <span
              style={{
                fontFamily: font.mono,
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: color.paper300,
              }}
            >
              — {overline}
            </span>
          )}
        </div>

        {/* Horizontal rule */}
        <div
          aria-hidden="true"
          style={{
            height: '4px',
            background: color.paper50,
            width: '64px',
            marginBottom: '16px',
          }}
        />

        <h2
          className="type-display-xl"
          style={{
            color: color.paper50,
            margin: 0,
            textTransform: 'uppercase',
          }}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            className="type-body-lg"
            style={{
              color: color.paper300,
              marginTop: '16px',
              marginBottom: 0,
              maxWidth: '60ch',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div>
        {overline && (
          <span
            style={{
              display: 'block',
              fontFamily: font.mono,
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: color.paper300,
              marginBottom: '6px',
            }}
          >
            {overline}
          </span>
        )}
        <h3
          className="type-heading-lg"
          style={{ color: color.paper50, margin: 0, textTransform: 'uppercase' }}
        >
          {title}
        </h3>
      </div>
    )
  }

  if (variant === 'vertical') {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '8px',
        }}
      >
        {chapterNumber && (
          <span
            style={{
              fontFamily: font.mono,
              fontSize: '0.75rem',
              color: color.yellow400,
              letterSpacing: '0.04em',
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
            }}
          >
            {chapterNumber}
          </span>
        )}
        <h2
          className="type-display-md"
          style={{
            color: color.paper50,
            margin: 0,
            textTransform: 'uppercase',
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
          }}
        >
          {title}
        </h2>
      </div>
    )
  }

  /* outlined */
  return (
    <div>
      {overline && (
        <span
          style={{
            display: 'block',
            fontFamily: font.mono,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: color.red500,
            marginBottom: '8px',
          }}
        >
          {overline}
        </span>
      )}
      <h2
        className="type-display-lg"
        style={{
          color: 'transparent',
          margin: 0,
          textTransform: 'uppercase',
          WebkitTextStroke: `2px ${color.paper50}`,
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="type-body-md"
          style={{ color: color.paper300, marginTop: '12px', marginBottom: 0 }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
