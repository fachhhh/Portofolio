import { lazy, Suspense, useState, useCallback, useEffect, useRef, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { useReducedMotion } from './lib/reducedMotion'
import { playSound } from './lib/sound'
import TitleScreen from './screens/TitleScreen'
import MainMenu from './screens/MainMenu'
import type { MenuId, MenuPreviewMode } from './screens/MainMenu'
import StatusScreen from './screens/StatusScreen'
import QuestsScreen from './screens/QuestsScreen'
import SkillMapScreen from './screens/SkillMapScreen'
import ArchiveScreen from './screens/ArchiveScreen'
import ComponentShowcase from './showcase/ComponentShowcase'
import FourWayShardTransition from './components/FourWayShardTransition'
import QuestPackageTransition, {
  measureQuestTransitionAnchor,
  type QuestPackageTransitionPhase,
} from './components/QuestPackageTransition'
import SkillMatrixTransition, {
  measureSkillMatrixAnchor,
  type SkillMatrixTransitionPhase,
} from './components/SkillMatrixTransition'
import ArchiveCatalogTransition, {
  measureArchiveCatalogAnchor,
  type ArchiveCatalogTransitionPhase,
} from './components/ArchiveCatalogTransition'
import type { SavePointEnvelopePhase } from './components/SavePointEnvelopeTransition'
import JourneyTransitionPortal from './components/journey/motion/JourneyTransitionPortal'
import { useJourneyTransitionCoordinator } from './hooks/useJourneyTransitionCoordinator'
import type { JourneyMotionReviewAction } from './types/journeyMotion'

const JourneyMotionReview = import.meta.env.DEV
  ? lazy(() => import('./components/dev/JourneyMotionReview'))
  : null

const LegacyJourneyScreen = import.meta.env.DEV
  ? lazy(() => import('./screens/JourneyScreen'))
  : null

const JourneyV2Spike = import.meta.env.DEV
  ? lazy(() => import('./features/journey-v2/spike/JourneyMapSpike'))
  : null

const JourneyV2Map = import.meta.env.DEV
  ? lazy(() => import('./features/journey-v2/map/JourneyMapExperience'))
  : null

const JourneyV2Interact = import.meta.env.DEV
  ? lazy(() => import('./features/journey-v2/map/JourneyMapInteractionExperience'))
  : null

const JourneyV2Motion = lazy(() => import('./features/journey-v2/map/motion/JourneyMapMotionExperience'))

const SavePointScreen = lazy(() => import('./screens/SavePointScreen'))
const SavePointEnvelopeTransition = lazy(() => import('./components/SavePointEnvelopeTransition'))
const SavePointDevelopmentReview = import.meta.env.DEV
  ? lazy(() => import('./components/save-point/SavePointDevelopmentReview'))
  : null

function measureSavePointEnvelopeAnchor(): DOMRect | null {
  const anchors = [...document.querySelectorAll<HTMLElement>('[data-save-point-transition-anchor="menu"]')]
  const anchor = anchors.find((element) => {
    const rect = element.getBoundingClientRect()
    const style = window.getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
  })
  return anchor?.getBoundingClientRect() ?? null
}

type JourneyV2MotionController = {
  startDeploy: () => boolean
  cancel: () => void
}

/* ─── Types ────────────────────────────────────────────────────────────────── */

type DevView  = 'title' | 'menu' | 'status' | 'quests' | 'journey' | 'skill-map' | 'archive' | 'save-point' | 'save-point-motion' | 'components' | 'journey-v2' | 'journey-v2-map' | 'journey-v2-interact' | 'journey-v2-motion'
type AppScene =
  | 'title'
  | 'entering-menu'    | 'menu'    | 'leaving-menu'
  | 'entering-status'  | 'status'  | 'leaving-status'
  | 'entering-quests'  | 'quests'  | 'leaving-quests'
  | 'journey'
  | 'entering-skills' | 'skills' | 'leaving-skills'
  | 'entering-archive' | 'archive' | 'leaving-archive'
  | 'entering-save-point' | 'save-point' | 'leaving-save-point'

/* ─── Forward: Red Panel Collision (Title → Menu) ──────────────────────────── */

function ForwardTransition({ onDone, reducedMotion }: { onDone: () => void; reducedMotion: boolean }) {
  const [phase, setPhase] = useState<'sweep' | 'impact' | 'tear' | 'gone'>('sweep')

  useEffect(() => {
    if (reducedMotion) { onDone(); return }
    const t1 = setTimeout(() => setPhase('impact'), 450)
    const t2 = setTimeout(() => setPhase('tear'),   570)
    const t3 = setTimeout(() => { setPhase('gone'); onDone() }, 760)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone, reducedMotion])

  if (phase === 'gone') return null

  const panel: CSSProperties = { position: 'absolute', inset: 0, background: 'var(--color-red-500)' }

  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
      {phase === 'sweep' && (
        <div style={{ ...panel, animation: 'rpc-panel-sweep 440ms var(--ease-hard-exit) 0ms forwards' }} />
      )}
      {phase === 'impact' && (
        <>
          <div style={panel} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', paddingLeft: '10vw' }}>
            <span style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: 'clamp(0.6875rem, 1.2vw, 0.9375rem)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-ink-950)',
              fontWeight: 600,
              animation: 'rpc-impact-snap 40ms ease 0ms both',
              userSelect: 'none',
            }}>
              SELECT YOUR PATH
            </span>
          </div>
        </>
      )}
      {phase === 'tear' && (
        <>
          <div style={{ ...panel, clipPath: 'polygon(0 0, 100% 0, 100% 52%, 0 48%)', animation: 'rpc-tear-upper 160ms var(--ease-hard-exit) 0ms both' }} />
          <div style={{ ...panel, clipPath: 'polygon(0 48%, 100% 52%, 100% 100%, 0 100%)', animation: 'rpc-tear-lower 160ms var(--ease-hard-exit) 0ms both' }} />
        </>
      )}
    </div>
  )
}

/* ─── Back: Red Panel (Menu → Title) ──────────────────────────────────────── */

