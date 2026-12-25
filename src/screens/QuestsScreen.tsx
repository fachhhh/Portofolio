import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import BackControl from '../components/BackControl'
import SoundToggle from '../components/SoundToggle'
import { playSound } from '../lib/sound'
import ProjectInfoPanel from '../components/quests/ProjectInfoPanel'
import ProjectDetailView from '../components/quests/ProjectDetailView'
import ProjectCaseStudyView from '../components/quests/ProjectCaseStudyView'
import type { ProjectDetailTab } from '../components/quests/ProjectDetailTabs'
import ProjectPackageVisual from '../components/quests/ProjectPackageVisual'
import QuestDirectoryItem from '../components/quests/QuestDirectoryItem'
import QuestFilterBar, { type QuestFilter } from '../components/quests/QuestFilterBar'
import ScreenshotRail from '../components/quests/ScreenshotRail'
import { projects } from '../data/projects'
import { useReducedMotion } from '../lib/reducedMotion'
import type { Project, ProjectScreenshot } from '../types/project'
import type { QuestPackageTransitionPhase } from '../components/QuestPackageTransition'

interface QuestsScreenProps {
  onBack: () => void
  isEntering?: boolean
  isLeaving?: boolean
  externalTransitionPhase?: QuestPackageTransitionPhase
}

type QuestViewMode = 'catalog' | 'details' | 'case-study'
type QuestMotion =
  | 'idle'
  | 'swapping-project'
  | 'deploying-details'
  | 'collapsing-details'
  | 'unwrapping-case-study'
  | 'repacking-case-study'
  | 'returning-case-study-to-catalog'
type SwapDirection = 'next' | 'previous' | 'neutral'

