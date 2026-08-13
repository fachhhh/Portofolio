export type ArchiveCategory = 'design' | 'data' | 'code' | 'document' | 'misc'

export type ArchiveRecordStatus =
  | 'available'
  | 'generated-record'
  | 'awaiting-export'
  | 'pending-context'

export type ArchiveMedia = {
  id: string
  kind: 'image' | 'plate'
  label: string
  caption: string
  alt: string
  src?: string
}

export type ArchiveRecord = {
  id: string
  accession: `A-${string}`
  title: string
  period: string
  category: ArchiveCategory
  format: string
  shortDescription: string
  tools?: string[]
  relatedProject?: string
  status: ArchiveRecordStatus
  media: ArchiveMedia[]
}

