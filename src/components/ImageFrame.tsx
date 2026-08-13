import { color } from '../lib/tokens'

export type ImageFrameVariant =
  | 'hard-border'
  | 'torn-paper'
  | 'offset-shadow'
  | 'photocopy'
  | 'duotone'
  | 'diagonal-crop'

type AspectRatio = '4/3' | '3/2' | '1/1' | '16/9'

interface ImageFrameProps {
  src?: string
  alt?: string
  variant?: ImageFrameVariant
  ratio?: AspectRatio
  caption?: string
  placeholderLabel?: string
}

const ratioValues: Record<AspectRatio, string> = {
  '4/3':  '75%',
  '3/2':  '66.67%',
  '1/1':  '100%',
  '16/9': '56.25%',
}

export default function ImageFrame({
  src,
  alt = '',
  variant = 'hard-border',
  ratio = '4/3',
  caption,
  placeholderLabel,
}: ImageFrameProps) {
  const paddingTop = ratioValues[ratio]

  /* Variant-specific box shadow and clip-path */
  const shadowMap: Partial<Record<ImageFrameVariant, string>> = {
    'offset-shadow': `8px 8px 0 ${color.ink950}`,
    'hard-border':   `4px 4px 0 ${color.ink950}`,
  }

  const borderMap: Partial<Record<ImageFrameVariant, string>> = {
    'hard-border':   `4px solid ${color.paper50}`,
    'torn-paper':    `2px solid ${color.paper200}`,
    'offset-shadow': `3px solid ${color.paper50}`,
    'photocopy':     `2px solid ${color.paper50}`,
    'duotone':       `2px solid ${color.red500}`,
    'diagonal-crop': `3px solid ${color.yellow400}`,
  }

  /* Diagonal crop uses clip-path */
  const clipPath = variant === 'diagonal-crop'
    ? 'polygon(0 0, 96% 0, 100% 6%, 100% 100%, 4% 100%, 0 94%)'
    : undefined

  /* Photocopy: high-contrast filter */
  const imageFilter = variant === 'photocopy'
    ? 'contrast(1.4) saturate(0) brightness(1.1)'
    : variant === 'duotone'
    ? 'contrast(1.2) saturate(0.4) sepia(0.5)'
    : 'contrast(1.1) saturate(0.95)'

  /* Torn paper edge: rough clip-path approximation */
  const tornClip = variant === 'torn-paper'
    ? 'polygon(0 0, 100% 0, 100% 88%, 97% 91%, 100% 94%, 98% 97%, 100% 100%, 2% 100%, 0 97%, 3% 94%, 0 90%, 2% 87%, 0 84%)'
    : undefined

  const effectiveClip = clipPath ?? tornClip

  return (
    <figure
      style={{
        margin: 0,
        display: 'inline-block',
        width: '100%',
      }}
    >
      <div
        className="texture-grain"
        style={{
          position: 'relative',
          paddingTop,
          overflow: 'hidden',
          border: borderMap[variant],
          boxShadow: shadowMap[variant],
          clipPath: effectiveClip,
          borderRadius: '0px',
        }}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              filter: imageFilter,
              display: 'block',
            }}
          />
        ) : (
          /* Placeholder when no src */
          <div
            aria-label={placeholderLabel ?? 'Image placeholder'}
            role="img"
            style={{
              position: 'absolute',
              inset: 0,
              background: color.ink800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            {/* Simple crosshair placeholder */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
              style={{ opacity: 0.35 }}
            >
              <line x1="0" y1="20" x2="40" y2="20" stroke={color.paper300} strokeWidth="1" />
              <line x1="20" y1="0" x2="20" y2="40" stroke={color.paper300} strokeWidth="1" />
              <rect x="8" y="8" width="24" height="24" stroke={color.paper300} strokeWidth="1" fill="none" />
              <line x1="8" y1="8" x2="32" y2="32" stroke={color.paper300} strokeWidth="0.5" />
              <line x1="32" y1="8" x2="8" y2="32" stroke={color.paper300} strokeWidth="0.5" />
            </svg>
            {placeholderLabel && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.625rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: color.paper300,
                  opacity: 0.5,
                }}
              >
                {placeholderLabel}
              </span>
            )}
          </div>
        )}

        {/* Misregistration shadow — offset color layer, very subtle */}
        {variant === 'offset-shadow' && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: color.red500,
              opacity: 0.07,
              transform: 'translate(3px, 3px)',
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {caption && (
        <figcaption
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            lineHeight: 1.4,
            color: color.paper300,
            marginTop: '8px',
            paddingLeft: '4px',
            borderLeft: `2px solid ${color.paper300}`,
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
