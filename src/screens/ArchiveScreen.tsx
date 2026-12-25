import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import BackControl from '../components/BackControl'
import SoundToggle from '../components/SoundToggle'
import ArchiveRecordDetail from '../components/archive/ArchiveRecordDetail'
import ArchiveRecordTile from '../components/archive/ArchiveRecordTile'
import { playSound } from '../lib/sound'
import {
  archiveCategories,
  archiveCategoryCounts,
  archiveRecords,
  recordsForCategory,
  type ArchiveFilter,
} from '../data/archive'
import type { ArchiveRecord } from '../types/archive'
import { useReducedMotion } from '../lib/reducedMotion'
import './ArchiveScreen.css'

export type ArchivePresentationPhase = 'active' | 'revealing' | 'closing'

interface ArchiveScreenProps {
  onBack?: () => void
  interactionLocked?: boolean
  presentationPhase?: ArchivePresentationPhase
}

export default function ArchiveScreen({
  onBack,
  interactionLocked = false,
  presentationPhase = 'active',
}: ArchiveScreenProps) {
  const reducedMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>('all')
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [mediaIndex, setMediaIndex] = useState(0)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const recordRefs = useRef(new Map<string, HTMLButtonElement>())
  const filterRefs = useRef(new Map<ArchiveFilter, HTMLButtonElement>())
  const returnRecordIdRef = useRef<string | null>(null)
  const initiallyLockedRef = useRef(interactionLocked)
  const wasLockedRef = useRef(interactionLocked)

  const filteredRecords = useMemo(() => recordsForCategory(activeFilter), [activeFilter])
  const selectedRecord = archiveRecords.find((record) => record.id === selectedRecordId) ?? null
  const selectedIndex = selectedRecord ? filteredRecords.findIndex((record) => record.id === selectedRecord.id) : -1

  useEffect(() => {
    if (!initiallyLockedRef.current) titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (wasLockedRef.current && !interactionLocked) {
      requestAnimationFrame(() => filterRefs.current.get(activeFilter)?.focus({ preventScroll: true }))
    }
    wasLockedRef.current = interactionLocked
  }, [activeFilter, interactionLocked])

  useEffect(() => {
    if (!onBack) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || interactionLocked || detailOpen || document.querySelector('.archive-detail')) return
      event.preventDefault()
      onBack()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [detailOpen, interactionLocked, onBack])

  const openRecord = useCallback((record: ArchiveRecord, trigger: HTMLButtonElement) => {
    if (interactionLocked) return
    playSound('confirm')
    returnRecordIdRef.current = record.id
    recordRefs.current.set(record.id, trigger)
    setSelectedRecordId(record.id)
    setMediaIndex(0)
    setDetailOpen(true)
  }, [interactionLocked])

  const chooseFilter = useCallback((filter: ArchiveFilter) => {
    if (interactionLocked) return
    playSound('select')
    setActiveFilter(filter)
    const selected = archiveRecords.find((record) => record.id === selectedRecordId)
    if (selected && filter !== 'all' && selected.category !== filter) {
      setSelectedRecordId(null)
      setMediaIndex(0)
    }
  }, [interactionLocked, selectedRecordId])

  const changeRecord = useCallback((direction: -1 | 1) => {
    if (interactionLocked) return
    if (selectedIndex < 0) return
    const next = filteredRecords[selectedIndex + direction]
    if (!next) return
    playSound('select')
    returnRecordIdRef.current = next.id
    setSelectedRecordId(next.id)
    setMediaIndex(0)
  }, [filteredRecords, interactionLocked, selectedIndex])

  const restoreFocus = useCallback(() => {
    const id = returnRecordIdRef.current
    if (!id) return
    requestAnimationFrame(() => recordRefs.current.get(id)?.focus({ preventScroll: true }))
  }, [])

  return (
    <main
      className="archive-screen texture-grain"
      data-reduced-motion={reducedMotion || undefined}
      data-archive-presentation={presentationPhase}
      aria-busy={interactionLocked || undefined}
    >
      <header className="archive-header">
        <div className="archive-header__identity">
          <span>ARCHIVE // RECORD VAULT</span>
          <h1 ref={titleRef} tabIndex={-1}>CURATED<br />FRAGMENTS</h1>
        </div>
        <div className="archive-header__tools">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <SoundToggle compact tone="light" />
            {onBack && <BackControl onBack={onBack} tone="light" />}
          </div>
          <dl aria-label="Archive summary">
            <div><dt>RECORDS</dt><dd>{String(archiveRecords.length).padStart(2, '0')}</dd></div>
            <div><dt>RANGE</dt><dd>A-001—A-{String(archiveRecords.length).padStart(3, '0')}</dd></div>
            <div><dt>MODE</dt><dd>CURATED</dd></div>
          </dl>
        </div>
      </header>

      <section className="archive-catalog" aria-labelledby="archive-catalog-title">
        <div className="archive-filter-rail">
          <div>
            <span>CATALOG FILTER</span>
            <h2 id="archive-catalog-title">CONTACT SHEET</h2>
          </div>
          <div className="archive-filters" role="group" aria-label="Filter archive records">
            {archiveCategories.map((filter) => (
              <button
                key={filter}
                ref={(element) => {
                  if (element) filterRefs.current.set(filter, element)
                  else filterRefs.current.delete(filter)
                }}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => chooseFilter(filter)}
              >
                <span>{filter}</span>
                <b>{String(archiveCategoryCounts[filter]).padStart(2, '0')}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="archive-sort-status" role="status" aria-live="polite">
          <span>{activeFilter.toUpperCase()} RECORDS</span>
          <b>{String(filteredRecords.length).padStart(2, '0')} INDEXED OBJECTS</b>
        </div>

        <div className="archive-grid" key={activeFilter} data-catalog-sort={activeFilter}>
          {filteredRecords.map((record) => (
            <ArchiveRecordTile
              key={record.id}
              record={record}
              onOpen={openRecord}
              buttonRef={(element) => {
                if (element) recordRefs.current.set(record.id, element)
                else recordRefs.current.delete(record.id)
              }}
            />
          ))}
        </div>
      </section>

      <ArchiveRecordDetail
        open={detailOpen}
        record={selectedRecord}
        mediaIndex={mediaIndex}
        recordIndex={selectedIndex}
        recordCount={filteredRecords.length}
        onOpenChange={setDetailOpen}
        onMediaChange={setMediaIndex}
        onRecordChange={changeRecord}
        onRestoreFocus={restoreFocus}
      />
    </main>
  )
}
