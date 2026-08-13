import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'motion/react'
import type { JourneyMapEntry } from '../types/journeyMap'
import JourneyEntryMetadata from './JourneyEntryMetadata'
import JourneyMediaGallery from './JourneyMediaGallery'

type JourneyEntryModalProps = {
  entry: JourneyMapEntry | null
  open: boolean
  activeMediaIndex: number
  reducedMotion: boolean
  onOpenChange: (open: boolean) => void
  onActiveMediaIndexChange: (index: number) => void
  onCloseAutoFocus: (event: Event) => void
}

export default function JourneyEntryModal(props: JourneyEntryModalProps) {
  const duration = props.reducedMotion ? 0.12 : 0.38
  return (
    <Dialog.Root open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal forceMount>
        <AnimatePresence>
          {props.open && props.entry && (
            <div key={props.entry.id} className="journey-v2-map__modal-layer">
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="journey-v2-map__modal-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: props.reducedMotion ? 0.1 : 0.2 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount onCloseAutoFocus={props.onCloseAutoFocus}>
                <motion.section
                  className="journey-v2-map__modal"
                  aria-describedby={`journey-v2-modal-description-${props.entry.id}`}
                  initial={props.reducedMotion
                    ? { opacity: 0, clipPath: 'inset(3% 0 0 0)' }
                    : { opacity: 0, scale: 0.95, clipPath: 'inset(14% 0 0 0)' }}
                  animate={props.reducedMotion
                    ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' }
                    : { opacity: 1, scale: 1, clipPath: 'inset(0% 0 0 0)' }}
                  exit={props.reducedMotion
                    ? { opacity: 0, clipPath: 'inset(0 0 3% 0)' }
                    : { opacity: 0, scale: 0.97, clipPath: 'inset(0 0 12% 0)' }}
                  transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                >
                  <header className="journey-v2-map__modal-header">
                    <div>
                      <p>{props.entry.category} // SIGNAL {props.entry.signalCode}</p>
                      <Dialog.Title>{props.entry.title}</Dialog.Title>
                    </div>
                    <Dialog.Close asChild>
                      <button type="button" className="journey-v2-map__modal-close" aria-label="Close record">CLOSE</button>
                    </Dialog.Close>
                  </header>

                  <div className="journey-v2-map__modal-layout">
                    <motion.div
                      className="journey-v2-map__modal-media"
                      initial={props.reducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: props.reducedMotion ? 0.1 : 0.28, delay: props.reducedMotion ? 0 : 0.12 }}
                    >
                      <JourneyMediaGallery
                        key={props.entry.id}
                        entry={props.entry}
                        activeIndex={props.activeMediaIndex}
                        reducedMotion={props.reducedMotion}
                        onActiveIndexChange={props.onActiveMediaIndexChange}
                      />
                    </motion.div>

                    <motion.div
                      className="journey-v2-map__modal-record"
                      initial={props.reducedMotion ? false : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={props.reducedMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
                      transition={{ duration: props.reducedMotion ? 0.1 : 0.24, delay: props.reducedMotion ? 0 : 0.15 }}
                    >
                      <JourneyEntryMetadata entry={props.entry} />
                      <Dialog.Description asChild>
                        <div id={`journey-v2-modal-description-${props.entry.id}`} className="journey-v2-map__modal-description">
                          {props.entry.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </div>
                      </Dialog.Description>
                      <section className="journey-v2-map__modal-highlights">
                        <h2>RECORD HIGHLIGHTS</h2>
                        <ul>{props.entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                      </section>
                      <div className="journey-v2-map__modal-tags" aria-label="Record tags">
                        {props.entry.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                    </motion.div>
                  </div>
                </motion.section>
              </Dialog.Content>
            </div>
          )}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
