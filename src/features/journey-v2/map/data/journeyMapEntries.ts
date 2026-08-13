import hadyanPortrait from '../../../../assets/hadyan-portrait.png'
import { journeyNextRoute, journeyStations } from '../../../../data/journey'
import type { JourneyStation } from '../../../../types/journey'
import type {
  JourneyMapCategory,
  JourneyMapEntry,
  JourneyMapMedia,
  JourneyMapPosition,
} from '../types/journeyMap'

type EntryPresentation = {
  signalCode: string
  shortTitle: string
  category: JourneyMapCategory
  districtId: string
  mapPosition: JourneyMapPosition
}

const presentationByStationId: Record<string, EntryPresentation> = {
  'early-signal': {
    signalCode: '01',
    shortTitle: 'EARLY SIGNAL',
    category: 'milestone',
    districtId: 'campus-quarter',
    mapPosition: { x: -6.1, z: -3.5, elevation: 0.75 },
  },
  'entering-computer-science': {
    signalCode: '02',
    shortTitle: 'COMPUTER SCIENCE',
    category: 'milestone',
    districtId: 'campus-quarter',
    mapPosition: { x: -3.5, z: -2.2, elevation: 0.75 },
  },
  'first-campus-media-experience': {
    signalCode: '03',
    shortTitle: 'CAMPUS MEDIA',
    category: 'organization',
    districtId: 'creative-block',
    mapPosition: { x: -5.3, z: 3.6, elevation: 0.9 },
  },
  'first-visual-responsibility': {
    signalCode: '04',
    shortTitle: 'VISUAL STAFF',
    category: 'organization',
    districtId: 'creative-block',
    mapPosition: { x: -2.2, z: 4.5, elevation: 0.9 },
  },
  'building-event-worlds': {
    signalCode: '05',
    shortTitle: 'COMPFEST',
    category: 'event',
    districtId: 'creative-block',
    mapPosition: { x: -0.4, z: 2.8, elevation: 0.9 },
  },
  'media-operations': {
    signalCode: '06',
    shortTitle: 'MEDIA OPS',
    category: 'organization',
    districtId: 'data-lab',
    mapPosition: { x: 1.2, z: -3.3, elevation: 0.82 },
  },
  'leading-visual-direction': {
    signalCode: '07',
    shortTitle: 'VISUAL LEAD',
    category: 'organization',
    districtId: 'systems-yard',
    mapPosition: { x: 5.3, z: 2.9, elevation: 1.02 },
  },
  'data-systems-interfaces': {
    signalCode: '08',
    shortTitle: 'DATA + SYSTEMS',
    category: 'exploration',
    districtId: 'data-lab',
    mapPosition: { x: 2.8, z: 2.0, elevation: 0.82 },
  },
}

function makeRecordMedia(station: JourneyStation): JourneyMapMedia[] {
  const context = station.role ?? station.subtitle
  const summary = station.summary[0]
  const media: JourneyMapMedia[] = [
    {
      id: `${station.id}-media-1`,
      type: 'document',
      alt: `${station.title} identity record plate`,
      caption: `IDENTITY // ${station.title} // ${station.subtitle}`,
    },
    {
      id: `${station.id}-media-2`,
      type: 'poster',
      alt: `${station.title} period record plate`,
      caption: `PERIOD // ${station.period}`,
    },
    {
      id: `${station.id}-media-3`,
      type: 'screenshot',
      alt: `${station.title} context record plate`,
      caption: `CONTEXT // ${context}`,
    },
    {
      id: `${station.id}-media-4`,
      type: 'document',
      alt: `${station.title} summary record plate`,
      caption: `RECORD // ${summary}`,
    },
  ]

  if (station.id === 'data-systems-interfaces') {
    media[0] = {
      ...media[0],
      type: 'photo',
      src: hadyanPortrait,
      alt: 'Hadyan Fachri portrait',
      caption: 'IDENTITY // HADYAN FACHRI // CURRENT EXPLORATION',
    }
  }

  return media
}

function makeEntry(station: JourneyStation): JourneyMapEntry {
  const presentation = presentationByStationId[station.id]
  if (!presentation) throw new Error(`Missing Journey V2 presentation for ${station.id}`)

  const safeHighlights = station.isPublicReady
    ? [...station.happened, ...station.outputs]
    : station.happened

  return {
    id: station.id,
    signalCode: presentation.signalCode,
    title: station.title,
    shortTitle: presentation.shortTitle,
    category: presentation.category,
    status: station.status === 'current' ? 'current' : 'completed',
    period: station.period,
    role: station.role,
    organization: station.subtitle,
    teaser: station.summary[0],
    description: station.summary,
    highlights: safeHighlights.length > 0
      ? safeHighlights.slice(0, 5)
      : [`CONFIRMED PERIOD // ${station.period}`],
    tags: [...new Set([
      station.category,
      presentation.category,
      station.status === 'current' ? 'current' : 'archive record',
    ])],
    districtId: presentation.districtId,
    mapPosition: presentation.mapPosition,
    media: makeRecordMedia(station),
    relatedQuestIds: station.relatedProjectIds,
    contentStatus: station.contentStatus === 'complete' ? 'final' : 'draft',
  }
}

const nextRouteEntry: JourneyMapEntry = {
  id: journeyNextRoute.id,
  signalCode: '09',
  title: journeyNextRoute.title,
  shortTitle: 'NEXT ROUTE',
  category: 'exploration',
  status: 'locked',
  period: 'NOT SCHEDULED',
  role: journeyNextRoute.subtitle,
  teaser: journeyNextRoute.summary[0],
  description: journeyNextRoute.summary,
  highlights: [journeyNextRoute.subtitle],
  tags: ['OPEN FUTURE', 'NO SPECULATION'],
  districtId: 'unmapped-edge',
  mapPosition: { x: 7.1, z: -4.2, elevation: 0.66 },
  media: [],
  contentStatus: 'final',
}

export const journeyMapEntries = [
  ...journeyStations.map(makeEntry),
  nextRouteEntry,
] as const satisfies readonly JourneyMapEntry[]

export type JourneyMapEntryId = (typeof journeyMapEntries)[number]['id']

export function getJourneyMapEntry(id: string | null) {
  return id ? journeyMapEntries.find((entry) => entry.id === id) ?? null : null
}