function BackTransition({ onDone, reducedMotion }: { onDone: () => void; reducedMotion: boolean }) {
  const [phase, setPhase] = useState<'join' | 'full' | 'exit' | 'gone'>('join')

  useEffect(() => {
    if (reducedMotion) { onDone(); return }
    const t1 = setTimeout(() => setPhase('full'), 330)
    const t2 = setTimeout(() => setPhase('exit'), 380)
    const t3 = setTimeout(() => { setPhase('gone'); onDone() }, 640)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone, reducedMotion])

  if (phase === 'gone') return null

  const panel: CSSProperties = { position: 'absolute', inset: 0, background: 'var(--color-red-500)' }

  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
      {phase === 'join' && (
        <>
          <div style={{ ...panel, clipPath: 'polygon(0 0, 100% 0, 100% 52%, 0 48%)', animation: 'rpc-back-join 300ms var(--ease-snappy) 0ms both' }} />
          <div style={{ ...panel, clipPath: 'polygon(0 48%, 100% 52%, 100% 100%, 0 100%)', animation: 'rpc-back-join 300ms var(--ease-settle) 20ms both' }} />
        </>
      )}
      {phase === 'full' && <div style={panel} />}
      {phase === 'exit' && (
        <div style={{ ...panel, animation: 'rpc-back-exit 230ms var(--ease-hard-exit) 0ms both' }} />
      )}
    </div>
  )
}

type SettledScene = 'title' | 'menu' | 'status' | 'quests' | 'journey' | 'skills' | 'archive' | 'save-point'

const SCENE_TO_HASH: Record<SettledScene, string> = {
  title: '',
  menu: '#menu',
  status: '#status',
  quests: '#quests',
  journey: '#journey',
  skills: '#skill-map',
  archive: '#archive',
  'save-point': '#save-point',
}

