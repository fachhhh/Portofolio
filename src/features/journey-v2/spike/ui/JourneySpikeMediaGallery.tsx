import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect } from 'react'
import type { JourneySpikeEntry } from '../data/journeySpikeEntries'
import JourneySpikeMediaPlate from './JourneySpikeMediaPlate'

type JourneySpikeMediaGalleryProps = {
  entry: JourneySpikeEntry
  activeIndex: number
  reducedMotion: boolean
  onActiveIndexChange: (index: number) => void
}

export default function JourneySpikeMediaGallery({ entry, activeIndex, reducedMotion, onActiveIndexChange }: JourneySpikeMediaGalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, duration: reducedMotion ? 10 : 24 })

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
    emblaApi?.scrollTo(activeIndex, reducedMotion)
  }, [activeIndex, emblaApi, reducedMotion])

  return (
    <div className="jv2-gallery" data-active-media={activeIndex}>
      <div className="jv2-gallery__viewport" ref={emblaRef}>
        <div className="jv2-gallery__track">
          {entry.media.map((media) => (
            <div className="jv2-gallery__slide" key={media.id}>
              <JourneySpikeMediaPlate entry={entry} media={media} />
            </div>
          ))}
        </div>
      </div>
      <div className="jv2-gallery__controls">
        <button
          type="button"
          className="jv2-icon-command"
          aria-label="Previous media plate"
          title="Previous media plate"
          disabled={activeIndex === 0}
          onClick={() => emblaApi?.scrollPrev()}
        >
          ←
        </button>
        <span aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / 04</span>
        <button
          type="button"
          className="jv2-icon-command"
          aria-label="Next media plate"
          title="Next media plate"
          disabled={activeIndex === entry.media.length - 1}
          onClick={() => emblaApi?.scrollNext()}
        >
          →
        </button>
      </div>
      <div className="jv2-gallery__thumbs" aria-label="Media plate thumbnails">
        {entry.media.map((media, index) => (
          <button
            type="button"
            key={media.id}
            className={index === activeIndex ? 'is-active' : ''}
            aria-label={`Show ${media.caption}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => emblaApi?.scrollTo(index, reducedMotion)}
          >
            <JourneySpikeMediaPlate entry={entry} media={media} compact />
          </button>
        ))}
      </div>
    </div>
  )
}
