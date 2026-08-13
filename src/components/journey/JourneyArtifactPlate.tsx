import { useEffect, useState } from 'react'
import type { JourneyArtifact, JourneyStation, JourneySubStop } from '../../types/journey'

export type JourneyDistrictArtifact = JourneyArtifact & {
  districtOrder: number
  generated: boolean
  publicCaption: string
  publicStatus: string
  relatedSubStop?: JourneySubStop
}

type JourneyArtifactPlateProps = {
  artifact: JourneyDistrictArtifact
  station: JourneyStation
  variant?: 'hero' | 'story' | 'selected' | 'contact'
  priority?: boolean
}

export default function JourneyArtifactPlate({
  artifact,
  station,
  variant = 'story',
  priority = false,
}: JourneyArtifactPlateProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const hasRealAsset = Boolean(
    artifact.src
    && artifact.assetStatus === 'available'
    && artifact.isPublicReady
    && !imageFailed,
  )

  useEffect(() => setImageFailed(false), [artifact.id])

  return (
    <figure
      className={`journey-artifact-plate journey-artifact-plate--${variant}`}
      data-artifact-type={artifact.type}
      data-generated={!hasRealAsset || undefined}
    >
      <div className="journey-artifact-plate__visual">
        {hasRealAsset ? (
          <img
            src={artifact.src}
            alt={artifact.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="journey-artifact-plate__generated" aria-hidden="true">
            <span className="journey-artifact-plate__registration">ROUTE {station.index} / PLATE {String(artifact.districtOrder + 1).padStart(2, '0')}</span>
            <strong>{String(artifact.districtOrder + 1).padStart(2, '0')}</strong>
            <span className="journey-artifact-plate__type">{artifact.type.replace('-', ' ')}</span>
            <p>{artifact.label}</p>
            {artifact.sourcePages?.[0] && <small>ARCHIVE PAGE {artifact.sourcePages[0]}</small>}
            <i className="journey-artifact-plate__crop journey-artifact-plate__crop--tl" />
            <i className="journey-artifact-plate__crop journey-artifact-plate__crop--br" />
            <i className="journey-artifact-plate__route" />
          </div>
        )}
      </div>
      {variant !== 'contact' && (
        <figcaption>
          <div>
            <span>{String(artifact.districtOrder + 1).padStart(2, '0')} / {artifact.type.replace('-', ' ')}</span>
            <strong>{artifact.label}</strong>
          </div>
          <p>{artifact.publicCaption}</p>
          <small>{artifact.relatedSubStop ? `${artifact.relatedSubStop.title} / ` : ''}{artifact.publicStatus}</small>
        </figcaption>
      )}
    </figure>
  )
}
