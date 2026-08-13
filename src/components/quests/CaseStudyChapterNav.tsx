import { useEffect, useRef, type KeyboardEvent } from 'react'

export const CASE_STUDY_CHAPTERS = [
  { id: 'identity', number: '00', label: 'IDENTITY' },
  { id: 'overview', number: '01', label: 'OVERVIEW' },
  { id: 'problem', number: '02', label: 'PROBLEM' },
  { id: 'contribution', number: '03', label: 'CONTRIBUTION' },
  { id: 'process', number: '04', label: 'PROCESS' },
  { id: 'artifacts', number: '05', label: 'ARTIFACTS' },
  { id: 'result', number: '06', label: 'RESULT' },
  { id: 'reflection', number: '07', label: 'REFLECTION' },
  { id: 'manifest', number: '08', label: 'MANIFEST' },
] as const

export type CaseStudyChapterId = typeof CASE_STUDY_CHAPTERS[number]['id']

interface CaseStudyChapterNavProps {
  activeChapter: CaseStudyChapterId
  reducedMotion: boolean
  onSelect: (chapter: CaseStudyChapterId) => void
}

export default function CaseStudyChapterNav({ activeChapter, reducedMotion, onSelect }: CaseStudyChapterNavProps) {
  const navRef = useRef<HTMLElement | null>(null)
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const index = CASE_STUDY_CHAPTERS.findIndex(chapter => chapter.id === activeChapter)
    const button = buttonRefs.current[index]
    const nav = navRef.current
    if (!button || !nav) return
    const left = button.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2
    nav.scrollTo({ left: Math.max(0, left), behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [activeChapter, reducedMotion])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % CASE_STUDY_CHAPTERS.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + CASE_STUDY_CHAPTERS.length) % CASE_STUDY_CHAPTERS.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = CASE_STUDY_CHAPTERS.length - 1
    if (nextIndex === null) return
    event.preventDefault()
    const chapter = CASE_STUDY_CHAPTERS[nextIndex]
    onSelect(chapter.id)
    buttonRefs.current[nextIndex]?.focus()
  }

  return (
    <nav ref={navRef} className="case-chapter-nav" aria-label="Case study chapters">
      {CASE_STUDY_CHAPTERS.map((chapter, index) => {
        const active = chapter.id === activeChapter
        return (
          <button
            key={chapter.id}
            ref={element => { buttonRefs.current[index] = element }}
            type="button"
            className={`case-chapter-link${active ? ' case-chapter-link--active' : ''}`}
            aria-current={active ? 'location' : undefined}
            onClick={() => onSelect(chapter.id)}
            onKeyDown={event => handleKeyDown(event, index)}
          >
            <span>{chapter.number}</span>
            <strong>{chapter.label}</strong>
          </button>
        )
      })}
    </nav>
  )
}
