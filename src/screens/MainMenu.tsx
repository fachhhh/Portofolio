import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { color, font, transition } from '../lib/tokens'
import { useReducedMotion } from '../lib/reducedMotion'
import MenuItem from '../components/MenuItem'
import BackControl from '../components/BackControl'
import MetadataTag from '../components/MetadataTag'
import PortraitVisual from '../components/PortraitVisual'
import SoundToggle from '../components/SoundToggle'
import { playSound } from '../lib/sound'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { archiveRecords } from '../data/archive'
import { journeyStations } from '../data/journey'
import type { QuestPackageTransitionPhase } from '../components/QuestPackageTransition'
import type { SkillMatrixTransitionPhase } from '../components/SkillMatrixTransition'
import type { ArchiveCatalogTransitionPhase } from '../components/ArchiveCatalogTransition'
import type { SavePointEnvelopePhase } from '../components/SavePointEnvelopeTransition'

const MENU_ITEMS = [
  { id: 'status', index: '01', world: 'STATUS', subtitle: 'About Me', routable: true },
  { id: 'quests', index: '02', world: 'QUESTS', subtitle: 'Selected Projects', routable: true },
  { id: 'journey', index: '03', world: 'JOURNEY', subtitle: 'Experience', routable: true },
  { id: 'skill-map', index: '04', world: 'SKILL MAP', subtitle: 'Tools & Capabilities', routable: true },
  { id: 'archive', index: '05', world: 'ARCHIVE', subtitle: 'Experiments & Notes', routable: true },
  { id: 'save-point', index: '06', world: 'SAVE POINT', subtitle: 'Contact', routable: true },
] as const

export type MenuId = typeof MENU_ITEMS[number]['id']
export type MenuPreviewMode = 'visual' | 'detail'

const MENU_DESCRIPTIONS: Record<MenuId, string> = {
  status: "Who I am, my core roles across data, systems, and interfaces, languages, and current availability.",
  quests: `${String(projects.length).padStart(2, '0')} real shipped projects, benchmarks, and engineering case studies—from WorthFlow & Rangkul to Computer Vision and AWS SaaS.`,
  journey: `An interactive 3D city mapping ${String(journeyStations.length).padStart(2, '0')} chronological stations across campus, creative leadership, and software engineering.`,
  'skill-map': `A tactical ${skills.length}-node ability matrix spanning Data/CV, Full-Stack Software, and Creative Design Systems with real project links.`,
  archive: `${archiveRecords.length} curated visual artifacts, organizational designs (BETIS, COMPFEST, Boolean 37), and technical experiments.`,
  'save-point': 'Direct contact terminal, downloadable CV, GitHub, and LinkedIn to start a conversation.',
}

const MENU_TELEMETRY: Record<Exclude<MenuId, 'status'>, { code: string; badge: string; accent: string }> = {
  quests: { code: '02 // CATALOG', badge: `${String(projects.length).padStart(2, '0')} QUESTS LOADED`, accent: color.yellow400 },
  journey: { code: '03 // 3D CITY', badge: `${String(journeyStations.length).padStart(2, '0')} STATIONS MAPPED`, accent: color.green400 },
  'skill-map': { code: '04 // MATRIX', badge: `${skills.length} VERIFIED NODES`, accent: color.blue500 },
  archive: { code: '05 // VAULT', badge: `${archiveRecords.length} CURATED PLATES`, accent: color.red500 },
  'save-point': { code: '06 // TERMINAL', badge: 'DIRECT LINE + CV', accent: color.yellow400 },
}

interface MainMenuProps {
  onBack: () => void
  onConfirm?: (id: string) => void
  isEntering?: boolean
  isLeaving?: boolean
  portraitSrc?: string
  initialMenuId?: MenuId
  initialPreviewMode?: MenuPreviewMode
  questTransitionPhase?: QuestPackageTransitionPhase
  skillTransitionPhase?: SkillMatrixTransitionPhase
  archiveTransitionPhase?: ArchiveCatalogTransitionPhase
  savePointTransitionPhase?: SavePointEnvelopePhase
  savePointTransitionEnabled?: boolean
  savePointTransitionReady?: boolean
  journeyV2DevelopmentMode?: boolean
  journeyV2ProductionMode?: boolean
  journeyV2DevelopmentReady?: boolean
  onJourneyV2Confirm?: () => void
}

