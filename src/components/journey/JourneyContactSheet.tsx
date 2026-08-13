import { useRef, type KeyboardEvent } from 'react'
import type { JourneyDistrictArtifact } from './JourneyArtifactPlate'

type JourneyContactSheetProps = {
  artifacts: JourneyDistrictArtifact[]
  activeArtifactId: string
  onSelect: (artifactId: string) => void
}

export default function JourneyContactSheet({ artifacts, activeArtifactId, onSelect }: JourneyContactSheetProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const currentIndex = Math.max(0, artifacts.findIndex(artifact => artifact.id === activeArtifactId))
    let targetIndex = currentIndex
    if (event.key === 'ArrowRight') targetIndex = Math.min(artifacts.length - 1, currentIndex + 1)
    else if (event.key === 'ArrowLeft') targetIndex = Math.max(0, currentIndex - 1)
    else if (event.key === 'Home') targetIndex = 0
    else if (event.key === 'End') targetIndex = artifacts.length - 1
    else return
    event.preventDefault()
    onSelect(artifacts[targetIndex].id)
    buttonRefs.current[targetIndex]?.focus({ preventScroll: true })
  }

  return (
    <section className="journey-contact-sheet" aria-labelledby="journey-contact-sheet-title">
      <header>
        <span>ARCHIVE INDEX / ALL PLATES</span>
        <h2 id="journey-contact-sheet-title">CONTACT SHEET</h2>
        <strong>{String(artifacts.length).padStart(2, '0')}</strong>
      </header>
      <div className="journey-contact-sheet__track" aria-label="District artifacts" onKeyDown={handleKeyDown}>
        {artifacts.map((artifact, index) => (
          <button
            key={artifact.id}
            ref={element => { buttonRefs.current[index] = element }}
            type="button"
            aria-pressed={artifact.id === activeArtifactId}
            aria-label={`Select artifact ${index + 1}: ${artifact.label}`}
            onClick={() => onSelect(artifact.id)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{artifact.label}</strong>
            <small>{artifact.type.replace('-', ' ')}</small>
            <i>{artifact.publicStatus}</i>
          </button>
        ))}
      </div>
    </section>
  )
}
