import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import SkillNode, { type SkillBranch, type SkillNodeState } from '../components/SkillNode'
import { ConnectorLayer } from '../components/SkillConnector'
import SkillDetailPanel from '../components/SkillDetailPanel'
import BackControl from '../components/BackControl'
import SoundToggle from '../components/SoundToggle'
import { playSound } from '../lib/sound'
import { skillById, skills, skillsByDomain, type SkillDomain, type SkillRecord } from '../data/skills'
import { useReducedMotion } from '../lib/reducedMotion'
import './SkillMapScreen.css'

const domains: Array<{ id: SkillDomain; label: string; code: string; branch: SkillBranch; accent: string }> = [
  { id: 'data', label: 'DATA', code: '01 / SIGNAL', branch: 'Frontend', accent: '#1677FF' },
  { id: 'software', label: 'SOFTWARE', code: '02 / ASSEMBLY', branch: 'Backend', accent: '#A7E22E' },
  { id: 'creative', label: 'CREATIVE', code: '03 / FRAME', branch: 'Design', accent: '#EF2B1F' },
]

function nodeState(skill: SkillRecord): SkillNodeState {
  if (skill.status === 'CORE') return 'core'
  if (skill.status === 'EXPLORING') return 'exploring'
  return 'active'
}

function DomainMap({
  domain,
  selectedId,
  interactionId,
  reducedMotion,
  onInteraction,
  onSelect,
  onNavigate,
  registerRef,
}: {
  domain: typeof domains[number]
  selectedId: string
  interactionId: string | null
  reducedMotion: boolean
  onInteraction: (id: string | null) => void
  onSelect: (id: string) => void
  onNavigate: (id: string, event: KeyboardEvent<HTMLButtonElement>) => void
  registerRef: (id: string, element: HTMLButtonElement | null) => void
}) {
  const domainSkills = skillsByDomain(domain.id)
  const emphasisId = interactionId ?? selectedId
  const emphasized = skillById.get(emphasisId)
  const relatedIds = new Set(emphasized?.related ?? [])
  const hasEmphasisInDomain = emphasized?.domain === domain.id
  const connections = useMemo(() => {
    const ids = new Set(domainSkills.map((item) => item.id))
    const seen = new Set<string>()
    return domainSkills.flatMap((item) => item.related.flatMap((targetId) => {
      if (!ids.has(targetId)) return []
      const key = [item.id, targetId].sort().join(':')
      if (seen.has(key)) return []
      seen.add(key)
      const target = skillById.get(targetId)
      if (!target) return []
      const active = emphasisId === item.id || emphasisId === targetId
      return [{ id: key, x1: item.position.x, y1: item.position.y, x2: target.position.x, y2: target.position.y, active, animating: active && !reducedMotion, subdued: Boolean(emphasisId) && !active, accent: domain.accent, elbow: Math.abs(item.position.x - target.position.x) > 80 }]
    }))
  }, [domain.accent, domainSkills, emphasisId, reducedMotion])

  return (
    <section className="skill-map-domain" data-domain={domain.id} aria-labelledby={`skill-domain-${domain.id}`}>
      <header className="skill-map-domain__header">
        <span>{domain.code}</span>
        <h2 id={`skill-domain-${domain.id}`}>{domain.label}</h2>
        <b>{String(domainSkills.length).padStart(2, '0')} NODES</b>
      </header>
      <div className="skill-map-domain__canvas">
        <ConnectorLayer connections={connections} width={360} height={550} />
        {domainSkills.map((item) => {
          const isRelated = relatedIds.has(item.id)
          const relationState = emphasisId === item.id || isRelated ? 'related' : hasEmphasisInDomain ? 'subdued' : 'default'
          return (
            <div className="skill-map-node-position" key={item.id} style={{ '--node-x': `${item.position.x / 3.6}%`, '--node-y': `${item.position.y / 5.5}%` } as CSSProperties}>
              <SkillNode
                skill={item.name}
                displayLabel={item.shortLabel}
                statusLabel={item.status}
                relatedLabel={item.related.map((id) => skillById.get(id)?.name).filter(Boolean).join(', ')}
                branch={domain.branch}
                nodeState={nodeState(item)}
                relationState={relationState}
                isSelected={selectedId === item.id}
                onClick={() => onSelect(item.id)}
                onInteractionChange={(active) => onInteraction(active ? item.id : null)}
                onKeyDown={(event) => onNavigate(item.id, event)}
                buttonRef={(element) => registerRef(item.id, element)}
                size="sm"
                tooltipContent={`${item.name} / ${item.status}`}
                animateExploring={false}
              />
              <span className="skill-map-node-position__label" aria-hidden="true">{item.name}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export type SkillMapPresentationPhase = 'active' | 'assembling' | 'collapsing'

interface SkillMapScreenProps {
  onBack?: () => void
  interactionLocked?: boolean
  presentationPhase?: SkillMapPresentationPhase
}

export default function SkillMapScreen({
  onBack,
  interactionLocked = false,
  presentationPhase = 'active',
}: SkillMapScreenProps) {
  const reducedMotion = useReducedMotion()
  const [selectedId, setSelectedId] = useState('typescript')
  const [interactionId, setInteractionId] = useState<string | null>(null)
  const [traceKey, setTraceKey] = useState(0)
  const desktopNodeRefs = useRef(new Map<string, HTMLButtonElement>())
  const mobileNodeRefs = useRef(new Map<string, HTMLButtonElement>())
  const titleRef = useRef<HTMLHeadingElement>(null)
  const initiallyLockedRef = useRef(interactionLocked)
  const wasLockedRef = useRef(interactionLocked)
  const selected = skillById.get(selectedId) ?? skills[0]
  const bridgeActive = ['python', 'django', 'fastapi'].includes(interactionId ?? selectedId)

  useEffect(() => {
    if (!initiallyLockedRef.current) titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    let frame = 0
    if (interactionLocked) setInteractionId(null)
    if (wasLockedRef.current && !interactionLocked) {
      frame = window.requestAnimationFrame(() => {
        const mobile = window.matchMedia('(max-width: 900px)').matches
        const refs = mobile ? mobileNodeRefs.current : desktopNodeRefs.current
        refs.get(selectedId)?.focus({ preventScroll: true })
      })
    }
    wasLockedRef.current = interactionLocked
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [interactionLocked, selectedId])

  useEffect(() => {
    if (!onBack) return
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || interactionLocked) return
      event.preventDefault()
      onBack()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [interactionLocked, onBack])

  const selectSkill = useCallback((id: string) => {
    if (interactionLocked) return
    playSound('select')
    setSelectedId(id)
    setTraceKey((value) => value + 1)
  }, [interactionLocked])

  const navigate = useCallback((id: string, event: KeyboardEvent<HTMLButtonElement>) => {
    if (interactionLocked) return
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const current = skillById.get(id)
    if (!current) return
    const domainIndex = domains.findIndex((domain) => domain.id === current.domain)
    const domainSkills = skillsByDomain(current.domain)
    const itemIndex = domainSkills.findIndex((item) => item.id === id)
    let target: SkillRecord | undefined
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const direction = event.key === 'ArrowDown' ? 1 : -1
      target = domainSkills[(itemIndex + direction + domainSkills.length) % domainSkills.length]
    } else {
      const direction = event.key === 'ArrowRight' ? 1 : -1
      const targetDomain = domains[(domainIndex + direction + domains.length) % domains.length]
      const targetSkills = skillsByDomain(targetDomain.id)
      target = targetSkills[Math.min(itemIndex, targetSkills.length - 1)]
    }
    if (target) {
      const mobile = window.matchMedia('(max-width: 900px)').matches
      const refs = mobile ? mobileNodeRefs.current : desktopNodeRefs.current
      refs.get(target.id)?.focus()
    }
  }, [interactionLocked])

  return (
    <main
      className="skill-map-screen"
      data-reduced-motion={reducedMotion || undefined}
      data-matrix-phase={presentationPhase}
      aria-busy={interactionLocked || undefined}
    >
      <header className="skill-map-screen__masthead">
        <div>
          <span>SKILL MAP / TACTICAL ABILITY MATRIX</span>
          <h1 id="skill-map-title" ref={titleRef} tabIndex={-1}>TOOLS, SYSTEMS<br />+ PRACTICE</h1>
        </div>
        <div className="skill-map-screen__masthead-tools">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <SoundToggle compact />
            {onBack && <BackControl onBack={onBack} />}
          </div>
          <div className="skill-map-screen__legend" aria-label="Skill status legend">
            {(['CORE', 'APPLIED', 'WORKING', 'EXPLORING'] as const).map((status) => <span key={status}><i data-status={status} />{status}</span>)}
          </div>
        </div>
      </header>

      <p className="sr-only" id="skill-map-instructions">Use Tab to move through controls. Arrow keys move through skills. Enter or Space selects a skill.</p>
      <div className="skill-map-desktop" aria-describedby="skill-map-instructions">
        {domains.map((domain) => (
          <DomainMap key={domain.id} domain={domain} selectedId={selectedId} interactionId={interactionId} reducedMotion={reducedMotion} onInteraction={(id) => { if (!interactionLocked) setInteractionId(id) }} onSelect={selectSkill} onNavigate={navigate} registerRef={(id, element) => { if (element) desktopNodeRefs.current.set(id, element); else desktopNodeRefs.current.delete(id) }} />
        ))}
        <svg className="skill-map-cross-bridge" data-active={bridgeActive || undefined} viewBox="0 0 1200 550" preserveAspectRatio="none" aria-hidden="true">
          <path d="M195 54 H462 V182" />
          <path d="M195 54 H582 V222" />
          <text x="290" y="42">PYTHON / BACKEND BRIDGE</text>
        </svg>
      </div>

      <div className="skill-map-mobile" aria-describedby="skill-map-instructions">
        {domains.map((domain) => (
          <section key={domain.id} data-domain={domain.id} aria-labelledby={`mobile-domain-${domain.id}`}>
            <header><span>{domain.code}</span><h2 id={`mobile-domain-${domain.id}`}>{domain.label}</h2></header>
            <div className="skill-map-mobile__nodes">
              {skillsByDomain(domain.id).map((item) => (
                <button key={item.id} type="button" aria-label={`${item.name} — ${item.status}. Related: ${item.related.map((id) => skillById.get(id)?.name).filter(Boolean).join(', ') || 'none'}`} aria-pressed={selectedId === item.id} onClick={() => selectSkill(item.id)} onKeyDown={(event) => navigate(item.id, event)} ref={(element) => { if (element) mobileNodeRefs.current.set(item.id, element); else mobileNodeRefs.current.delete(item.id) }}>
                  <b>{item.shortLabel}</b><span>{item.name}</span><small>{item.status}</small>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="skill-map-screen__detail" key={`${selected.id}-${traceKey}`}>
        <div className="skill-map-screen__detail-label">SELECTED SKILL / {selected.name.toUpperCase()}</div>
        <SkillDetailPanel
          skill={selected.name}
          category={selected.domain}
          status={selected.status}
          skillType={selected.type}
          description={selected.description}
          evidence={
            selected.seenIn.length > 0
              ? `Verified across ${selected.seenIn.length} ${selected.seenIn.length === 1 ? 'project' : 'projects'} (${selected.status} tier).`
              : `Active exploration track (${selected.status} tier).`
          }
          relatedProjects={selected.seenIn}
          relatedSkills={selected.related.map((id) => skillById.get(id)?.name).filter((name): name is string => Boolean(name))}
          subskills={[]}
          layout="wide"
        />
      </section>
    </main>
  )
}
