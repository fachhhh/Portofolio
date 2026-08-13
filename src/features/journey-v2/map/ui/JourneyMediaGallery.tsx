import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { JourneyMapEntry } from '../types/journeyMap'
import JourneyMediaPlate from './JourneyMediaPlate'

type JourneyMediaGalleryProps = {
  entry: JourneyMapEntry
  activeIndex: number
  reducedMotion: boolean
  onActiveIndexChange: (index: number) => void
}

export default function JourneyMediaGallery({ entry, activeIndex, reducedMotion, onActiveIndexChange }: JourneyMediaGalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start', duration: reducedMotion ? 10 : 24 })
  const previousIndexRef = useRef(activeIndex)
  const cutTimerRef = useRef<number | null>(null)
  const [cutDirection, setCutDirection] = useState<'next' | 'previous' | null>(null)

  const syncSelection = useCallback(() => {
    if (emblaApi) onActiveIndexChange(emblaApi.selectedScrollSnap())
  }, [emblaApi, onActiveIndexChange])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', syncSelection)
    emblaApi.on('reInit', syncSelection)
    syncSelection()
    return () => {
      emblaApi.off('select', syncSelection)
      emblaApi.off('reInit', syncSelection)
    }
  }, [emblaApi, syncSelection])

  useEffect(() => {
    emblaApi?.reInit({ loop: false, align: 'start', duration: reducedMotion ? 10 : 24 })
  }, [emblaApi, entry.id, reducedMotion])

  useEffect(() => {
    const previous = previousIndexRef.current
    if (previous !== activeIndex) {
      setCutDirection(activeIndex > previous ? 'next' : 'previous')
      if (cutTimerRef.current !== null) window.clearTimeout(cutTimerRef.current)
      cutTimerRef.current = window.setTimeout(() => {
        cutTimerRef.current = null
        setCutDirection(null)
      }, reducedMotion ? 60 : 170)
    }
    previousIndexRef.current = activeIndex
  }, [activeIndex, reducedMotion])

  useEffect(() => () => {
    if (cutTimerRef.current !== null) window.clearTimeout(cutTimerRef.current)
  }, [])

  useEffect(() => {
    emblaApi?.scrollTo(activeIndex, reducedMotion)
  }, [activeIndex, emblaApi, reducedMotion])

  return (
    <div className="journey-v2-map__gallery" data-active-media={activeIndex} data-media-cut={cutDirection ?? undefined}>
      <div className="journey-v2-map__gallery-viewport" ref={emblaRef}>
        <div className="journey-v2-map__gallery-track">
          {entry.media.map((media) => (
            <div className="journey-v2-map__gallery-slide" key={media.id}>
              <JourneyMediaPlate entry={entry} media={media} />
            </div>
          ))}
        </div>
      </div>
      <div className="journey-v2-map__gallery-controls">
        <button type="button" aria-label="Previous media plate" disabled={activeIndex === 0} onClick={() => emblaApi?.scrollPrev()}>PREVIOUS</button>
        <span aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / 04</span>
        <button type="button" aria-label="Next media plate" disabled={activeIndex === entry.media.length - 1} onClick={() => emblaApi?.scrollNext()}>NEXT</button>
      </div>
      <div className="journey-v2-map__gallery-thumbs" aria-label="Media plate thumbnails">
        {entry.media.map((media, index) => (
          <button
            key={media.id}
            type="button"
            aria-label={`Show ${media.caption}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => emblaApi?.scrollTo(index, reducedMotion)}
          >
            <JourneyMediaPlate entry={entry} media={media} compact />
          </button>
        ))}
      </div>
    </div>
  )
}