function parseHashScene(hash: string): SettledScene {
  const normalized = hash.replace(/^#\/?/, '').toLowerCase()
  switch (normalized) {
    case 'menu': return 'menu'
    case 'status': return 'status'
    case 'quests': return 'quests'
    case 'journey': return 'journey'
    case 'skill-map':
    case 'skills': return 'skills'
    case 'archive': return 'archive'
    case 'save-point':
    case 'contact': return 'save-point'
    default: return 'title'
  }
}

function isSettledScene(scene: AppScene): scene is SettledScene {
  return scene in SCENE_TO_HASH
}

/* ─── App ──────────────────────────────────────────────────────────────────── */

export default function App() {
  const reducedMotion = useReducedMotion()

  const initialScene = typeof window !== 'undefined' ? parseHashScene(window.location.hash) : 'title'
  const [scene, setScene]       = useState<AppScene>(initialScene)
  const [recoiling, setRecoiling] = useState(false)
  const syncingFromHashRef = useRef(false)
  /* Tracks when the shard transition has fully covered the viewport */
  const [transitionCovered, setTransitionCovered] = useState(false)
  /* Increments each time we return from a destination — resets MainMenu detail preview */
  const [menuInitialMenuId, setMenuInitialMenuId] = useState<MenuId>('status')
  const [menuInitialPreviewMode, setMenuInitialPreviewMode] = useState<MenuPreviewMode>('visual')
  const [questTransitionDirection, setQuestTransitionDirection] = useState<'install' | 'eject' | null>(null)
  const [questTransitionPhase, setQuestTransitionPhase] = useState<QuestPackageTransitionPhase>('idle')
  const [questTransitionRect, setQuestTransitionRect] = useState<DOMRect | null>(null)
  const [questTransitionCovered, setQuestTransitionCovered] = useState(false)
  const [skillTransitionDirection, setSkillTransitionDirection] = useState<'assemble' | 'collapse' | null>(null)
  const [skillTransitionPhase, setSkillTransitionPhase] = useState<SkillMatrixTransitionPhase>('idle')
  const [skillTransitionRect, setSkillTransitionRect] = useState<DOMRect | null>(null)
  const [skillTransitionLocked, setSkillTransitionLocked] = useState(false)
  const [skillMapPresentationPhase, setSkillMapPresentationPhase] = useState<'active' | 'assembling' | 'collapsing'>('active')
  const skillTransitionLockRef = useRef(false)
  const [archiveTransitionDirection, setArchiveTransitionDirection] = useState<'reveal' | 'file' | null>(null)
  const [archiveTransitionPhase, setArchiveTransitionPhase] = useState<ArchiveCatalogTransitionPhase>('idle')
  const [archiveTransitionRect, setArchiveTransitionRect] = useState<DOMRect | null>(null)
  const [archiveTransitionLocked, setArchiveTransitionLocked] = useState(false)
  const [archivePresentationPhase, setArchivePresentationPhase] = useState<'active' | 'revealing' | 'closing'>('active')
  const archiveTransitionLockRef = useRef(false)
  const [savePointTransitionDirection, setSavePointTransitionDirection] = useState<'seal' | 'release' | null>(null)
  const [savePointTransitionPhase, setSavePointTransitionPhase] = useState<SavePointEnvelopePhase>('idle')
  const [savePointTransitionRect, setSavePointTransitionRect] = useState<DOMRect | null>(null)
  const [savePointTransitionLocked, setSavePointTransitionLocked] = useState(false)
  const [savePointPresentationPhase, setSavePointPresentationPhase] = useState<'active' | 'revealing' | 'closing'>('active')
  const savePointTransitionLockRef = useRef(false)
  const savePointTransitionWarmRef = useRef<Promise<unknown> | null>(null)
  const [savePointDevelopmentReady, setSavePointDevelopmentReady] = useState(false)
  const journeyMotion = useJourneyTransitionCoordinator(reducedMotion)

  /* Dev controls */
  const [devView, setDevView] = useState<DevView>('title')
  const [devMode, setDevMode] = useState(false)
  const [journeyV2MapMounted, setJourneyV2MapMounted] = useState(initialScene === 'journey')
  const [journeyV2TransitionLocked, setJourneyV2TransitionLocked] = useState(false)
  const [journeyV2ControllerReady, setJourneyV2ControllerReady] = useState(false)
  const journeyV2MotionControllerRef = useRef<JourneyV2MotionController | null>(null)

  /* ── Sync settled scene to URL hash & support browser Back/Forward ── */
  useEffect(() => {
    if (devMode || !isSettledScene(scene)) return
    const targetHash = SCENE_TO_HASH[scene]
    if (syncingFromHashRef.current) {
      syncingFromHashRef.current = false
      return
    }
    if (window.location.hash !== targetHash) {
      const nextUrl = targetHash || `${window.location.pathname}${window.location.search}`
      window.history.pushState(null, '', nextUrl)
    }
  }, [devMode, scene])

  useEffect(() => {
    const onHashChange = () => {
      if (devMode) return
      const next = parseHashScene(window.location.hash)
      syncingFromHashRef.current = true
      setRecoiling(false)
      setTransitionCovered(false)
      setQuestTransitionDirection(null)
      setQuestTransitionRect(null)
      setQuestTransitionCovered(false)
      setQuestTransitionPhase('idle')
      setSkillTransitionDirection(null)
      setSkillTransitionRect(null)
      setSkillTransitionPhase('idle')
      setSkillMapPresentationPhase('active')
      skillTransitionLockRef.current = false
      setSkillTransitionLocked(false)
      setArchiveTransitionDirection(null)
      setArchiveTransitionRect(null)
      setArchiveTransitionPhase('idle')
      setArchivePresentationPhase('active')
      archiveTransitionLockRef.current = false
      setArchiveTransitionLocked(false)
      setSavePointTransitionDirection(null)
      setSavePointTransitionRect(null)
      setSavePointTransitionPhase('idle')
      setSavePointPresentationPhase('active')
      savePointTransitionLockRef.current = false
      setSavePointTransitionLocked(false)
      setJourneyV2MapMounted(next === 'journey')
      setScene(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [devMode])

  const handleJourneyV2CommitMap = useCallback(() => {
    setJourneyV2MapMounted(true)
    if (!devMode) setScene('journey')
  }, [devMode])

  const handleJourneyV2CommitMenu = useCallback(() => {
    playSound('back')
    setMenuInitialMenuId('journey')
    setMenuInitialPreviewMode('detail')
    setJourneyV2MapMounted(false)
    setScene('menu')
  }, [])

  const handleJourneyV2Controller = useCallback((controller: JourneyV2MotionController | null) => {
    journeyV2MotionControllerRef.current = controller
    setJourneyV2ControllerReady(Boolean(controller))
  }, [])

  const handleJourneyV2Confirm = useCallback(() => {
    playSound('transition')
    journeyV2MotionControllerRef.current?.startDeploy()
  }, [])

  /* ── Focus helpers ── */
  const focusPressStart = useCallback(() => {
    requestAnimationFrame(() => {
      const btn = document
        .querySelector('[data-focus-target="press-start"]')
        ?.querySelector('button') as HTMLButtonElement | null
      btn?.focus()
    })
  }, [])

  const focusMenuItem = useCallback((id: MenuId) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const btn = document
          .querySelector(`[data-focus-target="menu-${id}-item"]`)
          ?.querySelector('button') as HTMLButtonElement | null
        btn?.focus({ preventScroll: true })
      })
    })
  }, [])

  const focusQuestCatalog = useCallback(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const target = document.querySelector('.quests-directory-item[aria-current="true"]')
          ?? document.querySelector('#quests-title')
        if (target instanceof HTMLElement) target.focus({ preventScroll: true })
      })
    })
  }, [])

  const acquireSkillTransitionLock = useCallback(() => {
    if (skillTransitionLockRef.current) return false
    skillTransitionLockRef.current = true
    setSkillTransitionLocked(true)
    return true
  }, [])

  const releaseSkillTransitionLock = useCallback(() => {
    skillTransitionLockRef.current = false
    setSkillTransitionLocked(false)
  }, [])

  const acquireArchiveTransitionLock = useCallback(() => {
    if (archiveTransitionLockRef.current) return false
    archiveTransitionLockRef.current = true
    setArchiveTransitionLocked(true)
    return true
  }, [])

  const releaseArchiveTransitionLock = useCallback(() => {
    archiveTransitionLockRef.current = false
    setArchiveTransitionLocked(false)
  }, [])

  const acquireSavePointTransitionLock = useCallback(() => {
    if (savePointTransitionLockRef.current) return false
    savePointTransitionLockRef.current = true
    setSavePointTransitionLocked(true)
    return true
  }, [])

  const releaseSavePointTransitionLock = useCallback(() => {
    savePointTransitionLockRef.current = false
    setSavePointTransitionLocked(false)
  }, [])

  const warmSavePointTransition = useCallback(() => {
    if (savePointTransitionWarmRef.current) return
    const pending = Promise.all([
      import('./screens/SavePointScreen'),
      import('./components/SavePointEnvelopeTransition'),
    ])
    savePointTransitionWarmRef.current = pending
    pending.then(
      () => setSavePointDevelopmentReady(true),
      () => {
        savePointTransitionWarmRef.current = null
        setSavePointDevelopmentReady(false)
      },
    )
  }, [])

  useEffect(() => {
    warmSavePointTransition()
  }, [warmSavePointTransition])

  const startMenuToJourneyMotion = useCallback(() => journeyMotion.start({
    type: 'menu-to-journey',
    sourceAnchor: '[data-journey-ticket-anchor="menu"]',
    destinationAnchor: '#journey-title',
    direction: 'forward',
    label: 'JOURNEY / WORLD MAP',
    routeCode: '03 / ENTRY',
    accent: 'green',
    commit: () => setScene('journey'),
    restoreScroll: () => document.querySelector<HTMLElement>('.journey-screen')?.scrollTo({ top: 0, behavior: 'auto' }),
    resolveFocus: () => document.getElementById('journey-title'),
  }), [journeyMotion])

  const startJourneyToMenuMotion = useCallback(() => {
    setMenuInitialMenuId('journey')
    setMenuInitialPreviewMode('detail')
    return journeyMotion.start({
      type: 'journey-to-menu',
      sourceAnchor: '[data-journey-era-anchor][data-active]',
      destinationAnchor: '[data-journey-ticket-anchor="menu"]',
      direction: 'back',
      label: 'JOURNEY / RETURN',
      routeCode: '03 / RETRACE',
      accent: 'yellow',
      commit: () => setScene('menu'),
      resolveFocus: () => document
        .querySelector('[data-focus-target="menu-journey-item"]')
        ?.querySelector('button') as HTMLButtonElement | null,
    })
  }, [journeyMotion])

  useEffect(() => {
    if (scene === 'quests') {
      focusQuestCatalog()
      return
    }
    if (scene === 'menu' && menuInitialPreviewMode === 'detail'
      && (menuInitialMenuId === 'quests' || menuInitialMenuId === 'journey' || menuInitialMenuId === 'skill-map' || menuInitialMenuId === 'archive' || menuInitialMenuId === 'save-point')
      && !journeyMotion.isLocked
      && !journeyV2TransitionLocked
      && !skillTransitionLocked
      && !archiveTransitionLocked
      && !savePointTransitionLocked) {
      focusMenuItem(menuInitialMenuId)
    }
  }, [archiveTransitionLocked, focusMenuItem, focusQuestCatalog, journeyMotion.isLocked, journeyV2TransitionLocked, menuInitialMenuId, menuInitialPreviewMode, savePointTransitionLocked, scene, skillTransitionLocked])

  /* ── Title → Menu ── */
  const handleEnter = useCallback(() => {
    playSound('transition')
    setMenuInitialMenuId('status')
    setMenuInitialPreviewMode('visual')
    if (devMode) { setDevView('menu'); setScene('menu'); return }
    setRecoiling(true)
    setScene('entering-menu')
  }, [devMode])

  const handleForwardDone = useCallback(() => {
    setScene('menu')
    setRecoiling(false)
  }, [])

  /* ── Menu → Title ── */
  const handleBackToTitle = useCallback(() => {
    if (journeyMotion.isLocked || journeyV2TransitionLocked || skillTransitionLockRef.current || archiveTransitionLockRef.current || savePointTransitionLockRef.current) return
    playSound('back')
    if (devMode) { setDevView('title'); setScene('title'); return }
    setScene('leaving-menu')
  }, [devMode, journeyMotion.isLocked, journeyV2TransitionLocked])

  const handleBackToTitleDone = useCallback(() => {
    setScene('title')
    focusPressStart()
  }, [focusPressStart])

  /* ── Menu → Status ── */
  const handleConfirmMenu = useCallback((id: string) => {
    if (id !== 'status' && id !== 'quests' && id !== 'journey' && id !== 'skill-map' && id !== 'archive' && id !== 'save-point') return
    if (journeyMotion.isLocked || skillTransitionLockRef.current || archiveTransitionLockRef.current || savePointTransitionLockRef.current) return
    if (id === 'save-point') {
      const reviewFlow = import.meta.env.DEV && devMode && (devView === 'menu' || devView === 'save-point-motion')
      if (!reviewFlow && (devMode || scene !== 'menu')) return
      if (!savePointDevelopmentReady) {
        warmSavePointTransition()
        return
      }
      if (!acquireSavePointTransitionLock()) return
      const anchor = measureSavePointEnvelopeAnchor()
      if (!anchor) {
        releaseSavePointTransitionLock()
        return
      }
      setSavePointTransitionRect(anchor)
      setSavePointTransitionDirection('seal')
      setSavePointTransitionPhase('entry-press')
      setSavePointPresentationPhase('revealing')
      playSound('transition')
      setScene('entering-save-point')
      return
    }
    if (devMode) {
      playSound('confirm')
      setDevView(id)
      setScene(id === 'skill-map' ? 'skills' : id)
      return
    }
    if (scene !== 'menu') return
    if (id === 'status') {
      playSound('transition')
      setScene('entering-status')
      return
    }
    if (id === 'journey') {
      playSound('transition')
      startMenuToJourneyMotion()
      return
    }
    if (id === 'skill-map') {
      if (!acquireSkillTransitionLock()) return
      const anchor = measureSkillMatrixAnchor()
      if (!anchor) {
        releaseSkillTransitionLock()
        return
      }
      setSkillTransitionRect(anchor)
      setSkillTransitionDirection('assemble')
      setSkillTransitionPhase('entry-press')
      setSkillMapPresentationPhase('assembling')
      playSound('transition')
      setScene('entering-skills')
      return
    }
    if (id === 'archive') {
      if (!acquireArchiveTransitionLock()) return
      const anchor = measureArchiveCatalogAnchor()
      if (!anchor) {
        releaseArchiveTransitionLock()
        return
      }
      setArchiveTransitionRect(anchor)
      setArchiveTransitionDirection('reveal')
      setArchiveTransitionPhase('entry-press')
      setArchivePresentationPhase('revealing')
      playSound('transition')
      setScene('entering-archive')
      return
    }
    const anchor = measureQuestTransitionAnchor('menu')
    if (!anchor) return
    setQuestTransitionRect(anchor)
    setQuestTransitionDirection('install')
    setQuestTransitionCovered(false)
    setQuestTransitionPhase('install-confirming')
    playSound('transition')
    setScene('entering-quests')
  }, [acquireArchiveTransitionLock, acquireSavePointTransitionLock, acquireSkillTransitionLock, devMode, devView, journeyMotion.isLocked, releaseArchiveTransitionLock, releaseSavePointTransitionLock, releaseSkillTransitionLock, savePointDevelopmentReady, scene, startMenuToJourneyMotion, warmSavePointTransition])

  /* Called when shard fully covers viewport — swap underlying screen */
  const handleStatusCovered = useCallback(() => {
    setTransitionCovered(true)
  }, [])

  const handleStatusTransitionDone = useCallback(() => {
    setScene('status')
    setTransitionCovered(false)
  }, [])

  /* ── Status → Menu ── */
  const handleBackToMenu = useCallback(() => {
    playSound('back')
    setMenuInitialMenuId('status')
    setMenuInitialPreviewMode('detail')
    if (devMode) { setDevView('menu'); setScene('menu'); return }
    if (scene !== 'status') return
    setScene('leaving-status')
  }, [devMode, scene])

  const handleBackToMenuCovered = useCallback(() => {
    setTransitionCovered(true)
  }, [])

  const handleBackToMenuDone = useCallback(() => {
    setScene('menu')
    setTransitionCovered(false)
    focusMenuItem('status')
  }, [focusMenuItem])

  const handleBackFromQuests = useCallback(() => {
    playSound('back')
    setMenuInitialMenuId('quests')
    setMenuInitialPreviewMode('detail')
    if (devMode) {
      setDevView('menu')
      setScene('menu')
      focusMenuItem('quests')
      return
    }
    if (scene !== 'quests') return
    const anchor = measureQuestTransitionAnchor('catalog')
    if (!anchor) return
    setQuestTransitionRect(anchor)
    setQuestTransitionDirection('eject')
    setQuestTransitionCovered(false)
    setQuestTransitionPhase('eject-retracting')
    setScene('leaving-quests')
  }, [devMode, focusMenuItem, scene])

  const handleQuestTransitionCovered = useCallback(() => {
    setQuestTransitionCovered(true)
  }, [])

  const handleQuestTransitionComplete = useCallback(() => {
    if (questTransitionDirection === 'install') {
      setScene('quests')
    } else {
      setScene('menu')
    }
    setQuestTransitionDirection(null)
    setQuestTransitionRect(null)
    setQuestTransitionCovered(false)
    setQuestTransitionPhase('idle')
  }, [questTransitionDirection])

  const handleBackFromJourney = useCallback(() => {
    if (journeyMotion.isLocked) return
    if (devMode) {
      setMenuInitialMenuId('journey')
      setMenuInitialPreviewMode('detail')
      setDevView('menu')
      setScene('menu')
      focusMenuItem('journey')
      return
    }
    if (scene !== 'journey') return
    startJourneyToMenuMotion()
  }, [devMode, focusMenuItem, journeyMotion.isLocked, scene, startJourneyToMenuMotion])

  const handleBackFromSkills = useCallback(() => {
    playSound('back')
    setMenuInitialMenuId('skill-map')
    setMenuInitialPreviewMode('detail')
    if (devMode) {
      setDevView('menu')
      setScene('menu')
      focusMenuItem('skill-map')
      return
    }
    if (scene !== 'skills') return
    if (!acquireSkillTransitionLock()) return
    const skillScreen = document.querySelector<HTMLElement>('.skill-map-screen')
    const sourceRect = skillScreen?.getBoundingClientRect()
      ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight)
    setSkillTransitionRect(sourceRect)
    setSkillTransitionDirection('collapse')
    setSkillTransitionPhase('exit-prepare')
    setSkillMapPresentationPhase('collapsing')
    setScene('leaving-skills')
  }, [acquireSkillTransitionLock, devMode, focusMenuItem, scene])

  const handleBackFromArchive = useCallback(() => {
    playSound('back')
    setMenuInitialMenuId('archive')
    setMenuInitialPreviewMode('detail')
    if (devMode) {
      setDevView('menu')
      setScene('menu')
      focusMenuItem('archive')
      return
    }
    if (scene !== 'archive' || !acquireArchiveTransitionLock()) return
    const archiveScreen = document.querySelector<HTMLElement>('.archive-screen')
    const sourceRect = archiveScreen?.getBoundingClientRect()
      ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight)
    setArchiveTransitionRect(sourceRect)
    setArchiveTransitionDirection('file')
    setArchiveTransitionPhase('exit-prepare')
    setArchivePresentationPhase('closing')
    setScene('leaving-archive')
  }, [acquireArchiveTransitionLock, devMode, focusMenuItem, scene])

  const handleSkillTransitionCovered = useCallback(() => {
    if (skillTransitionDirection === 'assemble') {
      setSkillMapPresentationPhase('assembling')
      setScene('skills')
      return
    }
    setMenuInitialMenuId('skill-map')
    setMenuInitialPreviewMode('detail')
    setScene('menu')
  }, [skillTransitionDirection])

  const handleSkillTransitionComplete = useCallback(() => {
    setSkillTransitionDirection(null)
    setSkillTransitionRect(null)
    setSkillTransitionPhase('idle')
    setSkillMapPresentationPhase('active')
    releaseSkillTransitionLock()
  }, [releaseSkillTransitionLock])

  const handleArchiveTransitionCovered = useCallback(() => {
    if (archiveTransitionDirection === 'reveal') {
      setArchivePresentationPhase('revealing')
      setScene('archive')
      return
    }
    setMenuInitialMenuId('archive')
    setMenuInitialPreviewMode('detail')
    setScene('menu')
  }, [archiveTransitionDirection])

  const handleArchiveTransitionComplete = useCallback(() => {
    setArchiveTransitionDirection(null)
    setArchiveTransitionRect(null)
    setArchiveTransitionPhase('idle')
    setArchivePresentationPhase('active')
    releaseArchiveTransitionLock()
  }, [releaseArchiveTransitionLock])

  const handleBackFromSavePoint = useCallback(() => {
    playSound('back')
    setMenuInitialMenuId('save-point')
    setMenuInitialPreviewMode('detail')
    if (scene !== 'save-point' || !acquireSavePointTransitionLock()) return
    const screen = document.querySelector<HTMLElement>('.save-point-screen')
    const sourceRect = screen?.getBoundingClientRect()
      ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight)
    setSavePointTransitionRect(sourceRect)
    setSavePointTransitionDirection('release')
    setSavePointTransitionPhase('exit-prepare')
    setSavePointPresentationPhase('closing')
    setScene('leaving-save-point')
  }, [acquireSavePointTransitionLock, devMode, scene])

  const handleSavePointTransitionCovered = useCallback(() => {
    if (savePointTransitionDirection === 'seal') {
      setSavePointPresentationPhase('revealing')
      setScene('save-point')
      return
    }
    setMenuInitialMenuId('save-point')
    setMenuInitialPreviewMode('detail')
    if (devMode) setDevView('save-point-motion')
    setScene('menu')
  }, [devMode, savePointTransitionDirection])

  const handleSavePointTransitionComplete = useCallback(() => {
    setSavePointTransitionDirection(null)
    setSavePointTransitionRect(null)
    setSavePointTransitionPhase('idle')
    setSavePointPresentationPhase('active')
    releaseSavePointTransitionLock()
  }, [releaseSavePointTransitionLock])

  const handleMotionReviewTrigger = useCallback((action: JourneyMotionReviewAction) => {
    if (journeyMotion.isLocked) return
    if (action === 'menu-to-journey') {
      flushSync(() => {
        setDevMode(false)
        setMenuInitialMenuId('journey')
        setMenuInitialPreviewMode('detail')
        setScene('menu')
      })
      startMenuToJourneyMotion()
      return
    }
    if (action === 'journey-to-menu') {
      if (scene !== 'journey') return
      setDevMode(false)
      startJourneyToMenuMotion()
      return
    }
    window.dispatchEvent(new CustomEvent('journey-motion-review', { detail: action }))
  }, [journeyMotion.isLocked, scene, startJourneyToMenuMotion, startMenuToJourneyMotion])

  /* ── Dev toggle ── */
  const switchDevView = useCallback((v: DevView) => {
    journeyV2MotionControllerRef.current?.cancel()
    setJourneyV2ControllerReady(false)
    setJourneyV2MapMounted(false)
    setJourneyV2TransitionLocked(false)

    if (v === 'menu') {
      setMenuInitialMenuId('status')
      setMenuInitialPreviewMode('visual')
    } else if (v === 'journey-v2-motion') {
      setMenuInitialMenuId('journey')
      setMenuInitialPreviewMode('detail')
    } else if (v === 'save-point-motion') {
      setMenuInitialMenuId('save-point')
      setMenuInitialPreviewMode('detail')
      warmSavePointTransition()
    }
    setDevView(v)
    setDevMode(true)
    setRecoiling(false)
    setTransitionCovered(false)
    setQuestTransitionDirection(null)
    setQuestTransitionRect(null)
    setQuestTransitionCovered(false)
    setQuestTransitionPhase('idle')
    setSkillTransitionDirection(null)
    setSkillTransitionRect(null)
    setSkillTransitionPhase('idle')
    setSkillMapPresentationPhase('active')
    releaseSkillTransitionLock()
    setArchiveTransitionDirection(null)
    setArchiveTransitionRect(null)
    setArchiveTransitionPhase('idle')
    setArchivePresentationPhase('active')
    releaseArchiveTransitionLock()
    setSavePointTransitionDirection(null)
    setSavePointTransitionRect(null)
    setSavePointTransitionPhase('idle')
    setSavePointPresentationPhase('active')
    releaseSavePointTransitionLock()
    journeyMotion.cancel()
    setScene(
      v === 'title'  ? 'title'  :
      v === 'menu'   ? 'menu'   :
      v === 'status' ? 'status' :
      v === 'quests' ? 'quests' :
      v === 'journey' ? 'journey' :
      v === 'skill-map' ? 'skills' :
      v === 'archive' ? 'archive' :
      v === 'save-point' ? 'save-point' :
      v === 'save-point-motion' ? 'menu' :
      v === 'journey-v2-motion' ? 'menu' :
      'title'
    )
  }, [journeyMotion, releaseArchiveTransitionLock, releaseSavePointTransitionLock, releaseSkillTransitionLock, warmSavePointTransition])

  /* ── Compute effective view for dev label ── */
  const effectiveView: DevView = devMode
    ? devView
    : scene === 'title'  || scene === 'leaving-menu'   ? 'title'
    : scene === 'menu'   || scene === 'entering-menu'  || scene === 'leaving-status' || scene === 'leaving-quests' || scene === 'entering-skills' || scene === 'entering-archive' || scene === 'entering-save-point' ? 'menu'
    : scene === 'status' || scene === 'entering-status' ? 'status'
    : scene === 'quests' || scene === 'entering-quests' ? 'quests'
    : scene === 'journey' ? 'journey'
    : scene === 'skills' || scene === 'leaving-skills' ? 'skill-map'
    : scene === 'archive' || scene === 'leaving-archive' ? 'archive'
    : scene === 'save-point' || scene === 'leaving-save-point' ? 'save-point'
    : 'title'

  /* ── Which screens to render ── */
  const isNotDev = !devMode
  const showTitle  = (devMode && devView === 'title')
                   || (isNotDev && ['title', 'entering-menu', 'leaving-menu'].includes(scene))
  const showMenu   = (devMode && (devView === 'menu' || (devView === 'save-point-motion' && scene !== 'save-point' && scene !== 'leaving-save-point') || (devView === 'journey-v2-motion' && !journeyV2MapMounted)))
                   || (isNotDev && ['menu', 'entering-menu', 'leaving-menu', 'entering-status', 'leaving-status', 'entering-quests', 'leaving-quests', 'entering-skills', 'entering-archive', 'entering-save-point', 'leaving-save-point'].includes(scene))
  const showStatus = (devMode && devView === 'status')
                   || (isNotDev && ['status', 'entering-status', 'leaving-status'].includes(scene))
  const showQuests = (devMode && devView === 'quests')
                   || (isNotDev && ['quests', 'entering-quests', 'leaving-quests'].includes(scene))
  const showJourney = (devMode && devView === 'journey')
  const showSkills = (devMode && devView === 'skill-map')
                  || (isNotDev && (scene === 'skills' || scene === 'leaving-skills'))
  const showArchive = (devMode && devView === 'archive')
                   || (isNotDev && (scene === 'archive' || scene === 'leaving-archive'))
  const showSavePoint = (devMode && (devView === 'save-point' || scene === 'save-point' || scene === 'leaving-save-point'))
                     || (isNotDev && (scene === 'save-point' || scene === 'leaving-save-point'))

  /*
   * Z-index logic for shard transitions:
   *
   * entering-status (MENU→STATUS):
   *   before covered  → menu on top (source), status mounted behind
   *   after  covered  → status on top (target), ready for shard reveal
   *
   * leaving-status (STATUS→MENU):
   *   before covered  → status on top (source, remains visible)
   *   after  covered  → menu on top (target, ready for shard reveal)
   *
   * This fixes the bug where menu would flash at z:2 before shards appeared.
   */
  let menuZ   = 2
  let statusZ = 1
  let questsZ = 3
  let journeyZ = 3

  if (scene === 'entering-status') {
    if (transitionCovered) { menuZ = 1; statusZ = 2 }
    else                   { menuZ = 2; statusZ = 1 }
  } else if (scene === 'leaving-status') {
    if (transitionCovered) { menuZ = 2; statusZ = 1 }
    else                   { menuZ = 1; statusZ = 2 }
  }

  if (scene === 'entering-quests') {
    menuZ = questTransitionCovered ? 2 : 3
    questsZ = questTransitionCovered ? 3 : 2
  } else if (scene === 'leaving-quests') {
    menuZ = questTransitionCovered ? 3 : 2
    questsZ = questTransitionCovered ? 2 : 3
  }

  const menuHiddenForQuests = scene === 'entering-quests'
    ? questTransitionCovered
    : scene === 'leaving-quests' && !questTransitionCovered
  const questsHiddenForTransition = scene === 'entering-quests'
    ? !questTransitionCovered
    : scene === 'leaving-quests' && questTransitionCovered
  const journeyV2ReviewActive = import.meta.env.DEV && devMode && (devView === 'journey-v2' || devView === 'journey-v2-map' || devView === 'journey-v2-interact' || devView === 'journey-v2-motion')
  const productionJourneyV2Active = isNotDev && (scene === 'menu' || scene === 'journey')
  return (
    <>
      {/* Component Showcase */}
      {devMode && devView === 'components' && <ComponentShowcase />}

      {/* Clean-room JOURNEY V2 technical spike (development only) */}
      {import.meta.env.DEV && devMode && devView === 'journey-v2' && JourneyV2Spike && (
        <Suspense fallback={<div role="status">LOADING JOURNEY V2 SPIKE...</div>}>
          <JourneyV2Spike />
        </Suspense>
      )}

      {/* Clean production JOURNEY V2 map foundation review (development only) */}
      {import.meta.env.DEV && devMode && devView === 'journey-v2-map' && JourneyV2Map && (
        <Suspense fallback={<div role="status">LOADING JOURNEY V2 MAP...</div>}>
          <JourneyV2Map />
        </Suspense>
      )}

      {/* JOURNEY V2 marker-preview and detail interaction review (development only) */}
      {import.meta.env.DEV && devMode && devView === 'journey-v2-interact' && JourneyV2Interact && (
        <Suspense fallback={<div role="status">LOADING JOURNEY V2 INTERACTION...</div>}>
          <JourneyV2Interact />
        </Suspense>
      )}

      {/* JOURNEY V2 real-menu deploy and final motion review (development only) */}
      {((import.meta.env.DEV && devMode && devView === 'journey-v2-motion') || productionJourneyV2Active) && (
        <Suspense fallback={devMode ? <div role="status">LOADING JOURNEY V2 MOTION...</div> : null}>
          <JourneyV2Motion
            mapMounted={journeyV2MapMounted}
            reviewEnabled={import.meta.env.DEV && devMode}
            onCommitMap={handleJourneyV2CommitMap}
            onCommitMenu={handleJourneyV2CommitMenu}
            onRegisterController={handleJourneyV2Controller}
            onLockChange={setJourneyV2TransitionLocked}
          />
        </Suspense>
      )}

      {/* Title Screen */}
      {showTitle && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
          <TitleScreen onEnter={handleEnter} isRecoiling={recoiling} />
        </div>
      )}

      {/* Main Menu */}
      {showMenu && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: menuZ,
          }}
          aria-hidden={menuHiddenForQuests || undefined}
          inert={menuHiddenForQuests || journeyV2TransitionLocked || skillTransitionLocked || archiveTransitionLocked || savePointTransitionLocked}
        >
          <MainMenu
            key={devMode ? `${devView}-${menuInitialMenuId}-${menuInitialPreviewMode}` : 'app-main-menu'}
            onBack={handleBackToTitle}
            onConfirm={handleConfirmMenu}
            journeyV2DevelopmentMode={devMode && devView === 'journey-v2-motion'}
            journeyV2ProductionMode={isNotDev}
            journeyV2DevelopmentReady={journeyV2ControllerReady}
            onJourneyV2Confirm={handleJourneyV2Confirm}
            isEntering={scene === 'entering-menu' && isNotDev}
            isLeaving={scene === 'leaving-menu' && isNotDev}
            initialMenuId={menuInitialMenuId}
            initialPreviewMode={menuInitialPreviewMode}
            questTransitionPhase={questTransitionPhase}
            skillTransitionPhase={skillTransitionPhase}
            archiveTransitionPhase={archiveTransitionPhase}
            savePointTransitionPhase={savePointTransitionPhase}
            savePointTransitionEnabled
            savePointTransitionReady={savePointDevelopmentReady}
          />
        </div>
      )}

      {/* STATUS Screen */}
      {showStatus && (
        <div style={{ position: 'fixed', inset: 0, zIndex: statusZ }}>
          <StatusScreen
            onBack={handleBackToMenu}
            isEntering={scene === 'entering-status' && transitionCovered && isNotDev}
            isLeaving={false}
          />
        </div>
      )}

      {/* QUESTS Screen */}
      {showQuests && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: questsZ }}
          aria-hidden={questsHiddenForTransition || undefined}
          inert={questsHiddenForTransition}
        >
          <QuestsScreen
            onBack={handleBackFromQuests}
            isEntering={scene === 'entering-quests' && questTransitionCovered && isNotDev}
            isLeaving={scene === 'leaving-quests' && isNotDev}
            externalTransitionPhase={questTransitionPhase}
          />
        </div>
      )}

      {/* JOURNEY Screen */}
      {showJourney && LegacyJourneyScreen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: journeyZ }}
        >
          <Suspense fallback={null}>
            <LegacyJourneyScreen
              onBack={handleBackFromJourney}
              motion={journeyMotion}
            />
          </Suspense>
        </div>
      )}

      {/* SKILLS Screen */}
      {showSkills && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 3, overflow: 'auto' }}
          inert={skillTransitionLocked}
        >
          <Suspense fallback={<div role="status">LOADING SKILL MAP...</div>}>
            <SkillMapScreen
              onBack={handleBackFromSkills}
              interactionLocked={skillTransitionLocked}
              presentationPhase={skillMapPresentationPhase}
            />
          </Suspense>
        </div>
      )}

      {/* ARCHIVE Screen */}
      {showArchive && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 3, overflow: 'auto' }}
          inert={archiveTransitionLocked}
        >
          <ArchiveScreen
            onBack={handleBackFromArchive}
            interactionLocked={archiveTransitionLocked}
            presentationPhase={archivePresentationPhase}
          />
        </div>
      )}

      {/* SAVE POINT production screen and explicit development simulation review */}
      {showSavePoint && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 3, overflow: 'auto' }} inert={savePointTransitionLocked}>
          <Suspense fallback={null}>
            {import.meta.env.DEV && devMode && SavePointDevelopmentReview ? (
              <SavePointDevelopmentReview
                onBack={handleBackFromSavePoint}
                interactionLocked={savePointTransitionLocked}
                presentationPhase={savePointPresentationPhase}
              />
            ) : (
              <SavePointScreen
                onBack={handleBackFromSavePoint}
                interactionLocked={savePointTransitionLocked}
                presentationPhase={savePointPresentationPhase}
              />
            )}
          </Suspense>
        </div>
      )}

      {/* Transition overlays */}
      {isNotDev && scene === 'entering-menu' && (
        <ForwardTransition key="fwd" onDone={handleForwardDone} reducedMotion={reducedMotion} />
      )}
      {isNotDev && scene === 'leaving-menu' && (
        <BackTransition key="bkm" onDone={handleBackToTitleDone} reducedMotion={reducedMotion} />
      )}
      {isNotDev && scene === 'entering-status' && (
        <FourWayShardTransition
          key="fws-fwd"
          direction="forward"
          color="var(--color-yellow-400)"
          label="OPENING STATUS"
          onCovered={handleStatusCovered}
          onComplete={handleStatusTransitionDone}
          reducedMotion={reducedMotion}
        />
      )}
      {isNotDev && scene === 'leaving-status' && (
        <FourWayShardTransition
          key="fws-bk"
          direction="back"
          color="var(--color-yellow-400)"
          label="RETURNING"
          onCovered={handleBackToMenuCovered}
          onComplete={handleBackToMenuDone}
          reducedMotion={reducedMotion}
        />
      )}
      {isNotDev && questTransitionDirection && questTransitionRect && (
        <QuestPackageTransition
          key={questTransitionDirection}
          direction={questTransitionDirection}
          sourceRect={questTransitionRect}
          reducedMotion={reducedMotion}
          onPhaseChange={setQuestTransitionPhase}
          onCovered={handleQuestTransitionCovered}
          onComplete={handleQuestTransitionComplete}
        />
      )}
      {isNotDev && skillTransitionDirection && skillTransitionRect && (
        <SkillMatrixTransition
          key={skillTransitionDirection}
          direction={skillTransitionDirection}
          sourceRect={skillTransitionRect}
          reducedMotion={reducedMotion}
          onPhaseChange={setSkillTransitionPhase}
          onCovered={handleSkillTransitionCovered}
          onComplete={handleSkillTransitionComplete}
        />
      )}
      {isNotDev && archiveTransitionDirection && archiveTransitionRect && (
        <ArchiveCatalogTransition
          key={archiveTransitionDirection}
          direction={archiveTransitionDirection}
          sourceRect={archiveTransitionRect}
          reducedMotion={reducedMotion}
          onPhaseChange={setArchiveTransitionPhase}
          onCovered={handleArchiveTransitionCovered}
          onComplete={handleArchiveTransitionComplete}
        />
      )}
      {savePointTransitionDirection && savePointTransitionRect && (
        <Suspense fallback={null}>
          <SavePointEnvelopeTransition
            key={savePointTransitionDirection}
            direction={savePointTransitionDirection}
            sourceRect={savePointTransitionRect}
            reducedMotion={reducedMotion}
            onPhaseChange={setSavePointTransitionPhase}
            onCovered={handleSavePointTransitionCovered}
            onComplete={handleSavePointTransitionComplete}
          />
        </Suspense>
      )}
      {import.meta.env.DEV && !journeyV2ReviewActive && <JourneyTransitionPortal state={journeyMotion.state} />}
      {!journeyV2ReviewActive && import.meta.env.DEV && JourneyMotionReview && (
        <Suspense fallback={null}>
          <JourneyMotionReview
            state={journeyMotion.state}
            inputLocked={journeyMotion.isLocked}
            overlayMounted={journeyMotion.overlayMounted}
            bodyLocked={journeyMotion.bodyLocked}
            onTrigger={handleMotionReviewTrigger}
          />
        </Suspense>
      )}

      {/* ── Dev review switch ── */}
      {import.meta.env.DEV && <div
        style={{
          position: 'fixed',
          bottom: '16px',
          right: '16px',
          zIndex: 9999,
          display: 'flex',
          gap: '4px',
          alignItems: 'center',
          maxWidth: 'calc(100vw - 24px)',
          overflowX: 'auto',
          scrollbarWidth: 'thin',
        }}
      >
        <span style={{
          fontFamily: 'IBM Plex Mono, monospace',
          fontSize: '0.5rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#373038',
          marginRight: '4px',
        }}>
          DEV
        </span>
        {([
          'title', 'menu', 'status', 'quests', 'journey', 'skill-map', 'archive', 'save-point', 'save-point-motion', 'components',
          ...(import.meta.env.DEV ? ['journey-v2' as const, 'journey-v2-map' as const, 'journey-v2-interact' as const, 'journey-v2-motion' as const] : []),
        ] as DevView[]).map((v) => {
          const isActive = devMode ? devView === v : effectiveView === v
          const labels: Record<DevView, string> = { title: 'TITLE', menu: 'MENU', status: 'STATUS', quests: 'QUESTS', journey: 'JOURNEY', 'skill-map': 'SKILLS', archive: 'ARCHIVE', 'save-point': 'SAVE', 'save-point-motion': 'SAVE MOTION', components: 'COMP.', 'journey-v2': 'J-V2', 'journey-v2-map': 'J-V2 MAP', 'journey-v2-interact': 'J-V2 INTERACT', 'journey-v2-motion': 'J-V2 MOTION' }
          return (
            <button
              key={v}
              onClick={() => switchDevView(v)}
              style={{
                fontFamily: 'IBM Plex Mono, monospace',
                fontSize: '0.5625rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '4px 8px',
                background: isActive ? '#EF2B1F' : '#151216',
                color: isActive ? '#FFF8E8' : '#373038',
                border: `1px solid ${isActive ? '#EF2B1F' : '#242025'}`,
                borderRadius: '0',
                cursor: 'pointer',
                lineHeight: 1,
                minHeight: '28px',
              }}
            >
              {labels[v]}
            </button>
          )
        })}
        {devMode && (
          <button
            onClick={() => {
              journeyV2MotionControllerRef.current?.cancel()
              setJourneyV2ControllerReady(false)
              setJourneyV2MapMounted(false)
              setJourneyV2TransitionLocked(false)
              setDevMode(false)
              setScene('title')
            }}
            title="Re-enable transitions"
            style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: '0.5rem',
              letterSpacing: '0.06em',
              padding: '4px 6px',
              background: 'transparent',
              color: '#373038',
              border: '1px solid #242025',
              borderRadius: '0',
              cursor: 'pointer',
              lineHeight: 1,
              minHeight: '28px',
            }}
          >
            ↺
          </button>
        )}
      </div>}
    </>
  )
}
