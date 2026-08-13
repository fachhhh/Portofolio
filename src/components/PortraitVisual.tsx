import hadyanPortrait from '../assets/hadyan-portrait.png'
import { color } from '../lib/tokens'

interface PortraitVisualProps {
  src?: string
  alt?: string
  /** Opacity/offset treatment for non-active (menu context) vs always-active (status page) */
  isActive?: boolean
  /** CSS animation value, applied to the root element */
  animStyle?: string
  /** 'menu' = compact with selection-driven opacity; 'page' = always full, larger shadow */
  size?: 'menu' | 'page'
}

export default function PortraitVisual({
  src = hadyanPortrait,
  alt = 'Hadyan Fachri portrait',
  isActive = true,
  animStyle,
  size = 'menu',
}: PortraitVisualProps) {
  const isPage = size === 'page'

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        aspectRatio: '3 / 4',
        background: color.ink900,
        border: `4px solid ${color.paper50}`,
        boxShadow: isPage
          ? `16px 16px 0 ${color.yellow400}`
          : `12px 12px 0 ${color.yellow400}`,
        opacity: isActive ? 1 : 0.22,
        transform: isActive ? 'translateX(0)' : 'translateX(8px)',
        transition: 'opacity 240ms var(--ease-snappy), transform 240ms var(--ease-snappy)',
        overflow: 'hidden',
        animation: animStyle,
        flexShrink: 0,
      }}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center bottom',
          filter: 'grayscale(1) contrast(1.15)',
          display: 'block',
          background: color.ink900,
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, var(--color-ink-950) 1px, transparent 1px)',
          backgroundSize: '6px 6px',
          opacity: 0.18,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
