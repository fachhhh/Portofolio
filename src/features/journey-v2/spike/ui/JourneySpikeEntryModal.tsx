import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'motion/react'
import type { JourneySpikeEntry } from '../data/journeySpikeEntries'
import JourneySpikeMediaGallery from './JourneySpikeMediaGallery'

type JourneySpikeEntryModalProps = {
  entry: JourneySpikeEntry | null
  open: boolean
  activeMediaIndex: number
  reducedMotion: boolean
  onOpenChange: (open: boolean) => void
  onActiveMediaIndexChange: (index: number) => void
  onExitComplete: () => void
}

export default function JourneySpikeEntryModal({
  entry,
  open,
  activeMediaIndex,
  reducedMotion,
  onOpenChange,
  onActiveMediaIndexChange,
  onExitComplete,
}: JourneySpikeEntryModalProps) {
  const duration = reducedMotion ? 0.12 : 0.42

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal forceMount>
        <AnimatePresence onExitComplete={onExitComplete}>
          {open && entry && (
            <div key={entry.id} className="jv2-dialog-layer">
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="jv2-dialog-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
                />
              </Dialog.Overlay>
              <Dialog.Content
                asChild
                forceMount
                onCloseAutoFocus={(event) => event.preventDefault()}
              >
                <motion.section
                  className="jv2-dialog"
                  aria-describedby={`jv2-dialog-description-${entry.id}`}
                  initial={reducedMotion
                    ? { opacity: 0, clipPath: 'inset(4% 0 0 0)' }
                    : { opacity: 0, scale: 0.94, clipPath: 'inset(16% 0 0 0)' }}
                  animate={reducedMotion
                    ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' }
                    : { opacity: 1, scale: 1, clipPath: 'inset(0% 0 0 0)' }}
                  exit={reducedMotion
                    ? { opacity: 0, clipPath: 'inset(0 0 4% 0)' }
                    : { opacity: 0, scale: 0.96, clipPath: 'inset(0 0 14% 0)' }}
                  transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="jv2-dialog__masthead">
                    <div>
                      <p className="jv2-kicker">{entry.category} / {entry.code}</p>
                      <Dialog.Title>{entry.title}</Dialog.Title>
                    </div>
                    <Dialog.Close asChild>
                      <button type="button" className="jv2-dialog__close" aria-label="Close record" title="Close record">×</button>
                    </Dialog.Close>
                  </div>

                  <div className="jv2-dialog__layout">
                    <JourneySpikeMediaGallery
                      key={entry.id}
                      entry={entry}
                      activeIndex={activeMediaIndex}
                      reducedMotion={reducedMotion}
                      onActiveIndexChange={onActiveMediaIndexChange}
                    />
                    <motion.aside
                      className="jv2-dialog__metadata"
                      initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                      transition={{ duration: reducedMotion ? 0.1 : 0.28, delay: reducedMotion ? 0 : 0.16 }}
                    >
                      <p className="jv2-dialog__period">{entry.period}</p>
                      <Dialog.Description asChild>
                        <p id={`jv2-dialog-description-${entry.id}`}>{entry.description}</p>
                      </Dialog.Description>
                      <div className="jv2-dialog__section">
                        <h2>TEST HIGHLIGHTS</h2>
                        <ul>{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                      </div>
                      <div className="jv2-dialog__section">
                        <h2>METADATA</h2>
                        <dl>
                          <div><dt>RECORD</dt><dd>{entry.code}-0001</dd></div>
                          <div><dt>STATE</dt><dd>SYNTHETIC</dd></div>
                          <div><dt>MEDIA</dt><dd>04 PLATES</dd></div>
                        </dl>
                      </div>
                      <div className="jv2-tags" aria-label="Synthetic tags">
                        {entry.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                    </motion.aside>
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
