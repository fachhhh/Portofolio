import { useEffect, useRef } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import type { ArchiveRecord } from '../../types/archive'
import ArchiveMediaPlate from './ArchiveMediaPlate'

interface ArchiveRecordDetailProps {
  open: boolean
  record: ArchiveRecord | null
  mediaIndex: number
  recordIndex: number
  recordCount: number
  onOpenChange: (open: boolean) => void
  onMediaChange: (index: number) => void
  onRecordChange: (direction: -1 | 1) => void
  onRestoreFocus: () => void
}

export default function ArchiveRecordDetail({
  open,
  record,
  mediaIndex,
  recordIndex,
  recordCount,
  onOpenChange,
  onMediaChange,
  onRecordChange,
  onRestoreFocus,
}: ArchiveRecordDetailProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: 'auto' })
  }, [mediaIndex, record?.id])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [open])

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="archive-detail__overlay" />
        {record && (
          <Dialog.Content
            ref={contentRef}
            className="archive-detail"
            aria-describedby="archive-record-description"
            onOpenAutoFocus={(event) => {
              event.preventDefault()
              closeRef.current?.focus({ preventScroll: true })
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              onRestoreFocus()
            }}
          >
            <header className="archive-detail__header">
              <div>
                <span>RECORD INSPECTION / {record.accession}</span>
                <Dialog.Title>{record.title}</Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <button ref={closeRef} type="button" className="archive-detail__close" aria-label="Close archive record">CLOSE <kbd>ESC</kbd></button>
              </Dialog.Close>
            </header>

            <div className="archive-detail__layout">
              <section className="archive-detail__media" aria-label="Record media">
                <ArchiveMediaPlate media={record.media[mediaIndex]} record={record} />
                {record.media.length > 1 && (
                  <div className="archive-detail__media-nav">
                    <button type="button" onClick={() => onMediaChange(Math.max(0, mediaIndex - 1))} disabled={mediaIndex === 0}>PREVIOUS MEDIA</button>
                    <span>{String(mediaIndex + 1).padStart(2, '0')} / {String(record.media.length).padStart(2, '0')}</span>
                    <button type="button" onClick={() => onMediaChange(Math.min(record.media.length - 1, mediaIndex + 1))} disabled={mediaIndex === record.media.length - 1}>NEXT MEDIA</button>
                  </div>
                )}
              </section>

              <aside className="archive-detail__metadata">
                <dl>
                  <div><dt>ACCESSION</dt><dd>{record.accession}</dd></div>
                  <div><dt>CATEGORY</dt><dd>{record.category}</dd></div>
                  <div><dt>PERIOD</dt><dd>{record.period}</dd></div>
                  <div><dt>FORMAT</dt><dd>{record.format}</dd></div>
                  <div><dt>ARCHIVE STATUS</dt><dd>{record.status.replace('-', ' ')}</dd></div>
                  {record.tools && record.tools.length > 0 && <div><dt>TOOLS</dt><dd>{record.tools.join(' / ')}</dd></div>}
                  {record.relatedProject && <div><dt>RELATED QUEST</dt><dd>{record.relatedProject}</dd></div>}
                </dl>
                <p id="archive-record-description">{record.shortDescription}</p>
              </aside>
            </div>

            <footer className="archive-detail__footer">
              <button type="button" onClick={() => onRecordChange(-1)} disabled={recordIndex === 0}>PREVIOUS RECORD</button>
              <span>RECORD {String(recordIndex + 1).padStart(2, '0')} / {String(recordCount).padStart(2, '0')}</span>
              <button type="button" onClick={() => onRecordChange(1)} disabled={recordIndex === recordCount - 1}>NEXT RECORD</button>
            </footer>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  )
}