interface VisualPreviewProps {
  id: MenuId
  portraitSrc?: string
  animatePortrait?: boolean
}

function PlaceholderVisual({ id }: { id: Exclude<MenuId, 'status'> }) {
  const meta = MENU_TELEMETRY[id]
  const frame = {
    position: 'relative' as const,
    width: '100%',
    height: '100%',
    border: `4px solid ${color.paper50}`,
    boxShadow: `10px 10px 0 ${color.red500}`,
    overflow: 'hidden' as const,
    background: color.ink900,
    animation: 'persona-card-flip 220ms var(--ease-overshoot) both',
  }
  const paper = { position: 'absolute' as const, border: `3px solid ${color.ink950}`, background: color.paper100 }

  return (
    <div key={id} style={frame} aria-hidden="true">
      {/* Top Persona dossier strip */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: color.ink950, borderBottom: `2px solid ${color.paper50}`, fontFamily: font.mono, fontSize: '0.5625rem', letterSpacing: '0.1em', color: color.paper300 }}>
        <span>{meta.code}</span>
        <span style={{ color: meta.accent, fontWeight: 700 }}>★ LIVE</span>
      </div>
      {id === 'quests' && (
        <>
          <div style={{ ...paper, inset: '18% 36% 42% 10%', transform: 'rotate(-3deg)', background: color.yellow400 }} />
          <div style={{ ...paper, inset: '36% 8% 20% 40%', transform: 'rotate(2deg)', background: color.paper50 }} />
          <div style={{ ...paper, inset: '62% 46% 12% 14%', transform: 'rotate(1deg)', background: color.red500 }} />
        </>
      )}
      {id === 'journey' && (
        <>
          <div style={{ position: 'absolute', left: '28%', top: '16%', bottom: '18%', width: '4px', background: color.yellow400 }} />
          {[24, 42, 60, 76].map((top, index) => (
            <div key={top} style={{ position: 'absolute', top: `${top}%`, left: 'calc(28% - 8px)', right: '12%', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ width: '20px', height: '20px', background: index === 0 ? color.red500 : color.ink950, border: `3px solid ${color.yellow400}`, flexShrink: 0 }} />
              <span style={{ height: '10px', flex: 1, background: index % 2 ? color.paper300 : color.paper50 }} />
            </div>
          ))}
        </>
      )}
      {id === 'skill-map' && (
        <>
          <div style={{ position: 'absolute', left: '50%', top: '50%', width: '4px', height: '52%', background: color.paper300, transform: 'translate(-50%, -50%) rotate(45deg)' }} />
          <div style={{ position: 'absolute', left: '50%', top: '50%', width: '4px', height: '52%', background: color.paper300, transform: 'translate(-50%, -50%) rotate(-45deg)' }} />
          {[[50, 50], [26, 28], [74, 28], [26, 72], [74, 72]].map(([left, top], index) => (
            <span key={`${left}-${top}`} style={{ position: 'absolute', left: `${left}%`, top: `${top}%`, width: index === 0 ? '64px' : '42px', height: index === 0 ? '64px' : '42px', background: index === 0 ? color.yellow400 : color.ink950, border: `4px solid ${index === 0 ? color.ink950 : color.blue300}`, clipPath: 'polygon(25% 7%, 75% 7%, 100% 50%, 75% 93%, 25% 93%, 0 50%)', transform: 'translate(-50%, -50%)' }} />
          ))}
        </>
      )}
      {id === 'archive' && (
        <>
          <div style={{ ...paper, inset: '18% 23% 38% 13%', transform: 'rotate(-4deg)' }} />
          <div style={{ ...paper, inset: '36% 10% 18% 36%', transform: 'rotate(3deg)', background: color.yellow400 }} />
          <div style={{ position: 'absolute', left: '22%', top: '29%', width: '42%', height: '5px', background: color.ink950, transform: 'rotate(-4deg)' }} />
          <div style={{ position: 'absolute', left: '20%', top: '37%', width: '30%', height: '5px', background: color.red500, transform: 'rotate(-4deg)' }} />
        </>
      )}
      {id === 'save-point' && (
        <>
          <div style={{ ...paper, inset: '26% 12% 24% 12%', background: color.yellow400 }} />
          <div style={{ position: 'absolute', left: '12%', right: '12%', top: '26%', height: '36%', clipPath: 'polygon(0 0, 50% 78%, 100% 0, 100% 14%, 50% 92%, 0 14%)', background: color.ink950 }} />
          <div style={{ position: 'absolute', left: '28%', right: '28%', bottom: '16%', height: '6px', background: color.red500 }} />
        </>
      )}
      {/* Bottom Persona slanted status stamp */}
      <div style={{ position: 'absolute', bottom: '14px', left: '14px', right: '14px', zIndex: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 12px', background: color.ink950, border: `2px solid ${meta.accent}`, boxShadow: `4px 4px 0 ${meta.accent}`, transform: 'skewX(-6deg)' }}>
        <span style={{ fontFamily: font.mono, fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.08em', color: color.paper50, transform: 'skewX(6deg)' }}>{meta.badge}</span>
        <span style={{ fontFamily: font.mono, fontSize: '0.5625rem', color: meta.accent, transform: 'skewX(6deg)' }}>SELECT ▶</span>
      </div>
    </div>
  )
}

function VisualPreview({ id, portraitSrc, animatePortrait = false }: VisualPreviewProps) {
  return (
    <div className="mm-visual-frame">
      {id === 'status' ? (
        <PortraitVisual
          src={portraitSrc}
          isActive
          animStyle={animatePortrait ? 'mm-portrait-enter 240ms var(--ease-overshoot) 600ms backwards' : undefined}
        />
      ) : (
        <PlaceholderVisual id={id} />
      )}
    </div>
  )
}

export default function MainMenu({
  onBack,
  onConfirm,
  isEntering = false,
  isLeaving = false,
  portraitSrc,
  initialMenuId = 'status',
  initialPreviewMode = 'visual',
  questTransitionPhase = 'idle',
  skillTransitionPhase = 'idle',
  archiveTransitionPhase = 'idle',
  savePointTransitionPhase = 'idle',
  savePointTransitionEnabled = false,
  savePointTransitionReady = true,
  journeyV2DevelopmentMode = false,
  journeyV2ProductionMode = false,
  journeyV2DevelopmentReady = true,
  onJourneyV2Confirm,
}: MainMenuProps) {
  const reducedMotion = useReducedMotion()
  const [activeMenuId, setActiveMenuId] = useState<MenuId>(initialMenuId)
  const [previewMode, setPreviewMode] = useState<MenuPreviewMode>(initialPreviewMode)
  const [destinationNotice, setDestinationNotice] = useState(false)
  const itemWrapperRefs = useRef<(HTMLDivElement | null)[]>([])

  const selectedIndex = MENU_ITEMS.findIndex(item => item.id === activeMenuId)
  const selectedItem = MENU_ITEMS[selectedIndex]
  const isDetailPreview = previewMode === 'detail'

  const focusItem = useCallback((index: number) => {
    const button = itemWrapperRefs.current[index]?.querySelector('button') as HTMLButtonElement | null
    button?.focus()
  }, [])

  useEffect(() => {
    if (!isEntering) return
    const delay = reducedMotion ? 80 : 860
    const timer = setTimeout(() => focusItem(0), delay)
    return () => clearTimeout(timer)
  }, [isEntering, reducedMotion, focusItem])

  const selectVisual = useCallback((id: MenuId, forceVisual = false) => {
    if (id !== activeMenuId || forceVisual) {
      setActiveMenuId(id)
      setPreviewMode('visual')
      setDestinationNotice(false)
    }
  }, [activeMenuId])

  const confirmDestination = useCallback(() => {
    if (selectedItem.id === 'save-point' && savePointTransitionEnabled && !savePointTransitionReady) return
    if (selectedItem.id === 'journey' && (journeyV2DevelopmentMode || journeyV2ProductionMode) && onJourneyV2Confirm) {
      onJourneyV2Confirm()
      return
    }
    if (selectedItem.routable) {
      onConfirm?.(selectedItem.id)
      return
    }
    setDestinationNotice(true)
  }, [journeyV2DevelopmentMode, journeyV2ProductionMode, onConfirm, onJourneyV2Confirm, savePointTransitionEnabled, savePointTransitionReady, selectedItem])

  const activateItem = useCallback((id: MenuId) => {
    if (id !== activeMenuId) {
      selectVisual(id)
      return
    }
    if (previewMode === 'visual') {
      setPreviewMode('detail')
      setDestinationNotice(false)
      return
    }
    confirmDestination()
  }, [activeMenuId, previewMode, selectVisual, confirmDestination])

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      if (previewMode === 'detail') {
        setPreviewMode('visual')
        setDestinationNotice(false)
        focusItem(selectedIndex)
      } else {
        onBack()
      }
      return
    }

    const target = event.target as Node
    const isMenuItem = itemWrapperRefs.current.some(wrapper => wrapper?.contains(target))
    if (!isMenuItem) return

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault()
        const next = (selectedIndex + 1) % MENU_ITEMS.length
        playSound('hover')
        selectVisual(MENU_ITEMS[next].id, true)
        focusItem(next)
        break
      }
      case 'ArrowUp': {
        event.preventDefault()
        const previous = (selectedIndex - 1 + MENU_ITEMS.length) % MENU_ITEMS.length
        playSound('hover')
        selectVisual(MENU_ITEMS[previous].id, true)
        focusItem(previous)
        break
      }
      case 'Home':
        event.preventDefault()
        playSound('hover')
        selectVisual('status', true)
        focusItem(0)
        break
      case 'End': {
        event.preventDefault()
        const last = MENU_ITEMS.length - 1
        playSound('hover')
        selectVisual(MENU_ITEMS[last].id, true)
        focusItem(last)
        break
      }
      case 'Enter':
      case ' ':
        event.preventDefault()
        activateItem(activeMenuId)
        break
    }
  }, [activeMenuId, activateItem, focusItem, onBack, previewMode, selectVisual, selectedIndex])

  const getItemAnimation = (index: number): string | undefined => {
    if (!isEntering || reducedMotion) return undefined
    if (index === 0) return 'mm-status-slam 220ms var(--ease-overshoot) 590ms backwards'
    const delays = [0, 630, 655, 680, 705, 730]
    return `mm-item-enter 180ms var(--ease-snappy) ${delays[index]}ms backwards`
  }

  const destinationIsLoading = (selectedItem.id === 'journey'
    && (journeyV2DevelopmentMode || journeyV2ProductionMode)
    && !journeyV2DevelopmentReady)
    || (selectedItem.id === 'save-point' && savePointTransitionEnabled && !savePointTransitionReady)

  const openButton = (mobile = false) => (
    <>
      <button
        type="button"
        className="persona-open-cta"
        data-open-destination="true"
        onMouseEnter={() => playSound('hover')}
        onClick={confirmDestination}
        disabled={destinationIsLoading}
        style={{
          fontFamily: font.ui,
          fontSize: mobile ? '0.8125rem' : '0.9375rem',
          fontWeight: 700,
          letterSpacing: mobile ? '0.08em' : '0.06em',
          textTransform: 'uppercase',
          padding: mobile ? '10px 20px' : '14px 28px',
          background: color.ink950,
          color: color.yellow400,
          border: `${mobile ? 3 : 4}px solid ${color.yellow400}`,
          boxShadow: `${mobile ? 4 : 6}px ${mobile ? 4 : 6}px 0 ${color.red500}`,
          cursor: destinationIsLoading ? 'wait' : 'pointer',
          minHeight: '44px',
          minWidth: '44px',
          borderRadius: 0,
          width: mobile ? undefined : '100%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          transition: transition('box-shadow, transform, background-color, color', '100ms', 'var(--ease-snappy)'),
        }}
      >
        <span>OPEN {selectedItem.world}{selectedItem.id === 'journey' && journeyV2DevelopmentMode ? ' V2' : ''}</span>
        <span aria-hidden="true">▶</span>
      </button>
      {destinationNotice && (
        <div className="mm-destination-notice" role="status" aria-live="polite">
          DESTINATION NOT YET BUILT
        </div>
      )}
    </>
  )

  const detailContent = (mobile = false) => (
    <div
      className={mobile ? 'mm-mobile-detail-panel' : 'mm-detail-panel'}
      role="region"
      aria-live="polite"
      aria-label={`${selectedItem.world} detail preview`}
    >
      <div className="mm-detail-meta">{selectedItem.index} / {selectedItem.subtitle}</div>
      <h2 className="mm-detail-title">{selectedItem.world}</h2>
      <p className="mm-detail-description">{MENU_DESCRIPTIONS[selectedItem.id]}</p>
      {openButton(mobile)}
    </div>
  )

  return (
    <div
      onKeyDown={handleKeyDown}
      className="texture-grain"
      data-quests-transition-phase={questTransitionPhase}
      data-skill-transition-phase={skillTransitionPhase}
      data-archive-transition-phase={archiveTransitionPhase}
      data-save-point-transition-phase={savePointTransitionPhase}
      style={{
        position: 'fixed',
        inset: 0,
        background: color.ink950,
        overflow: 'hidden auto',
        opacity: isLeaving ? 0 : 1,
        transition: isLeaving ? 'opacity 180ms ease' : undefined,
      }}
    >
      <div className="mm-layout" style={{ position: 'relative', zIndex: 3, minHeight: '100vh' }}>
        <div style={{ display: 'contents' }}>
          <div className="mm-left" style={{ display: 'flex', flexDirection: 'column', padding: '32px 32px 40px 64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '36px', flexWrap: 'wrap', gap: '12px' }}>
              <BackControl label="BACK" onBack={onBack} showEscHint />
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <SoundToggle compact />
                <span style={{ fontFamily: font.mono, fontSize: '0.625rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: color.paper300, opacity: 0.7 }}>
                  COMMAND MENU
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '8px' }}>
              <span style={{ fontFamily: font.mono, fontSize: '0.625rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: color.paper300, opacity: 0.78 }}>
                SELECT DESTINATION
              </span>
            </div>

            <nav aria-label="Main navigation" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <ul role="list" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {MENU_ITEMS.map((item, index) => {
                  const isSelected = item.id === activeMenuId
                  return (
                    <li key={item.id} style={{ animation: getItemAnimation(index) }}>
                      <div
                        ref={element => { itemWrapperRefs.current[index] = element }}
                        data-focus-target={`menu-${item.id}-item`}
                      >
                        <MenuItem
                          label={item.world}
                          subtitle={item.subtitle}
                          index={item.index}
                          forceState={isSelected ? 'selected' : undefined}
                          ariaCurrent={isSelected ? 'page' : undefined}
                          onMouseEnter={() => selectVisual(item.id)}
                          onFocus={() => selectVisual(item.id)}
                          onClick={() => activateItem(item.id)}
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {previewMode === 'visual' && (
              <div className="mm-mobile-visual">
                <VisualPreview id={activeMenuId} portraitSrc={portraitSrc} />
              </div>
            )}

            {isDetailPreview && (
              <div
                className="mm-mobile-detail"
                data-quests-transition-anchor={activeMenuId === 'quests' ? 'menu' : undefined}
                data-journey-ticket-anchor={activeMenuId === 'journey' ? 'menu' : undefined}
                data-journey-v2-transition-anchor={activeMenuId === 'journey' ? 'menu' : undefined}
                data-skill-map-transition-anchor={activeMenuId === 'skill-map' ? 'menu' : undefined}
                data-archive-transition-anchor={activeMenuId === 'archive' ? 'menu' : undefined}
                data-save-point-transition-anchor={activeMenuId === 'save-point' ? 'menu' : undefined}
              >
                {detailContent(true)}
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '28px', paddingTop: '16px', borderTop: `1px solid ${color.ink800}`, flexWrap: 'wrap' }}>
              <MetadataTag label="v1.2" accent="yellow" />
              <span style={{ fontFamily: font.mono, fontSize: '0.5625rem', letterSpacing: '0.06em', color: color.paper300, opacity: 0.7, textTransform: 'uppercase' }}>
                HADYAN FACHRI / CLICK TWICE OR PRESS ENTER TO DEPLOY
              </span>
            </div>
          </div>

          <div className="mm-right" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 64px 48px 32px', position: 'relative', overflow: 'hidden' }}>
            {/* Persona diagonal crimson stage slash */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-12%',
                right: '-18%',
                width: '74%',
                height: '126%',
                background: color.red500,
                opacity: 0.14,
                transform: 'skewX(-12deg)',
                borderLeft: `4px solid ${color.red500}`,
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
            {!isDetailPreview && (
              <div aria-hidden="true" style={{ position: 'absolute', top: '32px', right: '64px', fontFamily: font.display, fontSize: 'clamp(5rem, 9vw, 7rem)', fontWeight: 900, letterSpacing: '0', lineHeight: 0.82, color: 'transparent', WebkitTextStroke: `1px ${color.ink800}`, textTransform: 'uppercase', userSelect: 'none', pointerEvents: 'none', zIndex: 0 }}>
                {selectedItem.world}
              </div>
            )}

            {isDetailPreview ? (
              <div
                data-quests-transition-anchor={activeMenuId === 'quests' ? 'menu' : undefined}
                data-journey-ticket-anchor={activeMenuId === 'journey' ? 'menu' : undefined}
                data-journey-v2-transition-anchor={activeMenuId === 'journey' ? 'menu' : undefined}
                data-skill-map-transition-anchor={activeMenuId === 'skill-map' ? 'menu' : undefined}
                data-archive-transition-anchor={activeMenuId === 'archive' ? 'menu' : undefined}
                data-save-point-transition-anchor={activeMenuId === 'save-point' ? 'menu' : undefined}
                style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '360px', animation: reducedMotion ? undefined : 'mm-detail-enter 260ms var(--ease-overshoot) 0ms both' }}
              >
                {activeMenuId === 'status' && (
                  <div aria-hidden="true" style={{ position: 'absolute', inset: '-48px -32px', opacity: 0.2, pointerEvents: 'none', zIndex: 0, transform: 'scale(0.92)', transformOrigin: 'center center' }}>
                    <PortraitVisual src={portraitSrc} alt="" isActive={false} />
                  </div>
                )}
                {detailContent()}
              </div>
            ) : (
              <VisualPreview
                id={activeMenuId}
                portraitSrc={portraitSrc}
                animatePortrait={isEntering && !reducedMotion}
              />
            )}
          </div>
        </div>
      </div>

      <style>{`
        .mm-visual-frame {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 360px;
          aspect-ratio: 3 / 4;
          margin-left: -20px;
          margin-top: 20px;
        }
        .mm-detail-panel,
        .mm-mobile-detail-panel {
          position: relative;
          z-index: 1;
          padding: 24px;
          background: ${color.ink900};
          border: 4px solid ${color.paper50};
          box-shadow: 8px 8px 0 ${color.ink950};
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%);
        }
        .mm-detail-meta {
          font-family: ${font.mono};
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${color.yellow400};
          margin-bottom: 6px;
        }
        .mm-detail-title {
          margin: 0 0 16px;
          font-family: ${font.display};
          font-size: clamp(1.25rem, 2.5vw, 1.625rem);
          font-weight: 900;
          letter-spacing: 0;
          line-height: 1;
          text-transform: uppercase;
          color: ${color.paper50};
        }
        .mm-detail-description {
          margin: 0 0 24px;
          font-family: ${font.body};
          font-size: 0.9375rem;
          line-height: 1.6;
          color: ${color.paper300};
        }
        .mm-destination-notice {
          margin-top: 16px;
          padding-top: 8px;
          border-top: 1px solid ${color.ink800};
          font-family: ${font.mono};
          font-size: 0.5625rem;
          letter-spacing: 0.08em;
          color: ${color.paper300};
          text-transform: uppercase;
        }
        .mm-mobile-detail-panel { margin-top: 16px; padding: 16px 18px; border-width: 3px; box-shadow: 5px 5px 0 ${color.ink950}; }
        .mm-mobile-visual { display: none; }
        [data-quests-transition-phase="install-confirming"] [data-open-destination="true"] {
          transform: translate(3px, 3px) scale(0.98);
          box-shadow: 2px 2px 0 ${color.yellow500} !important;
        }
        [data-quests-transition-phase="install-detaching"] [data-quests-transition-anchor="menu"] {
          animation: mm-quests-anchor-recoil 150ms var(--ease-overshoot) both !important;
        }
        [data-quests-transition-phase="install-expanding"] .mm-left {
          transform: translateX(-10px);
          transition: transform 260ms var(--ease-hard-exit);
        }
        [data-skill-transition-phase="entry-press"] [data-skill-map-transition-anchor="menu"] .mm-detail-panel,
        [data-skill-transition-phase="entry-press"] [data-skill-map-transition-anchor="menu"] .mm-mobile-detail-panel {
          transform: translate(3px, 3px) scale(0.985);
          box-shadow: 3px 3px 0 ${color.blue500};
          transition: transform 70ms linear, box-shadow 70ms linear;
        }
        [data-archive-transition-phase="entry-press"] [data-archive-transition-anchor="menu"] .mm-detail-panel,
        [data-archive-transition-phase="entry-press"] [data-archive-transition-anchor="menu"] .mm-mobile-detail-panel {
          transform: translate(3px, 3px) scale(0.985);
          box-shadow: 3px 3px 0 ${color.red500};
          transition: transform 64ms linear, box-shadow 64ms linear;
        }
        [data-save-point-transition-phase="entry-press"] [data-save-point-transition-anchor="menu"] .mm-detail-panel,
        [data-save-point-transition-phase="entry-press"] [data-save-point-transition-anchor="menu"] .mm-mobile-detail-panel {
          transform: translate(3px, 3px) scale(0.985);
          box-shadow: 3px 3px 0 ${color.yellow400};
          transition: transform 68ms linear, box-shadow 68ms linear;
        }
        @keyframes mm-quests-anchor-recoil {
          45% { transform: translate(-5px, 3px) rotate(1deg); }
          to { transform: translate(0, 0) rotate(0); }
        }

        @media (min-width: 769px) {
          .mm-layout > div { display: grid !important; grid-template-columns: 55% 45% !important; min-height: 100vh; }
          .mm-right { display: flex !important; }
          .mm-mobile-detail { display: none !important; }
        }
        @media (max-width: 768px) {
          .mm-left { padding: 24px 20px 32px !important; }
          .mm-right { display: none !important; }
          .mm-mobile-detail { display: block; }
          .mm-mobile-visual { display: flex; justify-content: center; margin-top: 16px; }
          .mm-mobile-visual .mm-visual-frame { width: min(100%, 240px); margin: 0; }
        }
        @media (max-width: 420px) {
          .mm-left { padding-inline: 16px !important; }
          .mm-mobile-visual .mm-visual-frame { width: min(100%, 210px); }
          .mm-mobile-detail-panel { padding: 14px; }
        }
      `}</style>
    </div>
  )
}
