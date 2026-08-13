/* Typed references to CSS custom property names.
   Import and use these instead of bare strings to get autocomplete. */

export const color = {
  ink950: 'var(--color-ink-950)',
  ink900: 'var(--color-ink-900)',
  ink800: 'var(--color-ink-800)',
  ink700: 'var(--color-ink-700)',
  paper50:  'var(--color-paper-50)',
  paper100: 'var(--color-paper-100)',
  paper200: 'var(--color-paper-200)',
  paper300: 'var(--color-paper-300)',
  red500: 'var(--color-red-500)',
  red600: 'var(--color-red-600)',
  red300: 'var(--color-red-300)',
  yellow400: 'var(--color-yellow-400)',
  yellow500: 'var(--color-yellow-500)',
  yellow200: 'var(--color-yellow-200)',
  blue500: 'var(--color-blue-500)',
  blue600: 'var(--color-blue-600)',
  blue300: 'var(--color-blue-300)',
  green400: 'var(--color-green-400)',
  green500: 'var(--color-green-500)',
  pink500: 'var(--color-pink-500)',
  pink600: 'var(--color-pink-600)',
} as const

export const semantic = {
  bgBase:            'var(--bg-base)',
  bgSurface:         'var(--bg-surface)',
  bgSurfaceDark:     'var(--bg-surface-dark)',
  bgMuted:           'var(--bg-muted)',
  textOnDark:        'var(--text-on-dark)',
  textSecondaryDark: 'var(--text-secondary-dark)',
  textOnLight:       'var(--text-on-light)',
  textSecondaryLight:'var(--text-secondary-light)',
  accentPrimary:     'var(--accent-primary)',
  accentSecondary:   'var(--accent-secondary)',
  accentTertiary:    'var(--accent-tertiary)',
  statusSuccess:     'var(--status-success)',
  focusRing:         'var(--focus-ring)',
} as const

export const shadow = {
  xs:        'var(--shadow-xs)',
  sm:        'var(--shadow-sm)',
  md:        'var(--shadow-md)',
  lg:        'var(--shadow-lg)',
  neg:       'var(--shadow-neg)',
  smRed:     'var(--shadow-sm-red)',
  mdRed:     'var(--shadow-md-red)',
  smYellow:  'var(--shadow-sm-yellow)',
  mdYellow:  'var(--shadow-md-yellow)',
  lgYellow:  'var(--shadow-lg-yellow)',
  smBlue:    'var(--shadow-sm-blue)',
  lgPaper:   'var(--shadow-lg-paper)',
} as const

export const font = {
  display: 'var(--font-display)',
  ui:      'var(--font-ui)',
  body:    'var(--font-body)',
  mono:    'var(--font-mono)',
} as const

export const duration = {
  instant: 'var(--dur-instant)',
  quick:   'var(--dur-quick)',
  std:     'var(--dur-std)',
  section: 'var(--dur-section)',
  page:    'var(--dur-page)',
} as const

export const easing = {
  snappy:    'var(--ease-snappy)',
  overshoot: 'var(--ease-overshoot)',
  hardExit:  'var(--ease-hard-exit)',
  settle:    'var(--ease-settle)',
} as const

export const radius = {
  none: '0px',
  sm:   '2px',
  md:   '4px',
  pill: '999px',
} as const

export const border = {
  thin:    '1px',
  default: '2px',
  strong:  '4px',
  impact:  '6px',
} as const

/* Convenience: transition shorthand factory */
export function transition(
  props: string,
  dur: string = 'var(--dur-quick)',
  ease: string = 'var(--ease-snappy)'
) {
  return `${props} ${dur} ${ease}`
}