export default function QuestsScreen({
  onBack,
  isEntering = false,
  isLeaving = false,
  externalTransitionPhase = 'idle',
}: QuestsScreenProps) {
  const reducedMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState<QuestFilter>('all')
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id)
  const [activeScreenshotId, setActiveScreenshotId] = useState(projects[0].screenshots[0].id)
  const [questViewMode, setQuestViewMode] = useState<QuestViewMode>('catalog')
  const [selectedDetailTab, setSelectedDetailTab] = useState<ProjectDetailTab>('overview')
  const [questMotion, setQuestMotion] = useState<QuestMotion>('idle')
  const [swapDirection, setSwapDirection] = useState<SwapDirection>('neutral')
  const mainRef = useRef<HTMLElement | null>(null)
  const projectRefs = useRef<(HTMLButtonElement | null)[]>([])
  const detailsButtonRef = useRef<HTMLButtonElement | null>(null)
  const detailHeadingRef = useRef<HTMLHeadingElement | null>(null)
  const caseStudyButtonRef = useRef<HTMLButtonElement | null>(null)
  const caseStudyHeadingRef = useRef<HTMLHeadingElement | null>(null)
  const catalogScrollRef = useRef(0)
  const detailScrollRef = useRef(0)
  const previousCatalogFocusRef = useRef<HTMLElement | null>(null)
  const questMotionRef = useRef<QuestMotion>('idle')
  const motionTimersRef = useRef<Set<number>>(new Set())

  const filteredProjects = useMemo(
    () => activeFilter === 'all' ? projects : projects.filter(project => project.category === activeFilter),
    [activeFilter],
  )

  const activeProject = filteredProjects.find(project => project.id === activeProjectId) ?? filteredProjects[0] ?? projects[0]
  const activeScreenshot = activeProject.screenshots.find(screenshot => screenshot.id === activeScreenshotId)
    ?? activeProject.screenshots[0]

  const setMotion = useCallback((motion: QuestMotion) => {
    questMotionRef.current = motion
    setQuestMotion(motion)
  }, [])

  const scheduleMotion = useCallback((delay: number, callback: () => void) => {
    const timer = window.setTimeout(() => {
      motionTimersRef.current.delete(timer)
      callback()
    }, delay)
    motionTimersRef.current.add(timer)
  }, [])

  useEffect(() => () => {
    motionTimersRef.current.forEach(timer => window.clearTimeout(timer))
    motionTimersRef.current.clear()
  }, [])

  useEffect(() => {
    if (!isEntering) return
    const delay = reducedMotion ? 80 : 430
    const timer = window.setTimeout(() => {
      const target = projectRefs.current.find(project => project?.getAttribute('aria-current') === 'true')
        ?? mainRef.current
      target?.focus({ preventScroll: true })
    }, delay)
    return () => window.clearTimeout(timer)
  }, [isEntering, reducedMotion])

  const selectProject = useCallback((project: Project, direction: SwapDirection = 'neutral') => {
    if (questMotionRef.current !== 'idle' || project.id === activeProjectId) return
    playSound('hover')
    setSwapDirection(direction)
    setMotion('swapping-project')
    setActiveProjectId(project.id)
    setActiveScreenshotId(project.screenshots[0].id)
    scheduleMotion(reducedMotion ? 90 : 340, () => setMotion('idle'))
  }, [activeProjectId, reducedMotion, scheduleMotion, setMotion])

  const changeFilter = useCallback((filter: QuestFilter) => {
    if (questMotionRef.current !== 'idle' || filter === activeFilter) return
    playSound('select')
    const nextProjects = filter === 'all' ? projects : projects.filter(project => project.category === filter)
    const selectedRemains = nextProjects.some(project => project.id === activeProjectId)
    setActiveFilter(filter)
    if (selectedRemains || !nextProjects[0]) return
    setSwapDirection('neutral')
    setMotion('swapping-project')
    setActiveProjectId(nextProjects[0].id)
    setActiveScreenshotId(nextProjects[0].screenshots[0].id)
    scheduleMotion(reducedMotion ? 90 : 340, () => setMotion('idle'))
  }, [activeFilter, activeProjectId, reducedMotion, scheduleMotion, setMotion])

  const selectScreenshot = useCallback((screenshot: ProjectScreenshot) => {
    if (questMotionRef.current !== 'idle') return
    playSound('select')
    setActiveScreenshotId(screenshot.id)
  }, [])

  const openDetails = useCallback(() => {
    if (questMotionRef.current !== 'idle') return
    playSound('confirm')
    catalogScrollRef.current = mainRef.current?.scrollTop ?? 0
    previousCatalogFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setSelectedDetailTab('overview')
    setMotion('deploying-details')
    scheduleMotion(reducedMotion ? 0 : 140, () => {
      setQuestViewMode('details')
      if (mainRef.current) mainRef.current.scrollTop = 0
    })
    scheduleMotion(reducedMotion ? 100 : 440, () => {
      setMotion('idle')
      detailHeadingRef.current?.focus({ preventScroll: true })
    })
  }, [reducedMotion, scheduleMotion, setMotion])

  const backToCatalog = useCallback(() => {
    if (questMotionRef.current !== 'idle') return
    playSound('back')
    const fromCaseStudy = questViewMode === 'case-study'
    setMotion(fromCaseStudy ? 'returning-case-study-to-catalog' : 'collapsing-details')
    scheduleMotion(reducedMotion ? 0 : fromCaseStudy ? 170 : 130, () => {
      setQuestViewMode('catalog')
      if (mainRef.current) mainRef.current.scrollTop = catalogScrollRef.current
    })
    scheduleMotion(reducedMotion ? 100 : fromCaseStudy ? 370 : 360, () => {
      setMotion('idle')
      const selectedIndex = filteredProjects.findIndex(project => project.id === activeProject.id)
      const fallback = selectedIndex >= 0 ? projectRefs.current[selectedIndex] : null
      const target = detailsButtonRef.current ?? (previousCatalogFocusRef.current?.isConnected ? previousCatalogFocusRef.current : fallback)
      target?.focus({ preventScroll: true })
    })
  }, [activeProject.id, filteredProjects, questViewMode, reducedMotion, scheduleMotion, setMotion])

  const openCaseStudy = useCallback(() => {
    if (questMotionRef.current !== 'idle') return
    playSound('confirm')
    detailScrollRef.current = mainRef.current?.scrollTop ?? 0
    setMotion('unwrapping-case-study')
    scheduleMotion(reducedMotion ? 0 : 250, () => {
      setQuestViewMode('case-study')
      if (mainRef.current) mainRef.current.scrollTop = 0
    })
    scheduleMotion(reducedMotion ? 110 : 640, () => {
      setMotion('idle')
      caseStudyHeadingRef.current?.focus({ preventScroll: true })
    })
  }, [reducedMotion, scheduleMotion, setMotion])

  const backToDetails = useCallback(() => {
    if (questMotionRef.current !== 'idle') return
    playSound('back')
    setMotion('repacking-case-study')
    scheduleMotion(reducedMotion ? 0 : 210, () => {
      setQuestViewMode('details')
      if (mainRef.current) mainRef.current.scrollTop = detailScrollRef.current
    })
    scheduleMotion(reducedMotion ? 100 : 500, () => {
      setMotion('idle')
      caseStudyButtonRef.current?.focus({ preventScroll: true })
    })
  }, [reducedMotion, scheduleMotion, setMotion])

  const exitCatalog = useCallback(() => {
    if (questMotionRef.current !== 'idle') return
    onBack()
  }, [onBack])

  const handleDirectoryKeyDown = useCallback((event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (questMotionRef.current !== 'idle') {
      event.preventDefault()
      return
    }
    let nextIndex: number | null = null
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % filteredProjects.length
    if (event.key === 'ArrowUp') nextIndex = (index - 1 + filteredProjects.length) % filteredProjects.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = filteredProjects.length - 1
    if (nextIndex === null) return
    event.preventDefault()
    selectProject(filteredProjects[nextIndex], nextIndex > index ? 'next' : 'previous')
    projectRefs.current[nextIndex]?.focus()
  }, [filteredProjects, selectProject])

  return (
    <main
      ref={mainRef}
      tabIndex={-1}
      className={`quests-screen texture-grain quests-motion--${questMotion} quests-swap--${swapDirection} quests-external--${externalTransitionPhase}${isEntering ? ' quests-screen--entering' : ''}${isLeaving ? ' quests-screen--leaving' : ''}${reducedMotion ? ' quests-screen--reduced' : ''}`}
      onKeyDownCapture={event => {
        if (questMotionRef.current === 'idle' && externalTransitionPhase === 'idle') return
        event.preventDefault()
        event.stopPropagation()
      }}
      onKeyDown={event => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        if (questMotionRef.current !== 'idle' || externalTransitionPhase !== 'idle') return
        if (questViewMode === 'case-study') backToDetails()
        else if (questViewMode === 'details') backToCatalog()
        else exitCatalog()
      }}
      aria-labelledby={questViewMode === 'case-study' ? 'case-study-title' : questViewMode === 'details' ? 'quests-detail-title' : 'quests-title'}
      aria-busy={questMotion !== 'idle' || externalTransitionPhase !== 'idle'}
    >
      {questViewMode === 'catalog' ? (
        <>
        <header className="quests-header">
        <div className="quests-header-topline">
          <BackControl label="BACK" onBack={exitCatalog} showEscHint />
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <SoundToggle compact />
            <div className="quests-build-meta" aria-label="Library build 09, 2026">
              <span>LIBRARY BUILD</span>
              <strong>{String(projects.length).padStart(2, '0')} / 2026</strong>
            </div>
          </div>
        </div>
        <div className="quests-title-row">
          <div>
            <p>SELECTED PROJECTS / SOFTWARE CATALOG</p>
            <h1 id="quests-title">QUESTS</h1>
          </div>
          <span className="quests-catalog-count" aria-label={`${projects.length} project slots`}>
            {String(projects.length).padStart(2, '0')} ENTRIES
          </span>
        </div>
        <QuestFilterBar activeFilter={activeFilter} onChange={changeFilter} />
      </header>

      <div className="quests-catalog">
        <section className="quests-directory-region" aria-labelledby="quests-directory-heading">
          <div className="quests-region-heading" id="quests-directory-heading">
            DIRECTORY / {String(filteredProjects.length).padStart(2, '0')}
          </div>
          <ul className="quests-directory" aria-label="Project directory">
            {filteredProjects.map((project, index) => (
              <li key={project.id}>
                <QuestDirectoryItem
                  ref={element => { projectRefs.current[index] = element }}
                  project={project}
                  selected={project.id === activeProject.id}
                  onPreview={() => selectProject(project)}
                  onSelect={() => selectProject(project)}
                  onNavigate={event => handleDirectoryKeyDown(event, index)}
                />
              </li>
            ))}
          </ul>
        </section>

        <ProjectPackageVisual
          project={activeProject}
          screenshot={activeScreenshot}
          reducedMotion={reducedMotion}
          transitionAnchor="catalog"
        />

        <ProjectInfoPanel
          project={activeProject}
          detailsButtonRef={detailsButtonRef}
          onOpenDetails={openDetails}
        />

        <ScreenshotRail
          project={activeProject}
          activeScreenshotId={activeScreenshot.id}
          onSelect={selectScreenshot}
        />
      </div>

      <div className="quests-live-selection" role="status" aria-live="polite">
        SELECTED PROJECT: {activeProject.title}
      </div>
        </>
      ) : questViewMode === 'details' ? (
        <ProjectDetailView
          project={activeProject}
          activeTab={selectedDetailTab}
          activeScreenshot={activeScreenshot}
          reducedMotion={reducedMotion}
          headingRef={detailHeadingRef}
          caseStudyButtonRef={caseStudyButtonRef}
          onTabChange={setSelectedDetailTab}
          onScreenshotChange={selectScreenshot}
          onBackToCatalog={backToCatalog}
          onOpenCaseStudy={openCaseStudy}
        />
      ) : (
        <ProjectCaseStudyView
          project={activeProject}
          activeScreenshot={activeScreenshot}
          reducedMotion={reducedMotion}
          headingRef={caseStudyHeadingRef}
          scrollRootRef={mainRef}
          onBackToDetails={backToDetails}
          onBackToCatalog={backToCatalog}
        />
      )}

      <style>{`
        .quests-screen {
          --quests-accent: var(--color-yellow-400);
          position: fixed;
          inset: 0;
          z-index: 1;
          min-height: 100vh;
          overflow-x: hidden;
          overflow-y: auto;
          background: var(--color-ink-950);
          color: var(--color-paper-50);
          font-family: var(--font-body);
          outline: none;
          opacity: 1;
        }
        .quests-screen--entering:not(.quests-screen--reduced) {
          pointer-events: none;
        }
        .quests-screen--leaving {
          pointer-events: none;
        }
        .quests-screen--reduced { transition-duration: 0ms; }
        .quests-screen:not(.quests-motion--idle) { overflow-y: hidden; }
        .quests-header {
          position: relative;
          z-index: 2;
          padding: 24px clamp(20px, 4vw, 64px) 0;
          border-bottom: 4px solid var(--color-paper-50);
          background: var(--color-ink-950);
        }
        .quests-header-topline,
        .quests-title-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
        }
        .quests-build-meta {
          display: grid;
          grid-template-columns: auto auto;
          align-items: center;
          min-height: 44px;
          border: 2px solid var(--color-ink-700);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .quests-build-meta span,
        .quests-build-meta strong { padding: 8px 12px; }
        .quests-build-meta strong {
          align-self: stretch;
          display: flex;
          align-items: center;
          border-left: 2px solid var(--color-ink-700);
          background: var(--color-yellow-400);
          color: var(--color-ink-950);
        }
        .quests-title-row { align-items: flex-end; margin-top: 20px; }
        .quests-title-row p {
          margin: 0 0 4px;
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          color: var(--color-paper-300);
          text-transform: uppercase;
        }
        .quests-title-row h1 {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 7vw, 6.5rem);
          font-weight: 900;
          letter-spacing: 0;
          line-height: 0.78;
          color: var(--color-paper-50);
        }
        .quests-catalog-count {
          margin-bottom: 8px;
          padding: 6px 10px;
          border: 2px solid var(--color-red-500);
          color: var(--color-red-300);
          font-family: var(--font-ui);
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.08em;
        }
        .quests-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 0;
          margin-top: 22px;
        }
        .quests-filter {
          min-width: 44px;
          min-height: 44px;
          padding: 9px 16px;
          border: 2px solid var(--color-ink-700);
          border-bottom: 0;
          border-radius: 0;
          background: var(--color-ink-900);
          color: var(--color-paper-300);
          font-family: var(--font-ui);
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          cursor: pointer;
          text-transform: uppercase;
        }
        .quests-filter + .quests-filter { border-left: 0; }
        .quests-filter:hover,
        .quests-filter:focus-visible {
          position: relative;
          z-index: 1;
          color: var(--color-yellow-400);
          border-color: var(--color-yellow-400);
          outline: 2px solid var(--color-ink-950);
          outline-offset: -4px;
        }
        .quests-filter--active,
        .quests-filter--active:hover,
        .quests-filter--active:focus-visible {
          background: var(--color-red-500);
          border-color: var(--color-red-500);
          color: var(--color-paper-50);
        }
        .quests-catalog {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: minmax(250px, 0.88fr) minmax(280px, 1fr) minmax(320px, 1.14fr);
          align-items: stretch;
          width: min(100%, 1600px);
          margin: 0 auto;
          padding: 28px clamp(20px, 4vw, 64px) 64px;
        }
        .quests-region-heading {
          min-height: 34px;
          padding: 8px 10px;
          border-bottom: 2px solid var(--color-ink-700);
          color: var(--color-paper-300);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          line-height: 1.4;
          text-transform: uppercase;
        }
        .quests-directory-region,
        .quests-package-region,
        .quests-info-panel {
          min-width: 0;
          border: 2px solid var(--color-paper-50);
          background: var(--color-ink-900);
        }
        .quests-package-region,
        .quests-info-panel { border-left: 0; }
        .quests-directory {
          display: flex;
          flex-direction: column;
          gap: 0;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .quests-directory li + li { border-top: 1px solid var(--color-ink-800); }
        .quests-directory-item {
          position: relative;
          display: grid;
          grid-template-columns: 34px minmax(0, 1fr);
          grid-template-rows: auto auto;
          width: 100%;
          min-height: 76px;
          padding: 11px 10px;
          border: 0;
          border-left: 4px solid transparent;
          border-radius: 0;
          background: var(--color-ink-900);
          color: var(--color-paper-300);
          text-align: left;
          cursor: pointer;
          transition: color 80ms var(--ease-snappy), background-color 80ms var(--ease-snappy), border-color 80ms var(--ease-snappy), transform 80ms var(--ease-snappy), box-shadow 80ms var(--ease-snappy);
        }
        .quests-directory-index {
          grid-row: 1 / 3;
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 900;
          color: var(--color-ink-700);
        }
        .quests-directory-copy { min-width: 0; }
        .quests-directory-title {
          display: block;
          overflow-wrap: break-word;
          word-break: normal;
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          line-height: 1.25;
          text-transform: uppercase;
        }
        .quests-directory-meta,
        .quests-directory-build {
          display: block;
          margin-top: 5px;
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          letter-spacing: 0.04em;
          line-height: 1.35;
          text-transform: uppercase;
        }
        .quests-directory-build {
          grid-column: 2;
          display: flex;
          justify-content: space-between;
          gap: 8px;
          color: var(--color-paper-300);
          opacity: 0.78;
        }
        .quests-directory-marker {
          position: absolute;
          right: 0;
          top: 50%;
          width: 0;
          height: 0;
          border-top: 7px solid transparent;
          border-bottom: 7px solid transparent;
          border-right: 0;
          border-left: 9px solid transparent;
          opacity: 0;
          transform: translate(100%, -50%);
          transition: opacity 80ms var(--ease-snappy), transform 80ms var(--ease-snappy);
        }
        .quests-directory-item--hovered,
        .quests-directory-item--focused {
          z-index: 1;
          border-left-color: var(--color-yellow-400);
          color: var(--color-yellow-400);
          background: var(--color-ink-950);
        }
        .quests-directory-item--focused { outline: 2px solid var(--color-yellow-400); outline-offset: -4px; }
        .quests-directory-item--selected {
          z-index: 2;
          border-left-color: var(--color-red-500);
          background: var(--color-red-500);
          color: var(--color-paper-50);
          box-shadow: 5px 0 0 var(--color-yellow-400);
        }
        .quests-directory-item--selected .quests-directory-index,
        .quests-directory-item--selected .quests-directory-build { color: var(--color-ink-950); }
        .quests-directory-item--selected .quests-directory-marker {
          border-left-color: var(--color-yellow-400);
          opacity: 1;
          transform: translate(calc(100% + 9px), -50%);
        }
        .quests-directory-item--disabled {
          color: var(--color-ink-700);
          cursor: not-allowed;
          opacity: 0.5;
        }
        .quests-package-region { padding-bottom: 22px; }
        .quests-package {
          position: relative;
          width: min(calc(100% - 48px), 340px);
          aspect-ratio: 3 / 4;
          margin: 32px auto 18px;
          border: 4px solid var(--color-paper-50);
          background: var(--color-ink-950);
          box-shadow: 10px 10px 0 var(--color-yellow-400), 14px 14px 0 var(--color-ink-950);
          animation: quests-package-swap 120ms var(--ease-snappy) both;
        }
        .quests-motion--swapping-project .quests-package-region {
          animation: quests-package-swap-region 340ms var(--ease-overshoot) both;
        }
        .quests-motion--swapping-project.quests-swap--next .quests-package-region { --swap-y: 24px; --swap-rotate: -1deg; }
        .quests-motion--swapping-project.quests-swap--previous .quests-package-region { --swap-y: -24px; --swap-rotate: 1deg; }
        .quests-motion--swapping-project.quests-swap--neutral .quests-package-region { --swap-y: 18px; --swap-rotate: -0.5deg; }
        .quests-motion--swapping-project .quests-package { animation: quests-package-swap-object 340ms var(--ease-overshoot) both; }
        .quests-motion--swapping-project .quests-info-panel { animation: quests-package-swap-info 300ms var(--ease-snappy) both; }
        .quests-motion--swapping-project .quests-screenshot-region { animation: quests-package-swap-rail 320ms var(--ease-overshoot) both; }
        .quests-motion--swapping-project .quests-package-footer { animation: quests-package-status-impact 160ms var(--ease-overshoot) 180ms both; }
        .quests-package--reduced { animation: none; }
        .quests-package-spine {
          position: absolute;
          z-index: 2;
          top: 0;
          bottom: 0;
          left: 0;
          width: 28px;
          padding: 8px 6px;
          border-right: 3px solid var(--color-ink-950);
          background: var(--color-red-500);
          color: var(--color-paper-50);
          font-family: var(--font-mono);
          font-size: 0.5rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        .quests-package-cover { position: absolute; inset: 0 0 58px 28px; overflow: hidden; }
        .quests-package-cover > img,
        .quests-screenshot-visual > img { width: 100%; height: 100%; object-fit: cover; }
        .quests-package-footer {
          position: absolute;
          left: 28px;
          right: 0;
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          min-height: 58px;
          padding: 9px 12px;
          border-top: 3px solid var(--color-paper-50);
          color: var(--color-paper-50);
          font-family: var(--font-mono);
          font-size: 0.5rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .quests-package-barcode {
          position: absolute;
          right: 10px;
          top: 10px;
          z-index: 3;
          display: flex;
          align-items: stretch;
          gap: 2px;
          width: 46px;
          height: 24px;
          padding: 3px;
          border: 2px solid var(--color-ink-950);
          background: var(--color-paper-50);
        }
        .quests-package-barcode span { flex: 1; background: var(--color-ink-950); }
        .quests-package-barcode span:nth-child(2n) { flex-grow: 2; }
        .quests-artwork {
          --art-accent: var(--color-yellow-400);
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: var(--color-paper-100);
          color: var(--color-ink-950);
        }
        .quests-artwork--blue { --art-accent: var(--color-blue-500); }
        .quests-artwork--pink { --art-accent: var(--color-pink-500); }
        .quests-artwork--yellow { --art-accent: var(--color-yellow-400); }
        .quests-artwork--red { --art-accent: var(--color-red-500); }
        .quests-artwork--green { --art-accent: var(--color-green-400); }
        .quests-artwork-grid {
          position: absolute;
          inset: 11% 9%;
          border: 3px solid var(--color-ink-950);
          box-shadow: inset 0 0 0 6px var(--color-paper-100), inset 0 0 0 9px var(--color-ink-950);
        }
        .quests-artwork-grid::before,
        .quests-artwork-grid::after {
          content: '';
          position: absolute;
          background: var(--color-ink-950);
        }
        .quests-artwork-grid::before { left: 0; right: 0; top: 48%; height: 3px; }
        .quests-artwork-grid::after { top: 0; bottom: 0; left: 61%; width: 3px; }
        .quests-artwork-block { position: absolute; border: 3px solid var(--color-ink-950); background: var(--art-accent); }
        .quests-artwork-block--one { left: 6%; top: 8%; width: 48%; height: 29%; }
        .quests-artwork-block--two { right: 4%; top: 41%; width: 54%; height: 24%; background: var(--color-ink-950); }
        .quests-artwork-block--three { left: 16%; bottom: 8%; width: 40%; height: 19%; background: var(--color-paper-50); }
        .quests-artwork--variant-1 .quests-artwork-block--one { left: 36%; width: 58%; height: 22%; }
        .quests-artwork--variant-1 .quests-artwork-block--two { left: 8%; right: auto; top: 35%; width: 45%; height: 38%; }
        .quests-artwork--variant-2 .quests-artwork-block--one { left: 8%; top: 20%; width: 75%; height: 18%; }
        .quests-artwork--variant-2 .quests-artwork-block--two { right: 8%; top: 48%; width: 37%; height: 38%; }
        .quests-artwork--variant-0 .quests-artwork-block--three { left: 42%; width: 49%; }
        .quests-artwork-cross {
          position: absolute;
          right: 8%;
          bottom: 12%;
          color: var(--art-accent);
          font-family: var(--font-display);
          font-size: clamp(3rem, 7vw, 5rem);
          font-weight: 900;
          line-height: 0.7;
        }
        .quests-artwork-index {
          position: absolute;
          left: 8%;
          top: 48%;
          color: var(--art-accent);
          font-family: var(--font-display);
          font-size: clamp(4rem, 12vw, 7rem);
          font-weight: 900;
          line-height: 0.7;
        }
        .quests-artwork-category,
        .quests-artwork-label {
          position: absolute;
          z-index: 2;
          padding: 4px 6px;
          background: var(--color-ink-950);
          color: var(--color-paper-50);
          font-family: var(--font-mono);
          font-size: 0.5rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .quests-artwork-category { top: 5%; left: 5%; }
        .quests-artwork-label { right: 5%; bottom: 5%; max-width: 75%; text-align: right; }
        .quests-artwork--compact .quests-artwork-index { font-size: 2.5rem; }
        .quests-artwork--compact .quests-artwork-cross { font-size: 2rem; }
        .quests-artwork--compact .quests-artwork-category { font-size: 0.4375rem; }
        .quests-info-panel { padding-bottom: 22px; }
        .quests-info-panel > :not(.quests-region-heading) { margin-left: 24px; margin-right: 24px; }
        .quests-info-kicker {
          margin-top: 24px;
          color: var(--color-red-300);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .quests-info-panel h2 {
          margin-top: 6px;
          margin-bottom: 8px;
          overflow-wrap: anywhere;
          color: var(--color-paper-50);
          font-family: var(--font-display);
          font-size: clamp(1.35rem, 2.1vw, 2rem);
          font-weight: 900;
          letter-spacing: 0;
          line-height: 0.95;
          text-transform: uppercase;
        }
        .quests-info-subtitle {
          margin-top: 0;
          margin-bottom: 14px;
          color: var(--color-yellow-400);
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 700;
          line-height: 1.45;
        }
        .quests-info-summary {
          margin-top: 0;
          margin-bottom: 20px;
          color: var(--color-paper-300);
          font-size: 0.8125rem;
          line-height: 1.6;
        }
        .quests-info-grid { margin-top: 0; margin-bottom: 22px; border-top: 2px solid var(--color-ink-700); }
        .quests-info-field {
          display: grid;
          grid-template-columns: 86px minmax(0, 1fr);
          gap: 12px;
          padding: 8px 0;
          border-bottom: 1px solid var(--color-ink-800);
        }
        .quests-info-field dt,
        .quests-info-field dd {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          letter-spacing: 0.04em;
          line-height: 1.45;
          text-transform: uppercase;
        }
        .quests-info-field dt { color: var(--color-ink-700); }
        .quests-info-field dd { color: var(--color-paper-50); overflow-wrap: anywhere; }
        .quests-details-button {
          min-width: 44px;
          min-height: 44px;
          padding: 10px 14px;
          border: 3px solid var(--color-yellow-400);
          border-radius: 0;
          background: var(--color-ink-950);
          color: var(--color-yellow-400);
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          cursor: pointer;
        }
        .quests-details-button:hover,
        .quests-details-button:focus-visible {
          background: var(--color-yellow-400);
          color: var(--color-ink-950);
          outline: 2px solid var(--color-paper-50);
          outline-offset: 3px;
        }
        .quests-details-button:active { transform: translate(2px, 2px) scale(0.98); }
        .quests-screenshot-region {
          grid-column: 1 / -1;
          min-width: 0;
          border: 2px solid var(--color-paper-50);
          border-top: 0;
          background: var(--color-ink-900);
        }
        .quests-screenshot-rail {
          display: grid;
          grid-template-columns: repeat(3, minmax(230px, 1fr));
          gap: 12px;
          overflow-x: auto;
          padding: 16px;
          scrollbar-color: var(--color-yellow-400) var(--color-ink-950);
        }
        .quests-screenshot {
          display: grid;
          grid-template-columns: 116px minmax(0, 1fr);
          grid-template-rows: auto 1fr;
          min-width: 230px;
          min-height: 116px;
          padding: 0;
          border: 2px solid var(--color-ink-700);
          border-radius: 0;
          background: var(--color-ink-950);
          color: var(--color-paper-300);
          text-align: left;
          cursor: pointer;
        }
        .quests-screenshot:hover,
        .quests-screenshot:focus-visible {
          border-color: var(--color-yellow-400);
          outline: 2px solid var(--color-ink-950);
          outline-offset: -5px;
        }
        .quests-screenshot--active {
          border-color: var(--color-red-500);
          box-shadow: 4px 4px 0 var(--color-red-500);
        }
        .quests-screenshot-visual { grid-row: 1 / 3; min-height: 112px; border-right: 2px solid var(--color-ink-700); }
        .quests-screenshot-label {
          padding: 10px 10px 4px;
          color: var(--color-paper-50);
          font-family: var(--font-ui);
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.04em;
        }
        .quests-screenshot-caption {
          padding: 2px 10px 10px;
          font-size: 0.6875rem;
          line-height: 1.45;
        }
        .quests-detail-view {
          --detail-accent: var(--color-yellow-400);
          position: relative;
          z-index: 2;
          width: min(100%, 1500px);
          min-height: 100vh;
          margin: 0 auto;
          padding: 24px clamp(20px, 4vw, 64px) 64px;
          animation: quests-detail-deploy 420ms var(--ease-overshoot) both;
        }
        .quests-detail-view--blue { --detail-accent: var(--color-blue-500); }
        .quests-detail-view--pink { --detail-accent: var(--color-pink-500); }
        .quests-detail-view--yellow { --detail-accent: var(--color-yellow-400); }
        .quests-detail-view--red { --detail-accent: var(--color-red-500); }
        .quests-detail-view--green { --detail-accent: var(--color-green-400); }
        .quests-detail-view--reduced { animation: none; }
        .quests-detail-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          min-height: 56px;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 2px solid var(--color-ink-700);
        }
        .quests-detail-topbar > span {
          color: var(--color-paper-300);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-align: right;
          text-transform: uppercase;
        }
        .quests-detail-identity {
          display: grid;
          grid-template-columns: minmax(300px, 0.72fr) minmax(0, 1.28fr);
          grid-template-areas:
            'package header'
            'package actions';
          align-items: stretch;
        }
        .quests-detail-header {
          grid-area: header;
          position: relative;
          min-width: 0;
          padding: 36px 42px 28px;
          overflow: hidden;
          border: 3px solid var(--color-paper-50);
          border-left: 0;
          background: var(--color-ink-900);
          animation: quests-detail-header-in 360ms var(--ease-snappy) 70ms both;
        }
        .quests-detail-header-index {
          position: absolute;
          right: 18px;
          top: 12px;
          color: transparent;
          font-family: var(--font-display);
          font-size: 7rem;
          font-weight: 900;
          line-height: 0.8;
          -webkit-text-stroke: 1px var(--color-ink-700);
          user-select: none;
        }
        .quests-detail-kicker,
        .quests-detail-label {
          margin: 0;
          color: var(--detail-accent);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .quests-detail-header h1 {
          position: relative;
          z-index: 1;
          max-width: 820px;
          margin: 12px 0 10px;
          overflow-wrap: anywhere;
          color: var(--color-paper-50);
          font-family: var(--font-display);
          font-size: 3.25rem;
          font-weight: 900;
          letter-spacing: 0;
          line-height: 0.9;
          outline: none;
          text-transform: uppercase;
        }
        .quests-detail-header h1:focus-visible {
          outline: 3px solid var(--detail-accent);
          outline-offset: 6px;
        }
        .quests-detail-subtitle {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 0 16px;
          color: var(--detail-accent);
          font-family: var(--font-ui);
          font-size: 0.875rem;
          font-weight: 700;
          line-height: 1.45;
        }
        .quests-detail-summary {
          max-width: 720px;
          margin: 0;
          color: var(--color-paper-300);
          font-size: 0.9375rem;
          line-height: 1.65;
        }
        .quests-detail-meta-strip {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0;
          margin-top: 28px;
          border-top: 2px solid var(--color-ink-700);
          border-left: 2px solid var(--color-ink-700);
        }
        .quests-detail-meta-block {
          min-width: 0;
          padding: 10px 12px;
          border-right: 2px solid var(--color-ink-700);
          border-bottom: 2px solid var(--color-ink-700);
        }
        .quests-detail-meta-block span,
        .quests-detail-meta-block strong {
          display: block;
          overflow-wrap: anywhere;
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          letter-spacing: 0.06em;
          line-height: 1.4;
          text-transform: uppercase;
        }
        .quests-detail-meta-block span { margin-bottom: 4px; color: var(--color-ink-700); }
        .quests-detail-meta-block strong { color: var(--color-paper-50); }
        .quests-detail-identity .quests-package-region {
          grid-area: package;
          border: 3px solid var(--color-paper-50);
          padding-bottom: 28px;
          background: var(--color-ink-900);
          animation: quests-detail-package-in 420ms var(--ease-overshoot) both;
        }
        .quests-package--detail {
          width: min(calc(100% - 58px), 390px);
          margin-top: 36px;
          box-shadow: 12px 12px 0 var(--detail-accent), 17px 17px 0 var(--color-ink-950);
        }
        .quests-action-panel {
          grid-area: actions;
          min-width: 0;
          padding: 20px 42px 26px;
          border: 3px solid var(--color-paper-50);
          border-top: 0;
          border-left: 0;
          background: var(--color-ink-900);
        }
        .quests-action-list { display: grid; gap: 8px; margin-top: 10px; }
        .quests-action {
          display: grid;
          grid-template-columns: minmax(180px, 0.8fr) minmax(0, 1.2fr);
          gap: 16px;
          min-height: 56px;
          padding: 11px 14px;
          border: 2px solid var(--color-ink-700);
          border-left: 5px solid var(--detail-accent);
          background: var(--color-ink-950);
          color: var(--color-paper-300);
          text-decoration: none;
        }
        .quests-action strong,
        .quests-action span {
          align-self: center;
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.05em;
          line-height: 1.45;
          text-transform: uppercase;
        }
        .quests-action strong { color: var(--color-paper-50); }
        .quests-action--unavailable { opacity: 0.72; }
        .quests-action--unavailable strong::before { content: '[LOCKED] '; color: var(--color-red-300); }
        .quests-action--available:hover,
        .quests-action--available:focus-visible {
          border-color: var(--detail-accent);
          outline: 2px solid var(--color-paper-50);
          outline-offset: 3px;
        }
        .quests-action--internal {
          width: 100%;
          border-radius: 0;
          font: inherit;
          text-align: left;
          cursor: pointer;
        }
        .quests-action--internal strong::before { content: '[OPEN] '; color: var(--detail-accent); }
        .quests-action--internal:active { transform: translate(2px, 2px); }
        .quests-detail-tabs {
          display: flex;
          min-width: 0;
          margin-top: 20px;
          overflow-x: auto;
          border-bottom: 4px solid var(--color-paper-50);
          scrollbar-color: var(--detail-accent) var(--color-ink-950);
          animation: quests-detail-tabs-in 340ms var(--ease-overshoot) 100ms both;
        }
        .quests-detail-tab {
          position: relative;
          flex: 1 0 auto;
          min-width: 150px;
          min-height: 52px;
          padding: 10px 18px;
          border: 2px solid var(--color-ink-700);
          border-bottom: 0;
          border-radius: 0;
          background: var(--color-ink-900);
          color: var(--color-paper-300);
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          cursor: pointer;
          text-align: left;
        }
        .quests-detail-tab + .quests-detail-tab { border-left: 0; }
        .quests-detail-tab > span { margin-right: 10px; color: var(--color-ink-700); font-family: var(--font-mono); font-size: 0.5625rem; }
        .quests-detail-tab:hover,
        .quests-detail-tab:focus-visible {
          z-index: 2;
          color: var(--detail-accent);
          border-color: var(--detail-accent);
          outline: 2px solid var(--color-paper-50);
          outline-offset: -5px;
        }
        .quests-detail-tab--active,
        .quests-detail-tab--active:hover,
        .quests-detail-tab--active:focus-visible {
          z-index: 3;
          transform: translateY(-3px);
          border: 3px solid var(--color-paper-50);
          border-bottom: 0;
          background: var(--color-paper-50);
          box-shadow: 5px 0 0 var(--detail-accent);
          color: var(--color-ink-950);
        }
        .quests-detail-tab--active::after {
          content: '';
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 5px;
          height: 4px;
          background: var(--detail-accent);
        }
        .quests-detail-tab--active > span { color: var(--color-red-500); }
        .quests-detail-panel {
          min-height: 340px;
          padding: 38px 42px 48px;
          border: 3px solid var(--color-paper-50);
          border-top: 0;
          background: var(--color-ink-900);
          outline: none;
          animation: quests-detail-content-in 240ms var(--ease-snappy) both;
        }
        .quests-detail-panel:focus-visible { outline: 3px solid var(--detail-accent); outline-offset: -8px; }
        .quests-detail-reading-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr);
          gap: 0 40px;
          max-width: 1120px;
        }
        .quests-detail-reading-grid .quests-detail-section:first-child { grid-row: span 2; }
        .quests-detail-section {
          position: relative;
          min-width: 0;
          padding: 20px 0 24px;
          border-top: 2px solid var(--color-ink-700);
        }
        .quests-detail-section-heading { display: flex; align-items: baseline; gap: 12px; }
        .quests-detail-section-heading > span {
          color: var(--detail-accent);
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 900;
        }
        .quests-detail-section-heading h3 {
          margin: 0;
          color: var(--color-paper-50);
          font-family: var(--font-ui);
          font-size: 0.875rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .quests-detail-section-note {
          margin: 8px 0 0 42px;
          color: var(--color-ink-700);
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          line-height: 1.5;
        }
        .quests-detail-section-body { max-width: 720px; margin: 12px 0 0 42px; }
        .quests-detail-section-body p {
          margin: 0 0 10px;
          color: var(--color-paper-300);
          font-size: 0.9375rem;
          line-height: 1.65;
        }
        .quests-build-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 42px; max-width: 1180px; }
        .quests-build-notes .quests-detail-section:last-child { grid-column: 1 / -1; }
        .quests-artifact-viewer { min-width: 0; }
        .quests-artifact-stage {
          position: relative;
          display: grid;
          grid-template-columns: minmax(320px, 1.3fr) minmax(260px, 0.7fr);
          min-height: 390px;
          border: 3px solid var(--color-paper-50);
          background: var(--color-ink-950);
          outline: none;
          box-shadow: 8px 8px 0 var(--detail-accent);
        }
        .quests-artifact-stage:focus-visible { outline: 3px solid var(--detail-accent); outline-offset: 5px; }
        .quests-artifact-visual { min-height: 390px; overflow: hidden; border-right: 3px solid var(--color-paper-50); }
        .quests-artifact-visual > img { width: 100%; height: 100%; object-fit: contain; background: var(--color-ink-900); }
        .quests-artifact-caption { align-self: end; padding: 30px; }
        .quests-artifact-caption > span {
          color: var(--detail-accent);
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 900;
        }
        .quests-artifact-caption h3 {
          margin: 10px 0 12px;
          color: var(--color-paper-50);
          font-family: var(--font-ui);
          font-size: 1rem;
          letter-spacing: 0.05em;
        }
        .quests-artifact-caption p { margin: 0; color: var(--color-paper-300); font-size: 0.875rem; line-height: 1.6; }
        .quests-artifact-registration {
          position: absolute;
          top: 10px;
          right: 12px;
          color: var(--color-ink-700);
          font-family: var(--font-mono);
          font-size: 0.5rem;
          letter-spacing: 0.08em;
        }
        .quests-artifact-controls {
          display: grid;
          grid-template-columns: 100px minmax(0, 1fr) 100px;
          align-items: center;
          gap: 8px;
          margin: 18px 0 14px;
        }
        .quests-artifact-controls button {
          min-width: 44px;
          min-height: 44px;
          border: 2px solid var(--color-paper-300);
          border-radius: 0;
          background: var(--color-ink-950);
          color: var(--color-paper-50);
          font-family: var(--font-ui);
          font-size: 0.6875rem;
          font-weight: 700;
          cursor: pointer;
        }
        .quests-artifact-controls button:hover,
        .quests-artifact-controls button:focus-visible {
          border-color: var(--detail-accent);
          color: var(--detail-accent);
          outline: 2px solid var(--color-paper-50);
          outline-offset: 3px;
        }
        .quests-artifact-controls > span {
          color: var(--color-paper-300);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.08em;
          text-align: center;
        }
        .quests-screenshot-region--detail { border: 2px solid var(--color-ink-700); }
        .quests-screenshot-region--detail .quests-screenshot-rail { display: flex; }
        .quests-screenshot-region--detail .quests-screenshot { flex: 1 0 250px; }
        .quests-specifications { max-width: 1080px; }
        .quests-spec-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 12px 14px;
          border: 3px solid var(--color-paper-50);
          background: var(--detail-accent);
          color: var(--color-ink-950);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.06em;
        }
        .quests-spec-sheet { margin: 0; border: 3px solid var(--color-paper-50); border-top: 0; }
        .quests-spec-row {
          display: grid;
          grid-template-columns: minmax(150px, 0.35fr) minmax(0, 1.65fr);
          min-height: 52px;
          border-top: 1px solid var(--color-ink-700);
        }
        .quests-spec-row:first-child { border-top: 0; }
        .quests-spec-row dt,
        .quests-spec-row dd {
          margin: 0;
          padding: 14px 16px;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.04em;
          line-height: 1.5;
          text-transform: uppercase;
        }
        .quests-spec-row dt { border-right: 2px solid var(--color-ink-700); color: var(--color-ink-700); }
        .quests-spec-row dd { color: var(--color-paper-50); overflow-wrap: anywhere; }
        .quests-detail-live {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          clip-path: inset(50%);
          white-space: nowrap;
        }
        .case-study {
          --case-accent: var(--color-yellow-400);
          --detail-accent: var(--case-accent);
          position: relative;
          z-index: 2;
          width: min(100%, 1580px);
          min-height: 100vh;
          margin: 0 auto;
          padding: 24px clamp(20px, 4vw, 64px) 72px;
          animation: case-manual-open 240ms var(--ease-overshoot) both;
        }
        .case-study--blue { --case-accent: var(--color-blue-500); }
        .case-study--pink { --case-accent: var(--color-pink-500); }
        .case-study--yellow { --case-accent: var(--color-yellow-400); }
        .case-study--red { --case-accent: var(--color-red-500); }
        .case-study--green { --case-accent: var(--color-green-400); }
        .case-study--reduced { animation: none; }
        .case-study-topbar {
          display: grid;
          grid-template-columns: auto auto minmax(0, 1fr);
          align-items: center;
          gap: 12px;
          min-height: 58px;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 2px solid var(--color-ink-700);
        }
        .case-topbar-catalog,
        .case-secondary-back {
          min-width: 44px;
          min-height: 44px;
          padding: 9px 14px;
          border: 2px solid var(--color-ink-700);
          border-radius: 0;
          background: transparent;
          color: var(--color-paper-300);
          font-family: var(--font-ui);
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          cursor: pointer;
          text-transform: uppercase;
        }
        .case-topbar-catalog:hover,
        .case-topbar-catalog:focus-visible,
        .case-secondary-back:hover,
        .case-secondary-back:focus-visible {
          border-color: var(--case-accent);
          color: var(--case-accent);
          outline: 2px solid var(--color-paper-50);
          outline-offset: 3px;
        }
        .case-study-topbar > span {
          justify-self: end;
          color: var(--color-paper-300);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-align: right;
          text-transform: uppercase;
        }
        .case-hero {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(320px, 360px) 24px minmax(220px, 0.4fr);
          grid-template-areas: 'copy package . metadata';
          min-height: 620px;
          overflow: hidden;
          border: 4px solid var(--color-paper-50);
          background: var(--color-ink-900);
          box-shadow: 12px 12px 0 var(--case-accent);
          scroll-margin-top: 24px;
        }
        .case-hero-copy {
          grid-area: copy;
          position: relative;
          z-index: 2;
          align-self: center;
          min-width: 0;
          padding: 54px 46px;
        }
        .case-hero-registration {
          position: absolute;
          top: 18px;
          right: 20px;
          color: var(--color-paper-300);
          opacity: 0.78;
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          letter-spacing: 0.08em;
        }
        .case-hero-kicker {
          margin: 0;
          color: var(--case-accent);
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .case-hero h1 {
          max-width: 760px;
          margin: 16px 0 16px;
          overflow-wrap: break-word;
          word-break: normal;
          hyphens: none;
          color: var(--color-paper-50);
          font-family: var(--font-display);
          font-size: clamp(2.1rem, 3.5vw, 3.2rem);
          font-weight: 900;
          letter-spacing: -0.01em;
          line-height: 0.96;
          outline: none;
          text-transform: uppercase;
        }
        .case-hero h1:focus-visible { outline: 3px solid var(--case-accent); outline-offset: 7px; }
        .case-hero-subtitle {
          max-width: 650px;
          margin: 0 0 18px;
          color: var(--case-accent);
          font-family: var(--font-ui);
          font-size: 1rem;
          font-weight: 700;
          line-height: 1.5;
        }
        .case-hero-summary {
          max-width: 650px;
          margin: 0;
          color: var(--color-paper-300);
          font-size: 0.9375rem;
          line-height: 1.7;
        }
        .case-hero-availability {
          display: inline-grid;
          gap: 4px;
          max-width: 520px;
          margin-top: 30px;
          padding: 11px 14px;
          border: 3px solid var(--case-accent);
          background: var(--color-ink-950);
          font-family: var(--font-mono);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .case-hero-availability span { color: var(--case-accent); font-size: 0.5625rem; }
        .case-hero-availability strong { color: var(--color-paper-50); font-size: 0.6875rem; line-height: 1.4; }
        .case-hero .quests-package-region {
          grid-area: package;
          align-self: center;
          justify-self: end;
          position: relative;
          z-index: 3;
          width: 100%;
          min-width: 0;
          max-width: 360px;
          padding-bottom: 28px;
          border: 3px solid var(--color-paper-50);
          background: var(--color-ink-950);
          transform: translateX(-8px);
          animation: case-package-forward 240ms var(--ease-overshoot) both;
        }
        .quests-package--case-study {
          width: min(calc(100% - 42px), 360px);
          margin: 30px auto 16px;
          box-shadow: 11px 11px 0 var(--case-accent), 15px 15px 0 var(--color-ink-950);
        }
        .case-metadata-rail {
          grid-area: metadata;
          position: relative;
          z-index: 2;
          min-width: 220px;
          border-left: 3px solid var(--color-paper-50);
          background: var(--color-ink-950);
        }
        .case-metadata-heading {
          padding: 13px 12px;
          border-bottom: 3px solid var(--color-paper-50);
          color: var(--case-accent);
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .case-metadata-rail dl { margin: 0; }
        .case-metadata-item { padding: 16px 12px; border-bottom: 1px solid var(--color-ink-700); }
        .case-metadata-item dt,
        .case-metadata-item dd {
          margin: 0;
          overflow-wrap: anywhere;
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          letter-spacing: 0.05em;
          line-height: 1.45;
          text-transform: uppercase;
        }
        .case-metadata-item dt { margin-bottom: 5px; color: var(--color-paper-300); opacity: 0.8; }
        .case-metadata-item dd { color: var(--color-paper-50); }
        .case-hero-index {
          position: absolute;
          left: 28px;
          bottom: -26px;
          z-index: 1;
          color: transparent;
          font-family: var(--font-display);
          font-size: 12rem;
          font-weight: 900;
          line-height: 0.75;
          -webkit-text-stroke: 2px var(--color-ink-700);
          user-select: none;
        }
        .case-study-body {
          display: grid;
          grid-template-columns: 210px minmax(0, 1fr);
          gap: 32px;
          margin-top: 54px;
        }
        .case-chapter-nav {
          position: sticky;
          top: 18px;
          align-self: start;
          display: flex;
          flex-direction: column;
          max-height: calc(100vh - 36px);
          overflow: auto;
          border: 3px solid var(--color-paper-50);
          background: var(--color-ink-950);
          scrollbar-color: var(--case-accent) var(--color-ink-950);
        }
        .case-chapter-link {
          position: relative;
          display: grid;
          grid-template-columns: 34px minmax(0, 1fr);
          align-items: center;
          width: 100%;
          min-height: 50px;
          padding: 8px 10px;
          border: 0;
          border-bottom: 1px solid var(--color-ink-700);
          border-radius: 0;
          background: transparent;
          color: var(--color-paper-300);
          font-family: var(--font-ui);
          text-align: left;
          cursor: pointer;
        }
        .case-chapter-link:last-child { border-bottom: 0; }
        .case-chapter-link > span { color: var(--color-ink-700); font-family: var(--font-mono); font-size: 0.625rem; }
        .case-chapter-link > strong { overflow-wrap: anywhere; font-size: 0.6875rem; letter-spacing: 0.04em; }
        .case-chapter-link:hover,
        .case-chapter-link:focus-visible {
          color: var(--case-accent);
          outline: 2px solid var(--case-accent);
          outline-offset: -5px;
        }
        .case-chapter-link--active,
        .case-chapter-link--active:hover,
        .case-chapter-link--active:focus-visible {
          padding-left: 15px;
          border-left: 6px solid var(--case-accent);
          background: var(--color-paper-50);
          color: var(--color-ink-950);
          box-shadow: inset -5px 0 0 var(--case-accent);
        }
        .case-chapter-link--active > span { color: var(--color-red-500); font-weight: 700; }
        .case-study-article { min-width: 0; }
        .case-section {
          position: relative;
          min-width: 0;
          margin-bottom: 42px;
          border: 3px solid var(--color-paper-50);
          background: var(--color-ink-900);
          scroll-margin-top: 24px;
        }
        .case-section-heading {
          display: grid;
          grid-template-columns: 94px minmax(0, 1fr);
          align-items: stretch;
          min-height: 104px;
          border-bottom: 3px solid var(--color-paper-50);
        }
        .case-section-heading > span {
          display: flex;
          align-items: center;
          justify-content: center;
          border-right: 3px solid var(--color-paper-50);
          background: var(--case-accent);
          color: var(--color-ink-950);
          font-family: var(--font-display);
          font-size: 2.75rem;
          font-weight: 900;
        }
        .case-section-heading > div { align-self: center; min-width: 0; padding: 18px 24px; }
        .case-section-heading p {
          margin: 0 0 5px;
          color: var(--case-accent);
          font-family: var(--font-mono);
          font-size: 0.5625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .case-section-heading h2 {
          margin: 0;
          overflow-wrap: anywhere;
          color: var(--color-paper-50);
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 900;
          letter-spacing: 0;
          line-height: 0.95;
          text-transform: uppercase;
        }
        .case-section-content { padding: 40px 44px 46px; }
        .case-reading-column { max-width: 720px; }
        .case-reading-column p,
        .case-problem-statement p {
          margin: 0 0 16px;
          color: var(--color-paper-300);
          font-size: 1rem;
          line-height: 1.75;
        }
        .case-reading-split {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(240px, 0.75fr);
          gap: 40px;
          align-items: start;
        }
        .case-callout {
          position: relative;
          padding: 20px;
          overflow: hidden;
          border: 3px solid var(--case-accent);
          background: var(--color-ink-950);
        }
        .case-callout > span,
        .case-callout > strong {
          display: block;
          font-family: var(--font-mono);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .case-callout > span { margin-bottom: 8px; color: var(--case-accent); font-size: 0.5625rem; }
        .case-callout > strong { color: var(--color-paper-50); font-size: 1rem; }
        .case-callout > p { margin: 14px 0 0; color: var(--color-paper-300); font-size: 0.8125rem; line-height: 1.6; }
        .case-callout > i { position: absolute; right: 8px; bottom: -12px; color: var(--case-accent); font-family: var(--font-display); font-size: 4rem; font-style: normal; font-weight: 900; opacity: 0.35; }
        .case-section--impact .case-section-content { border-left: 12px solid var(--case-accent); }
        .case-problem-statement { max-width: 900px; padding: 22px 26px; border: 3px solid var(--color-ink-700); background: var(--color-ink-950); }
        .case-problem-statement p { margin: 0; color: var(--color-paper-50); font-family: var(--font-ui); font-size: 1.125rem; font-weight: 700; line-height: 1.6; }
        .case-contribution-strip { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 30px 0 0; border: 2px solid var(--color-ink-700); }
        .case-manifest-row { display: grid; grid-template-columns: minmax(110px, 0.4fr) minmax(0, 1.6fr); }
        .case-contribution-strip .case-manifest-row { display: block; padding: 14px; border-right: 1px solid var(--color-ink-700); }
        .case-contribution-strip .case-manifest-row:last-child { border-right: 0; }
        .case-manifest-row dt,
        .case-manifest-row dd {
          margin: 0;
          overflow-wrap: anywhere;
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.04em;
          line-height: 1.5;
          text-transform: uppercase;
        }
        .case-manifest-row dt { color: var(--color-ink-700); }
        .case-manifest-row dd { color: var(--color-paper-50); }
        .case-contribution-strip dt { margin-bottom: 5px; }
        .case-process-log { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .case-process-entry {
          position: relative;
          min-height: 180px;
          padding: 22px;
          border: 3px solid var(--color-ink-700);
          border-top: 7px solid var(--case-accent);
          background: var(--color-ink-950);
        }
        .case-process-entry:nth-child(2n) { transform: translateY(18px); }
        .case-process-entry span,
        .case-process-entry strong { display: block; font-family: var(--font-mono); font-size: 0.5625rem; letter-spacing: 0.06em; text-transform: uppercase; }
        .case-process-entry span { color: var(--case-accent); }
        .case-process-entry strong { margin-top: 6px; color: var(--color-ink-700); }
        .case-process-entry p { margin: 24px 0 0; color: var(--color-paper-300); font-size: 0.9375rem; line-height: 1.65; }
        .case-section--wide .case-section-content { padding-inline: 28px; }
        .case-artifact-gallery { display: grid; gap: 34px; }
        .case-artifact-plate {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(250px, 0.65fr);
          margin: 0;
          border: 4px solid var(--color-paper-50);
          background: var(--color-ink-950);
          box-shadow: 9px 9px 0 var(--case-accent);
        }
        .case-artifact-plate--right { grid-template-columns: minmax(250px, 0.65fr) minmax(0, 1.35fr); }
        .case-artifact-plate--right .case-artifact-image { grid-column: 2; }
        .case-artifact-plate--right figcaption { grid-column: 1; grid-row: 1; border-right: 4px solid var(--color-paper-50); border-left: 0; }
        .case-artifact-image { min-height: 460px; overflow: hidden; }
        .case-artifact-image > img { width: 100%; height: 100%; object-fit: contain; background: var(--color-ink-900); }
        .case-artifact-plate figcaption { align-self: stretch; padding: 32px; border-left: 4px solid var(--color-paper-50); }
        .case-artifact-plate figcaption > span { color: var(--case-accent); font-family: var(--font-display); font-size: 1.5rem; font-weight: 900; }
        .case-artifact-plate figcaption h3 { margin: 14px 0 12px; color: var(--color-paper-50); font-family: var(--font-ui); font-size: 1rem; letter-spacing: 0.05em; }
        .case-artifact-plate figcaption p { margin: 0; color: var(--color-paper-300); font-size: 0.875rem; line-height: 1.65; }
        .case-artifact-plate > i { position: absolute; top: 10px; right: 12px; color: var(--color-paper-300); opacity: 0.72; font-family: var(--font-mono); font-size: 0.5625rem; font-style: normal; letter-spacing: 0.08em; }
        .case-manifest { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, 0.72fr); border: 3px solid var(--color-paper-50); }
        .case-manifest > dl { margin: 0; }
        .case-manifest > dl .case-manifest-row { min-height: 52px; border-bottom: 1px solid var(--color-ink-700); }
        .case-manifest > dl .case-manifest-row:last-child { border-bottom: 0; }
        .case-manifest > dl dt,
        .case-manifest > dl dd { padding: 13px 14px; }
        .case-manifest > dl dt { border-right: 2px solid var(--color-ink-700); }
        .case-manifest .quests-action-panel { grid-area: auto; padding: 20px; border: 0; border-left: 3px solid var(--color-paper-50); background: var(--color-ink-950); }
        .case-manifest .quests-action { grid-template-columns: minmax(0, 1fr); gap: 7px; }
        .case-closing-panel {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: end;
          gap: 30px;
          margin-top: 54px;
          padding: 34px 38px;
          border: 4px solid var(--color-paper-50);
          border-left: 14px solid var(--case-accent);
          background: var(--color-ink-900);
          box-shadow: 10px 10px 0 var(--color-ink-950);
        }
        .case-closing-panel span { color: var(--case-accent); font-family: var(--font-mono); font-size: 0.5625rem; letter-spacing: 0.08em; }
        .case-closing-panel h2 { margin: 8px 0 7px; color: var(--color-paper-50); font-family: var(--font-display); font-size: 2rem; line-height: 0.95; }
        .case-closing-panel p { margin: 0; color: var(--color-paper-300); font-family: var(--font-mono); font-size: 0.625rem; text-transform: uppercase; }
        .case-closing-actions { display: flex; align-items: center; gap: 10px; }
        .case-study-live {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          clip-path: inset(50%);
          white-space: nowrap;
        }
        .quests-live-selection {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          clip-path: inset(50%);
          white-space: nowrap;
        }
        .quests-motion--deploying-details .quests-catalog .quests-directory-region { animation: quests-deploy-directory 150ms var(--ease-hard-exit) both; }
        .quests-motion--deploying-details .quests-catalog .quests-info-panel { animation: quests-deploy-info 150ms var(--ease-hard-exit) both; }
        .quests-motion--deploying-details .quests-catalog .quests-package-region { animation: quests-deploy-source-package 160ms var(--ease-overshoot) both; }
        .quests-motion--deploying-details .quests-details-button { transform: translate(3px, 3px) scale(0.98); box-shadow: 2px 2px 0 var(--detail-accent); }
        .quests-motion--deploying-details .quests-detail-header { animation: quests-deploy-header 260ms var(--ease-overshoot) both; }
        .quests-motion--deploying-details .quests-detail-identity .quests-package-region { animation: quests-deploy-target-package 280ms var(--ease-overshoot) both; }
        .quests-motion--deploying-details .quests-detail-tabs { animation: quests-deploy-tabs 240ms var(--ease-overshoot) 80ms both; }
        .quests-motion--deploying-details .quests-detail-panel { animation: quests-deploy-content 220ms var(--ease-snappy) 120ms both; }

        .quests-motion--collapsing-details .quests-detail-tabs { animation: quests-collapse-tabs 130ms var(--ease-hard-exit) both; }
        .quests-motion--collapsing-details .quests-detail-header { animation: quests-collapse-header 140ms var(--ease-hard-exit) both; }
        .quests-motion--collapsing-details .quests-detail-identity .quests-package-region { animation: quests-collapse-source-package 150ms var(--ease-hard-exit) both; }
        .quests-motion--collapsing-details .quests-catalog .quests-directory-region { animation: quests-collapse-directory 230ms var(--ease-overshoot) both; }
        .quests-motion--collapsing-details .quests-catalog .quests-package-region { animation: quests-collapse-target-package 240ms var(--ease-overshoot) both; }
        .quests-motion--collapsing-details .quests-catalog .quests-info-panel,
        .quests-motion--collapsing-details .quests-catalog .quests-screenshot-region { animation: quests-collapse-support 230ms var(--ease-overshoot) 40ms both; }

        .quests-motion--unwrapping-case-study .quests-detail-view { animation: quests-unwrap-details 250ms var(--ease-hard-exit) both; }
        .quests-motion--unwrapping-case-study .quests-detail-identity .quests-package-region { animation: quests-unwrap-source-package 260ms var(--ease-overshoot) both; }
        .quests-motion--unwrapping-case-study .quests-action--internal { transform: translate(3px, 3px) scale(0.98); box-shadow: 2px 2px 0 var(--detail-accent); }
        .quests-motion--unwrapping-case-study .case-hero { animation: quests-unwrap-hero 330ms var(--ease-overshoot) both; }
        .quests-motion--unwrapping-case-study .case-hero .quests-package-region { animation: quests-unwrap-target-package 340ms var(--ease-overshoot) both; }
        .quests-motion--unwrapping-case-study .case-metadata-rail { animation: quests-unwrap-metadata 260ms var(--ease-overshoot) 70ms both; }
        .quests-motion--unwrapping-case-study .case-chapter-nav { animation: quests-unwrap-chapters 240ms var(--ease-overshoot) 100ms both; }
        .quests-motion--unwrapping-case-study .case-section:first-child { animation: quests-unwrap-article 250ms var(--ease-snappy) 130ms both; }

        .quests-motion--repacking-case-study .case-chapter-nav { animation: quests-repack-chapters 150ms var(--ease-hard-exit) both; }
        .quests-motion--repacking-case-study .case-study-article { animation: quests-repack-article 210ms var(--ease-hard-exit) both; }
        .quests-motion--repacking-case-study .case-hero .quests-package-region { animation: quests-repack-source-package 220ms var(--ease-hard-exit) both; }
        .quests-motion--repacking-case-study .quests-detail-header { animation: quests-repack-header 260ms var(--ease-overshoot) both; }
        .quests-motion--repacking-case-study .quests-detail-identity .quests-package-region { animation: quests-repack-target-package 280ms var(--ease-overshoot) both; }
        .quests-motion--repacking-case-study .quests-detail-tabs,
        .quests-motion--repacking-case-study .quests-detail-panel { animation: quests-repack-details-content 240ms var(--ease-overshoot) 60ms both; }

        .quests-motion--returning-case-study-to-catalog .case-chapter-nav,
        .quests-motion--returning-case-study-to-catalog .case-study-article { animation: quests-direct-repack-source 170ms var(--ease-hard-exit) both; }
        .quests-motion--returning-case-study-to-catalog .case-hero .quests-package-region { animation: quests-repack-source-package 180ms var(--ease-hard-exit) both; }
        .quests-motion--returning-case-study-to-catalog .quests-header,
        .quests-motion--returning-case-study-to-catalog .quests-catalog { animation: quests-direct-catalog-return 210ms var(--ease-overshoot) both; }

        .quests-screen--entering .quests-directory-region { animation: quests-install-directory 300ms var(--ease-overshoot) both; }
        .quests-screen--entering .quests-package-region { animation: quests-install-package 330ms var(--ease-overshoot) both; }
        .quests-screen--entering .quests-info-panel { animation: quests-install-info 300ms var(--ease-overshoot) both; }
        .quests-screen--entering .quests-screenshot-region { animation: quests-install-rail 300ms var(--ease-overshoot) both; }
        .quests-screen--entering .quests-header { animation: quests-install-header 280ms var(--ease-overshoot) 80ms both; }
        .quests-external--eject-retracting .quests-screenshot-region { animation: quests-eject-rail 150ms var(--ease-hard-exit) both; }
        .quests-external--eject-retracting .quests-info-panel { animation: quests-eject-info 150ms var(--ease-hard-exit) both; }
        .quests-external--eject-retracting .quests-directory-region { animation: quests-eject-directory 150ms var(--ease-hard-exit) both; }
        .quests-external--eject-repacking .quests-catalog > :not(.quests-package-region),
        .quests-external--eject-repacking .quests-header { transform: scale(0.98); opacity: 0.35; transition: transform 240ms var(--ease-hard-exit), opacity 160ms linear; }
        @keyframes quests-package-swap {
          from { opacity: 0.5; transform: translateX(8px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes quests-package-swap-region {
          0% { translate: 0 var(--swap-y); rotate: var(--swap-rotate); scale: 0.96; }
          68% { translate: 0 -3px; rotate: 0deg; scale: 1.035; }
          100% { translate: 0 0; rotate: 0deg; scale: 1; }
        }
        @keyframes quests-package-swap-object {
          0% { scale: 0.94; box-shadow: 16px 16px 0 var(--quests-accent), 20px 20px 0 var(--color-ink-950); }
          72% { scale: 1.025; }
          100% { scale: 1; }
        }
        @keyframes quests-package-swap-info {
          from { clip-path: inset(0 0 100% 0); translate: 18px 0; }
          to { clip-path: inset(0); translate: 0 0; }
        }
        @keyframes quests-package-swap-rail {
          0% { translate: 22px 0; clip-path: inset(0 0 0 12%); }
          75% { translate: -3px 0; }
          100% { translate: 0 0; clip-path: inset(0); }
        }
        @keyframes quests-package-status-impact {
          0% { translate: 0 7px; }
          55% { translate: 0 -2px; }
          100% { translate: 0 0; }
        }
        @keyframes quests-deploy-directory { to { translate: -18px 0; opacity: 0.35; } }
        @keyframes quests-deploy-info { to { translate: 18px 0; opacity: 0.35; } }
        @keyframes quests-deploy-source-package { to { translate: 0 -18px; scale: 1.035; } }
        @keyframes quests-deploy-header { from { clip-path: inset(0 100% 0 0); translate: -24px 0; } to { clip-path: inset(0); translate: 0 0; } }
        @keyframes quests-deploy-target-package { from { translate: 0 26px; scale: 0.92; } 75% { translate: 0 -3px; scale: 1.02; } to { translate: 0 0; scale: 1; } }
        @keyframes quests-deploy-tabs { from { translate: 0 18px; clip-path: inset(100% 0 0); } to { translate: 0 0; clip-path: inset(0); } }
        @keyframes quests-deploy-content { from { translate: 0 14px; opacity: 0.45; } to { translate: 0 0; opacity: 1; } }
        @keyframes quests-collapse-tabs { to { translate: 0 -14px; clip-path: inset(0 0 100%); } }
        @keyframes quests-collapse-header { to { clip-path: inset(0 0 0 100%); translate: 18px 0; } }
        @keyframes quests-collapse-source-package { to { translate: 0 18px; scale: 0.94; } }
        @keyframes quests-collapse-directory { from { translate: -20px 0; opacity: 0.4; } 75% { translate: 3px 0; } to { translate: 0 0; opacity: 1; } }
        @keyframes quests-collapse-target-package { from { translate: 0 -24px; scale: 1.04; } to { translate: 0 0; scale: 1; } }
        @keyframes quests-collapse-support { from { translate: 16px 0; opacity: 0.45; } to { translate: 0 0; opacity: 1; } }
        @keyframes quests-unwrap-details { to { scale: 0.985; opacity: 0.35; } }
        @keyframes quests-unwrap-source-package { 55% { translate: 0 -12px; scale: 1.04; } to { translate: 0 14px; scale: 0.92; } }
        @keyframes quests-unwrap-hero { from { clip-path: inset(0 0 18%); translate: 0 22px; } 75% { translate: 0 -3px; } to { clip-path: inset(0); translate: 0 0; } }
        @keyframes quests-unwrap-target-package { from { rotate: -2deg; scale: 0.9; } 72% { rotate: 0.4deg; scale: 1.025; } to { rotate: 0deg; scale: 1; } }
        @keyframes quests-unwrap-metadata { from { translate: 20px 0; clip-path: inset(0 0 0 100%); } to { translate: 0 0; clip-path: inset(0); } }
        @keyframes quests-unwrap-chapters { from { translate: 0 18px; clip-path: inset(100% 0 0); } to { translate: 0 0; clip-path: inset(0); } }
        @keyframes quests-unwrap-article { from { translate: 0 16px; opacity: 0.4; } to { translate: 0 0; opacity: 1; } }
        @keyframes quests-repack-chapters { to { translate: 0 -16px; clip-path: inset(0 0 100%); } }
        @keyframes quests-repack-article { to { translate: 0 -10px; scale: 0.985; opacity: 0.25; } }
        @keyframes quests-repack-source-package { to { rotate: 1.5deg; scale: 0.9; } }
        @keyframes quests-repack-header { from { clip-path: inset(0 100% 0 0); translate: -18px 0; } to { clip-path: inset(0); translate: 0 0; } }
        @keyframes quests-repack-target-package { from { translate: 0 22px; scale: 0.91; } 75% { translate: 0 -2px; scale: 1.02; } to { translate: 0 0; scale: 1; } }
        @keyframes quests-repack-details-content { from { translate: 0 15px; opacity: 0.4; } to { translate: 0 0; opacity: 1; } }
        @keyframes quests-direct-repack-source { to { translate: 0 -12px; scale: 0.985; opacity: 0.2; } }
        @keyframes quests-direct-catalog-return { from { clip-path: inset(12% 0 0); translate: 0 18px; } to { clip-path: inset(0); translate: 0 0; } }
        @keyframes quests-install-directory { from { translate: -34px 0; clip-path: inset(0 100% 0 0); } to { translate: 0 0; clip-path: inset(0); } }
        @keyframes quests-install-package { from { translate: 0 28px; scale: 0.88; } 75% { translate: 0 -4px; scale: 1.025; } to { translate: 0 0; scale: 1; } }
        @keyframes quests-install-info { from { translate: 34px 0; clip-path: inset(0 0 0 100%); } to { translate: 0 0; clip-path: inset(0); } }
        @keyframes quests-install-rail { from { translate: 0 30px; clip-path: inset(100% 0 0); } to { translate: 0 0; clip-path: inset(0); } }
        @keyframes quests-install-header { from { translate: 0 -20px; clip-path: inset(0 0 100%); } to { translate: 0 0; clip-path: inset(0); } }
        @keyframes quests-eject-rail { to { translate: 0 28px; clip-path: inset(100% 0 0); } }
        @keyframes quests-eject-info { to { translate: 20px 0; clip-path: inset(0 0 0 100%); } }
        @keyframes quests-eject-directory { to { translate: -20px 0; clip-path: inset(0 100% 0 0); } }
        @keyframes quests-detail-deploy {
          0% { opacity: 0.6; transform: translateY(10px); }
          70% { opacity: 1; transform: translateY(-3px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes quests-detail-package-in {
          from { transform: translateX(-22px) scale(0.97); }
          to { transform: translateX(0) scale(1); }
        }
        @keyframes quests-detail-header-in {
          from { transform: translateX(18px); opacity: 0.7; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes quests-detail-tabs-in {
          from { transform: translateY(-12px); }
          to { transform: translateY(0); }
        }
        @keyframes quests-detail-content-in {
          from { transform: translateY(8px); opacity: 0.7; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes case-manual-open {
          from { clip-path: inset(0 0 14% 0); transform: translateY(12px) scale(0.995); }
          to { clip-path: inset(0 0 0 0); transform: translateY(0) scale(1); }
        }
        @keyframes case-package-forward {
          from { transform: translateX(8px) scale(0.97); }
          to { transform: translateX(-8px) scale(1); }
        }
        @keyframes case-package-forward-tablet {
          from { transform: translateX(14px) scale(0.97); }
          to { transform: translateX(0) scale(1); }
        }
        @media (max-width: 1200px) and (min-width: 701px) {
          .case-hero {
            grid-template-columns: minmax(0, 1fr) minmax(320px, 360px);
            grid-template-areas:
              'copy package'
              'metadata metadata';
            min-height: 0;
          }
          .case-hero .quests-package-region {
            width: min(calc(100% - 24px), 360px);
            margin: 26px 24px 26px 0;
            transform: none;
            animation-name: case-package-forward-tablet;
          }
          .case-metadata-rail { min-width: 0; border-top: 3px solid var(--color-paper-50); border-left: 0; }
          .case-metadata-rail dl { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); }
          .case-metadata-item { min-width: 0; border-right: 1px solid var(--color-ink-700); border-bottom: 0; }
        }
        @media (max-width: 1100px) {
          .quests-catalog { grid-template-columns: minmax(250px, 0.82fr) minmax(300px, 1.18fr); }
          .quests-info-panel { grid-column: 1 / -1; border-left: 2px solid var(--color-paper-50); border-top: 0; }
          .quests-info-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 28px; }
          .quests-package { max-width: 330px; }
          .quests-detail-identity { grid-template-columns: minmax(280px, 0.78fr) minmax(0, 1.22fr); }
          .quests-detail-header { padding: 30px 28px 24px; }
          .quests-detail-header h1 { font-size: 2.5rem; }
          .quests-detail-header-index { font-size: 5.5rem; }
          .quests-action-panel { padding: 18px 28px 22px; }
          .quests-action { grid-template-columns: 1fr; gap: 5px; }
          .quests-detail-panel { padding: 32px 30px 42px; }
          .quests-detail-reading-grid { gap: 0 28px; }
          .quests-build-notes { gap: 0 30px; }
          .quests-artifact-stage { grid-template-columns: minmax(300px, 1fr) minmax(220px, 0.72fr); }
          .case-hero {
            grid-template-columns: minmax(0, 1fr) minmax(320px, 360px);
            grid-template-areas:
              'copy package'
              'metadata metadata';
            min-height: 0;
          }
          .case-hero-copy { padding: 42px 34px; }
          .case-hero h1 { font-size: clamp(1.85rem, 4.4vw, 2.55rem); }
          .case-hero .quests-package-region { transform: none; margin: 26px 24px 26px 0; animation-name: case-package-forward-tablet; }
          .case-metadata-rail { border-top: 3px solid var(--color-paper-50); border-left: 0; }
          .case-metadata-rail dl { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); }
          .case-metadata-item { border-right: 1px solid var(--color-ink-700); border-bottom: 0; }
          .case-study-body { display: block; margin-top: 44px; }
          .case-chapter-nav {
            position: sticky;
            top: 0;
            z-index: 10;
            flex-direction: row;
            max-width: 100%;
            max-height: none;
            margin-bottom: 24px;
            overflow-x: auto;
            overflow-y: hidden;
          }
          .case-chapter-link { flex: 0 0 150px; border-right: 1px solid var(--color-ink-700); border-bottom: 0; }
          .case-chapter-link--active { padding-left: 10px; border-left: 0; border-bottom: 6px solid var(--case-accent); box-shadow: inset 0 -4px 0 var(--case-accent); }
          .case-section { scroll-margin-top: 76px; }
          .case-artifact-image { min-height: 390px; }
          .case-manifest { grid-template-columns: minmax(0, 1fr) minmax(260px, 0.65fr); }
        }
        @media (max-width: 760px) and (min-width: 701px) {
          .case-hero {
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas:
              'copy'
              'package'
              'metadata';
          }
          .case-hero .quests-package-region {
            justify-self: center;
            width: min(calc(100% - 64px), 360px);
            margin: 0 0 26px;
          }
        }
        @media (max-width: 700px) {
          .quests-header { padding: 18px 16px 0; }
          .quests-header-topline { align-items: center; }
          .quests-build-meta { grid-template-columns: 1fr; }
          .quests-build-meta span { display: none; }
          .quests-build-meta strong { border-left: 0; }
          .quests-title-row { align-items: flex-start; flex-direction: column; gap: 10px; margin-top: 18px; }
          .quests-title-row h1 { font-size: 3.75rem; }
          .quests-catalog-count { margin-bottom: 0; }
          .quests-filter-bar { display: grid; grid-template-columns: repeat(3, 1fr); width: 100%; }
          .quests-filter { padding-inline: 8px; border-bottom: 0; }
          .quests-filter:nth-child(4) { border-left: 2px solid var(--color-ink-700); }
          .quests-catalog { display: flex; flex-direction: column; padding: 20px 16px 48px; }
          .quests-package-region,
          .quests-info-panel,
          .quests-screenshot-region { border-left: 2px solid var(--color-paper-50); border-top: 0; }
          .quests-package { width: min(calc(100% - 64px), 310px); }
          .quests-info-panel > :not(.quests-region-heading) { margin-left: 18px; margin-right: 18px; }
          .quests-info-grid { display: block; }
          .quests-screenshot-rail { display: flex; gap: 12px; padding: 14px; }
          .quests-screenshot { flex: 0 0 min(82vw, 310px); }
          .quests-detail-view { padding: 18px 16px 48px; }
          .quests-detail-topbar { align-items: flex-start; }
          .quests-detail-topbar > span { max-width: 110px; padding-top: 8px; }
          .quests-detail-identity {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas:
              'header'
              'package'
              'actions';
          }
          .quests-detail-header { padding: 26px 20px 24px; border: 3px solid var(--color-paper-50); }
          .quests-detail-header h1 { font-size: 2.15rem; }
          .quests-detail-header-index { font-size: 4.5rem; }
          .quests-detail-summary { font-size: 0.875rem; }
          .quests-detail-meta-strip { grid-template-columns: minmax(0, 1fr); }
          .quests-detail-identity .quests-package-region { border-top: 0; }
          .quests-package--detail { width: min(calc(100% - 62px), 320px); }
          .quests-action-panel { padding: 18px 20px 22px; border: 3px solid var(--color-paper-50); border-top: 0; }
          .quests-detail-tabs { margin-top: 16px; }
          .quests-detail-tab { flex: 0 0 auto; min-width: 142px; min-height: 52px; }
          .quests-detail-panel { padding: 28px 20px 36px; }
          .quests-detail-reading-grid,
          .quests-build-notes { display: block; }
          .quests-detail-section-note,
          .quests-detail-section-body { margin-left: 0; }
          .quests-artifact-stage { grid-template-columns: minmax(0, 1fr); }
          .quests-artifact-visual { min-height: 280px; border-right: 0; border-bottom: 3px solid var(--color-paper-50); }
          .quests-artifact-caption { padding: 22px 18px; }
          .quests-artifact-controls { grid-template-columns: 82px minmax(0, 1fr) 82px; }
          .quests-screenshot-region--detail { border-top: 2px solid var(--color-ink-700); }
          .quests-screenshot-region--detail .quests-screenshot { flex-basis: min(78vw, 290px); }
          .quests-spec-heading { align-items: flex-start; flex-direction: column; }
          .quests-spec-row { grid-template-columns: 110px minmax(0, 1fr); }
          .quests-spec-row dt,
          .quests-spec-row dd { padding: 12px 10px; font-size: 0.625rem; }
          .case-study { padding: 18px 16px 54px; }
          .case-study-topbar { grid-template-columns: minmax(0, 1fr) auto; align-items: start; }
          .case-study-topbar > span { display: none; }
          .case-topbar-catalog { align-self: stretch; max-width: 104px; padding-inline: 9px; }
          .case-hero {
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas:
              'copy'
              'package'
              'metadata';
            box-shadow: 7px 7px 0 var(--case-accent);
          }
          .case-hero-copy { padding: 30px 20px 26px; }
          .case-hero-registration { position: static; margin-bottom: 12px; }
          .case-hero h1 { font-size: clamp(1.65rem, 6.2vw, 2.15rem); }
          .case-hero-subtitle { font-size: 0.9375rem; }
          .case-hero .quests-package-region { margin: 0; border-right: 0; border-left: 0; }
          .quests-package--case-study { width: min(calc(100% - 64px), 310px); }
          .case-metadata-rail dl { display: block; }
          .case-metadata-item { border-right: 0; border-bottom: 1px solid var(--color-ink-700); }
          .case-hero-index { display: none; }
          .case-study-body { margin-top: 34px; }
          .case-chapter-nav { margin-bottom: 18px; }
          .case-chapter-link { flex-basis: 134px; min-height: 50px; }
          .case-section { margin-bottom: 28px; scroll-margin-top: 72px; }
          .case-section-heading { grid-template-columns: 68px minmax(0, 1fr); min-height: 88px; }
          .case-section-heading > span { font-size: 2rem; }
          .case-section-heading > div { padding: 14px 16px; }
          .case-section-heading h2 { font-size: 1.45rem; }
          .case-section-content { padding: 26px 20px 30px; }
          .case-reading-split { display: block; }
          .case-callout { margin-top: 24px; }
          .case-section--impact .case-section-content { border-left-width: 7px; }
          .case-problem-statement { padding: 18px; }
          .case-problem-statement p { font-size: 1rem; }
          .case-contribution-strip { display: block; }
          .case-contribution-strip .case-manifest-row { border-right: 0; border-bottom: 1px solid var(--color-ink-700); }
          .case-contribution-strip .case-manifest-row:last-child { border-bottom: 0; }
          .case-process-log { grid-template-columns: minmax(0, 1fr); }
          .case-process-entry:nth-child(2n) { transform: none; }
          .case-section--wide .case-section-content { padding-inline: 16px; }
          .case-artifact-plate,
          .case-artifact-plate--right { grid-template-columns: minmax(0, 1fr); box-shadow: 6px 6px 0 var(--case-accent); }
          .case-artifact-plate--right .case-artifact-image,
          .case-artifact-plate--right figcaption { grid-column: 1; grid-row: auto; }
          .case-artifact-image { min-height: 300px; }
          .case-artifact-plate figcaption,
          .case-artifact-plate--right figcaption { padding: 22px 18px; border-top: 4px solid var(--color-paper-50); border-right: 0; border-left: 0; }
          .case-manifest { grid-template-columns: minmax(0, 1fr); }
          .case-manifest-row { grid-template-columns: 104px minmax(0, 1fr); }
          .case-manifest .quests-action-panel { border-top: 3px solid var(--color-paper-50); border-left: 0; }
          .case-closing-panel { grid-template-columns: minmax(0, 1fr); align-items: start; padding: 26px 20px; }
          .case-closing-actions { align-items: stretch; flex-direction: column; }
          .case-secondary-back { width: 100%; }
        }
        @media (max-width: 420px) {
          .quests-title-row h1 { font-size: 3.25rem; }
          .quests-title-row p { max-width: 250px; }
          .quests-filter { font-size: 0.5625rem; }
          .quests-directory-item { min-height: 82px; padding-inline: 8px; }
          .quests-package { width: min(calc(100% - 48px), 280px); margin-top: 26px; }
          .quests-screenshot { grid-template-columns: 104px minmax(0, 1fr); }
        }
        @media (prefers-reduced-motion: reduce) {
          .quests-screen--reduced *,
          .quests-screen--reduced *::before,
          .quests-screen--reduced *::after {
            animation-duration: 0ms !important;
            animation-delay: 0ms !important;
            transition-duration: 0ms !important;
            scroll-behavior: auto !important;
          }
          .quests-screen,
          .quests-package,
          .quests-directory-item,
          .quests-directory-marker,
          .quests-detail-view,
          .quests-detail-header,
          .quests-detail-identity .quests-package-region,
          .quests-detail-tabs,
          .quests-detail-panel,
          .case-study,
          .case-hero .quests-package-region { animation: none !important; transition-duration: 0ms !important; }
        }
      `}</style>
    </main>
  )
}
