export type JourneySpikeEntryId =
  | 'test-organization'
  | 'test-event'
  | 'test-exploration'

export type JourneySpikeMediaPlate = {
  id: string
  index: string
  kind: 'document' | 'poster' | 'screen' | 'field-note'
  caption: string
  alt: string
  coordinate: string
}

export type JourneySpikeEntry = {
  id: JourneySpikeEntryId
  code: string
  category: string
  title: string
  period: string
  teaser: string
  description: string
  highlights: readonly [string, string, string]
  tags: readonly string[]
  mapPosition: readonly [number, number, number]
  fallbackPosition: readonly [number, number]
  markerPhase: number
  previewPlacement: 'top' | 'bottom'
  media: readonly JourneySpikeMediaPlate[]
}

function makeMedia(code: string, coordinates: readonly string[]): JourneySpikeMediaPlate[] {
  const kinds = ['document', 'poster', 'screen', 'field-note'] as const
  const captions = ['SYSTEM SHEET', 'SIGNAL POSTER', 'ROUTE SCREEN', 'FIELD NOTE'] as const

  return kinds.map((kind, index) => ({
    id: `${code.toLowerCase()}-plate-${index + 1}`,
    index: String(index + 1).padStart(2, '0'),
    kind,
    caption: captions[index],
    alt: `${code} synthetic ${captions[index].toLowerCase()} media plate`,
    coordinate: coordinates[index],
  }))
}

export const journeySpikeEntries: readonly JourneySpikeEntry[] = [
  {
    id: 'test-organization',
    code: 'ORG',
    category: 'SYNTHETIC ORGANIZATION',
    title: 'TEST ORGANIZATION',
    period: 'TEST CYCLE 01',
    teaser: 'A fictional operating unit used to test map records.',
    description: 'A deliberately synthetic record for evaluating map selection, modal composition, and media navigation without biography content.',
    highlights: ['STRUCTURE TESTED', 'SIGNAL ROUTED', 'RECORD ISOLATED'],
    tags: ['SYSTEM', 'GROUP', 'TEST DATA'],
    mapPosition: [-4.8, 0.75, -1.8],
    fallbackPosition: [27, 38],
    markerPhase: 0,
    previewPlacement: 'top',
    media: makeMedia('ORG', ['X-27 / Y-38', 'X-31 / Y-42', 'X-25 / Y-34', 'X-29 / Y-40']),
  },
  {
    id: 'test-event',
    code: 'EVT',
    category: 'SYNTHETIC EVENT',
    title: 'TEST EVENT',
    period: 'TEST CYCLE 02',
    teaser: 'A fictional signal point for preview and modal testing.',
    description: 'A synthetic event entry built only to verify focus, map anchoring, responsive previews, and gallery state changes.',
    highlights: ['ANCHOR VERIFIED', 'PREVIEW SHIFTED', 'MEDIA INDEXED'],
    tags: ['EVENT', 'SIGNAL', 'TEST DATA'],
    mapPosition: [1.1, 1.15, 1.4],
    fallbackPosition: [55, 56],
    markerPhase: 0.82,
    previewPlacement: 'bottom',
    media: makeMedia('EVT', ['X-55 / Y-56', 'X-58 / Y-60', 'X-51 / Y-52', 'X-54 / Y-58']),
  },
  {
    id: 'test-exploration',
    code: 'EXP',
    category: 'SYNTHETIC EXPLORATION',
    title: 'TEST EXPLORATION',
    period: 'TEST CYCLE 03',
    teaser: 'A fictional edge record for viewport and fallback checks.',
    description: 'A synthetic exploration record positioned near the map edge to exercise bounded controls and viewport-safe previews.',
    highlights: ['BOUNDARY HELD', 'FALLBACK MATCHED', 'FOCUS RETURNED'],
    tags: ['EXPLORE', 'EDGE', 'TEST DATA'],
    mapPosition: [5.2, 0.9, -3.8],
    fallbackPosition: [75, 29],
    markerPhase: 1.64,
    previewPlacement: 'top',
    media: makeMedia('EXP', ['X-75 / Y-29', 'X-79 / Y-33', 'X-71 / Y-25', 'X-77 / Y-31']),
  },
] as const

export function getJourneySpikeEntry(id: JourneySpikeEntryId | null) {
  return journeySpikeEntries.find((entry) => entry.id === id) ?? null
}
