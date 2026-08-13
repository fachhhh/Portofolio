import type { KeyboardEvent } from 'react'
import type { JourneyDistrictArtifact } from './JourneyArtifactPlate'

type JourneyArtifactNavigatorProps = {
  artifacts: JourneyDistrictArtifact[]
  activeArtifactId: string
  onSelect: (artifactId: string) => void
}

export default function JourneyArtifactNavigator({ artifacts, activeArtifactId, onSelect }: JourneyArtifactNavigatorProps) {
  const currentIndex = Math.max(0, artifacts.findIndex(artifact => artifact.id === activeArtifactId))
  const previous = currentIndex > 0 ? artifacts[currentIndex - 1] : undefined
  const next = currentIndex < artifacts.length - 1 ? artifacts[currentIndex + 1] : undefined

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    let targetIndex = currentIndex
    if (event.key === 'ArrowLeft') targetIndex = Math.max(0, currentIndex - 1)
    else if (event.key === 'ArrowRight') targetIndex = Math.min(artifacts.length - 1, currentIndex + 1)
    else if (event.key === 'Home') targetIndex = 0
    else if (event.key === 'End') targetIndex = artifacts.length - 1
    else return
    event.preventDefault()
    onSelect(artifacts[targetIndex].id)
  }

  return (
    <nav className="journey-artifact-navigator" aria-label="Selected artifact navigation" onKeyDown={handleKeyDown}>
      <button type="button" disabled={!previous} onClick={() => previous && onSelect(previous.id)}>
        <span>PREVIOUS ARTIFACT</span>
        <strong>{previous?.label ?? 'START OF ARCHIVE'}</strong>
      </button>
      <div aria-hidden="true"><span /></div>
      <button type="button" disabled={!next} onClick={() => next && onSelect(next.id)}>
        <span>NEXT ARTIFACT</span>
        <strong>{next?.label ?? 'END OF ARCHIVE'}</strong>
      </button>
    </nav>
  )
}
